import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-red-600 p-4 text-white flex justify-between">
      <h1 className="font-bold text-lg">Blood Resource Network</h1>
      <div className="space-x-4">
        <Link to="/" className="hover:underline">Home</Link>
        <Link to="/register" className="hover:underline">Register</Link>
        <Link to="/search" className="hover:underline">Search</Link>
      </div>
    </nav>
  );
}
