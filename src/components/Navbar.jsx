// src/components/Navbar.jsx

export default function Navbar() {
  return (
    <div className="flex justify-between p-4 bg-black text-white">
      <h1 className="font-bold">SmartBooking</h1>
      <div className="space-x-4">
        <a href="/">Home</a>
        <a href="/booking">Booking</a>
      </div>
    </div>
  );
}