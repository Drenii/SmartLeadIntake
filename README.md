🚀 AI Web Application

A modern full-stack web application built with Next.js, Supabase, and Groq AI that allows users to interact with an AI model and submit data through a frontend form that is stored in a cloud database.

The project demonstrates how to integrate:

AI inference

Backend APIs

Cloud databases

Modern frontend frameworks

into a scalable web application.

📌 Project Overview

This project is a full-stack AI-powered web application where users can:

Fill out a form with their personal details

Submit the form through the frontend

Receive a confirmation alert after submission

Store the submitted data in a Supabase database

Interact with AI models using Groq for fast responses

The goal of this project is to demonstrate how modern web technologies can work together to create a responsive, scalable application.

🧠 System Architecture

The application consists of three main layers:

Frontend → Backend → External Services

1️⃣ Frontend

Built using Next.js and React.

Responsibilities:

Display user interface

Handle user interactions

Collect form input

Send requests to backend APIs

Display responses and alerts

2️⃣ Backend

The backend logic is implemented using Next.js API routes or server functions.

Responsibilities:

Process incoming requests

Send AI prompts to Groq

Store user form data in Supabase

Return responses to the frontend

Sensitive API keys remain secure on the server.

3️⃣ Database

The project uses Supabase, a backend-as-a-service platform powered by PostgreSQL.

Supabase is responsible for:

Storing submitted user data

Managing database tables

Providing APIs for database interaction

All form submissions create a new row in the database table.

🤖 AI Integration

The application integrates Groq AI, a high-performance inference platform for large language models.

Groq is used to:

Process user prompts

Generate AI responses

Deliver extremely fast inference times

This allows the application to provide intelligent responses in real time.

🧩 Tech Stack
Frontend

Next.js

React

TypeScript

Tailwind CSS (optional)

Purpose:

Build fast and responsive UI

Handle routing and rendering

Backend

Next.js API routes

Node.js runtime

Purpose:

Handle server-side logic

Communicate with external APIs

Secure API keys

Database

Supabase

PostgreSQL

Purpose:

Store persistent application data

Manage backend database resources

AI Service

Groq AI

Purpose:

Generate AI responses

Process prompts efficiently

📝 Form Submission Flow

The application contains a form where users can enter their personal details.

Step-by-step process

The user fills out the form fields on the frontend.

The user clicks the Submit button.

The frontend sends the form data to the backend.

The backend sends the data to Supabase.

Supabase inserts the data into the database table.

A new row is created in the database.

The frontend receives a success response.

The user sees an alert confirming the submission.

🔔 User Feedback

After submitting the form, the user receives a browser alert such as:

Your form has been submitted successfully.

This confirms that the request was processed correctly.

🗄️ Database Update

When the form is submitted successfully:

A new row is added to the Supabase table

The submitted user details are stored in the online database

The data can be viewed directly in the Supabase dashboard

This ensures that all submitted information is persisted and accessible.

🔑 Environment Variables

The application requires environment variables stored in .env.local.

Example:

NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_public_key
GROQ_API_KEY=your_groq_api_key
Explanation
Variable	Purpose
NEXT_PUBLIC_SUPABASE_URL	Connects frontend to Supabase
NEXT_PUBLIC_SUPABASE_ANON_KEY	Public Supabase key used by frontend
GROQ_API_KEY	Used server-side for Groq AI requests

Important: .env.local should never be committed to GitHub.

📂 Project Structure

Example project structure:

project-root
│
├── app
│   ├── api
│   ├── components
│   ├── page.tsx
│
├── lib
│   ├── supabase.ts
│   ├── groq.ts
│
├── public
│
├── styles
│
├── .env.local
├── package.json
└── README.md
Folder Explanation
Folder	Purpose
app/	Main application pages
components/	Reusable UI components
lib/	Utility functions and integrations
api/	Backend endpoints
public/	Static assets
⚙️ Installation
1. Clone the repository
git clone https://github.com/yourusername/project-name.git
2. Navigate to the project folder
cd project-name
3. Install dependencies
npm install
4. Create environment variables

Create a file called:

.env.local

Add the required keys.

5. Run the development server
npm run dev

The application will run at:

http://localhost:3000
🔄 Application Flow

User → Frontend Form → Backend API → Supabase Database
↓
Groq AI Response

The frontend communicates with the backend, which interacts with both the AI service and the database.

🔒 Security Considerations

API keys are stored in .env.local

The Groq API key is server-side only

Sensitive operations run on the backend

Supabase security policies can restrict database access