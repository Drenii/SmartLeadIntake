/** Types ------------------------------------------------------------------- */
export interface AnalysisResult {
  summary: string;
  category:
    | "Healthcare"
    | "Real Estate"
    | "Legal"
    | "Finance"
    |  "Professional Services"
    |  "Other";
}

/** Configuration ----------------------------------------------------------- */
const SUPPORTED_MODELS = [
  "llama3-8b-8192",
  "openai/gpt-oss-120b",
  "gemma2-9b-it",
] as const;

const DEFAULT_TEMPERATURE = 0.2;
const GROQ_ENDPOINT = "https://api.groq.com/openai/v1/chat/completions";

const MAX_RETRIES = 2;
const REQUEST_TIMEOUT = 15_000;

/** Helper – pull first JSON object out of a string ------------------------ */
function extractFirstJSON(str: string): string | null {
  const start = str.indexOf("{");
  if (start === -1) return null;
  let depth = 0;
  for (let i = start; i < str.length; i++) {
    if (str[i] === "{") depth++;
    else if (str[i] === "}") depth--;
    if (depth === 0) return str.slice(start, i + 1);
  }
  return null;
}

/** Main function ----------------------------------------------------------- */
export async function analyzeRequest(text: string): Promise<AnalysisResult> {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    throw new Error(
      "GROQ_API_KEY is not defined. Set it in your environment variables."
    );
  }

  const prompt = `
Return ONLY JSON.

{
  "summary": "one sentence summary",
  "category": "Automation | Website | AI Integration | SEO | Custom Software | Other"
}

Request:
${text}
`;

  const doFetch = async (model: string): Promise<AnalysisResult> => {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT);

    try {
      const response = await fetch(GROQ_ENDPOINT, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        signal: controller.signal,
        body: JSON.stringify({
          model,
          messages: [{ role: "user", content: prompt }],
          temperature: DEFAULT_TEMPERATURE,
        }),
      });

      if (!response.ok) {
        const body = await response.text();
        if (response.status === 400 && body.includes("model_decommissioned")) {
          throw new Error("model_decommissioned");
        }
        console.error(
          `[analyzeRequest] HTTP ${response.status} – ${response.statusText}\nBody: ${body}`
        );
        throw new Error(`Groq API responded ${response.status}`);
      }

      const rawData = (await response.json()) as any;

      if (rawData.error) {
        console.error("[analyzeRequest] Groq API error:", rawData.error);
        throw new Error("Groq returned an error object");
      }

      const possibleContent =
        rawData?.choices?.[0]?.message?.content ??
        rawData?.completion ??
        rawData?.responses?.[0]?.content ??
        "";

      const jsonString = extractFirstJSON(possibleContent);
      if (!jsonString) {
        console.warn("[analyzeRequest] No JSON found in LLM response.");
        throw new Error("JSON not found");
      }

      const parsed = JSON.parse(jsonString) as Partial<AnalysisResult>;

      return {
        summary:
          typeof parsed.summary === "string"
            ? parsed.summary
            : text.slice(0, 120),
        category:
          typeof parsed.category === "string" &&
          [
            "Healthcare",
            "Real Estate",
             "Legal",
           "Finance",
           "Professional Services",
             "Other"
          ].includes(parsed.category)
            ? (parsed.category as AnalysisResult["category"])
            : "Other",
      };
    } finally {
      clearTimeout(timeout);
    }
  };

  /** Retry / model‑fallback loop --------------------------------------- */
  let attempt = 0;
  let modelIdx = 0;

  while (true) {
    try {
      return await doFetch(SUPPORTED_MODELS[modelIdx]);
    } catch (err) {
      const msg = (err as Error).message;
      attempt++;

      // Switch model automatically if the current one is retired
      if (msg === "model_decommissioned") {
        if (modelIdx + 1 < SUPPORTED_MODELS.length) {
          console.warn(
            `[analyzeRequest] Model ${SUPPORTED_MODELS[modelIdx]} deprecated – trying ${SUPPORTED_MODELS[modelIdx + 1]}`
          );
          modelIdx++;
          continue;
        }
        // No fallback models left – treat as a normal failure
      }

      if (attempt > MAX_RETRIES) {
        console.error(
          `[analyzeRequest] Exhausted retries (${MAX_RETRIES}). Returning fallback.`
        );
        return {
          summary: text.slice(0, 120),
          category: "Other",
        };
      }

      const backoff = 500 * 2 ** (attempt - 1);
      console.warn(
        `[analyzeRequest] Attempt ${attempt} failed: ${msg}. Retrying in ${backoff} ms…`
      );
      await new Promise((r) => setTimeout(r, backoff));
    }
  }
}