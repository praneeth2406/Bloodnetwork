import React from "react";

import { useState } from "react";

export default function Search() {
  const [form, setForm] = useState({ blood_type: "", location: "" });
  const [donors, setDonors] = useState([]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch(
      `http://localhost:5000/api/search?blood_type=${encodeURIComponent(form.blood_type)}&location=${encodeURIComponent(form.location)}`
    );
    const data = await res.json();
    setDonors(data);
  };

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-2xl font-bold mb-4">Search Donors</h2>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input name="blood_type" value={form.blood_type} onChange={handleChange} placeholder="Blood Type"
          className="w-full p-2 border rounded" required />
        <input name="location" value={form.location} onChange={handleChange} placeholder="Location"
          className="w-full p-2 border rounded" />
        <button type="submit" className="w-full bg-blue-600 text-white p-2 rounded">Search</button>
      </form>

      <div className="mt-6">
        {donors.length > 0 ? (
          donors.map((d, i) => (
            <p key={i} className="border-b py-2">{d.name} - {d.blood_type} - {d.phone}</p>
          ))
        ) : (
          <p className="text-gray-500 mt-4">No donors found</p>
        )}
      </div>
    </div>
  );
}
