import React from "react";


import { useState } from "react";

export default function Register() {
  const [form, setForm] = useState({ name: "", blood_type: "", location: "", phone: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch("http://localhost:5000/api/donors/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const data = await res.json();
    alert(data.message);
  };

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-2xl font-bold mb-4">Register as Donor</h2>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input name="name" value={form.name} onChange={handleChange} placeholder="Name"
          className="w-full p-2 border rounded" required />
        <input name="blood_type" value={form.blood_type} onChange={handleChange} placeholder="Blood Type (A+, O-)"
          className="w-full p-2 border rounded" required />
        <input name="location" value={form.location} onChange={handleChange} placeholder="Location"
          className="w-full p-2 border rounded" required />
        <input name="phone" value={form.phone} onChange={handleChange} placeholder="Phone"
          className="w-full p-2 border rounded" required />
        <button type="submit" className="w-full bg-red-600 text-white p-2 rounded">Register</button>
      </form>
    </div>
  );
}
