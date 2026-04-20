import { useState } from "react";

export default function Booking() {
  const [form, setForm] = useState({
    name: "",
    date: "",
    email: "",
  });

  const [confirmed, setConfirmed] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setConfirmed(true); // ✅ affiche confirmation
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-50 to-purple-100">
      
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md">
        <h1 className="text-2xl font-bold mb-6 text-center">
          Booking Form
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            name="name"
            value={form.name}
            placeholder="Name"
            className="w-full p-3 border rounded-lg"
            onChange={handleChange}
          />

          <input
            name="email"
            value={form.email}
            placeholder="Email"
            className="w-full p-3 border rounded-lg"
            onChange={handleChange}
          />

          <input
            type="date"
            name="date"
            value={form.date}
            className="w-full p-3 border rounded-lg"
            onChange={handleChange}
          />

          <button className="w-full bg-blue-500 text-white py-3 rounded-lg">
            Confirm Booking
          </button>
        </form>

        {/* ✅ MESSAGE CONFIRMATION */}
        {confirmed && (
          <div className="mt-4 p-4 bg-green-100 text-green-700 rounded-lg">
            ✔️ Booking confirmé pour <strong>{form.name}</strong><br />
            📧 {form.email} <br />
            📅 {form.date}
          </div>
        )}
      </div>
    </div>
  );
}