"use client"

import { useState } from "react"

export default function NewServicePage() {
  const [name, setName] = useState("")
  const [category, setCategory] = useState("")
  const [rate, setRate] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    await fetch("/api/admin/services", {
      method: "POST",
      body: JSON.stringify({ name, category, rate }),
      headers: { "Content-Type": "application/json" },
    })
    alert("Service added!")
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-md">
      <div>
        <label>Name</label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border p-2 w-full"
          required
        />
      </div>
      <div>
        <label>Category</label>
        <input
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="border p-2 w-full"
          required
        />
      </div>
      <div>
        <label>Rate</label>
        <input
          value={rate}
          onChange={(e) => setRate(e.target.value)}
          type="number"
          className="border p-2 w-full"
          required
        />
      </div>
      <button type="submit" className="px-4 py-2 bg-blue-500 text-white rounded">
        Add Service
      </button>
    </form>
  )
}
