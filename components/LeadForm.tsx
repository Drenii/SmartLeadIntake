"use client"

import { useState, useEffect } from "react"

export default function LeadForm() {

  const [mounted,setMounted] = useState(false)
  const [loading,setLoading] = useState(false)

  const [form,setForm] = useState({
    name:"",
    email:"",
    business_name:"",
    industry:"Healthcare",
    request:""
  })

  useEffect(()=>{
    setMounted(true)
  },[])

  if(!mounted) return null


  async function submit(e:any){
    e.preventDefault()

    setLoading(true)

    const res = await fetch("/api/submit",{
      method:"POST",
      headers:{ "Content-Type":"application/json"},
      body:JSON.stringify(form)
    })

    setLoading(false)

    if(res.ok){
      alert("Submitted successfully")
    } else {
      alert("Error submitting form")
    }
  }


  const inputStyle = `
  w-full
  border
  border-slate-200
  rounded-xl
  px-4
  py-2
  text-gray-800
  placeholder:text-black/40
  focus:text-black
  focus:outline-none
  focus:ring-2
  focus:ring-indigo-400
  focus:border-indigo-400
  transition
  `


  return (

    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50 flex items-center justify-center p-6">

      <form
        onSubmit={submit}
        className="
        w-full
        max-w-xl
        bg-white/70
        backdrop-blur
        border
        border-slate-200
        rounded-2xl
        shadow-lg
        p-8
        space-y-5
        "
      >

        <h2 className="text-3xl font-bold text-center bg-gradient-to-r from-indigo-600 to-cyan-500 bg-clip-text text-transparent">
          Submit a Request
        </h2>


        <input
          placeholder="Name"
          className={inputStyle}
          onChange={e=>setForm({...form,name:e.target.value})}
        />

        <input
          placeholder="Email"
          className={inputStyle}
          onChange={e=>setForm({...form,email:e.target.value})}
        />

        <input
          placeholder="Business Name"
          className={inputStyle}
          onChange={e=>setForm({...form,business_name:e.target.value})}
        />


        <select
          className="
          w-full
          border
          border-indigo-200
          rounded-xl
          px-4
          py-2
          bg-white
          text-gray-800
          focus:text-black
          font-medium
          focus:outline-none
          focus:ring-2
          focus:ring-indigo-400
          focus:border-indigo-400
          transition
          "
          onChange={e=>setForm({...form,industry:e.target.value})}
        >

          <option>Healthcare</option>
          <option>Real Estate</option>
          <option>Legal</option>
          <option>Finance</option>
          <option>Professional Services</option>
          <option>Other</option>

        </select>


        <textarea
          placeholder="What do you need help with?"
          rows={5}
          className={inputStyle}
          onChange={e=>setForm({...form,request:e.target.value})}
        />


        <button
          disabled={loading}
          className="
          w-full
          py-3
          rounded-xl
          text-white
          font-semibold
          bg-gradient-to-r
          from-indigo-600
          to-cyan-500
          hover:from-indigo-700
          hover:to-cyan-600
          transition
          shadow-md
          disabled:opacity-70
          "
        >
          {loading ? "Submitting..." : "Submit Request"}
        </button>

      </form>

    </div>
  )
}