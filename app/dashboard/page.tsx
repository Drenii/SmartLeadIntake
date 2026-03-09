"use client"

import { useEffect,useState } from "react"
import { supabase } from "@/lib/supabase"

export default function Dashboard(){

 const [leads,setLeads] = useState<any[]>([])
 const [category,setCategory] = useState("")

 async function load(){

   let query = supabase.from("leads").select("*").order("created_at",{ascending:false})

   if(category){
     query = query.eq("ai_category",category)
   }

   const { data } = await query

   setLeads(data || [])
 }

 useEffect(()=>{
   load()
 },[category])

 return(

   <div className="p-10">

    <h1 className="text-2xl mb-4">Lead Dashboard</h1>

    <select
     className="border p-2 mb-6"
     onChange={e=>setCategory(e.target.value)}
    >
      <option value="">All</option>
      <option>Automation</option>
      <option>Website</option>
      <option>AI Integration</option>
      <option>SEO</option>
      <option>Custom Software</option>
      <option>Other</option>
    </select>

    <div className="grid gap-4">

      {leads.map(lead=>(
        <div key={lead.id} className="border p-4">

          <h3 className="font-bold">
           {lead.business_name}
          </h3>

          <p>{lead.ai_summary}</p>

          <div className="text-sm mt-2">

           <span>{lead.ai_category}</span>

           <span className="ml-4 text-gray-500">
             {new Date(lead.created_at).toLocaleDateString()}
           </span>

          </div>

        </div>
      ))}

    </div>

   </div>
 )
}