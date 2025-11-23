import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function GreetingPage() {
    const location = useLocation();
    const navi = useNavigate()
    const username = location.state?.username || "User";
  return (
    <div className="flex items-center justify-center min-h-screen bg-white">
      <div className="bg-gray-300 rounded-3xl p-10 flex flex-col items-center shadow-lg">
        {/* Welcome text */}
        <h2 className="text-xl font-semibold text-center">Welcome</h2>
        <h3 className="text-lg font-bold mb-8">{username}</h3>

        {/* Buttons */}
        <div className="flex gap-8">
          <button onClick={() => {
              navi('/')
          }} className="bg-lime-500 hover:bg-lime-600 text-black text-2xl font-medium px-8 py-3 rounded-2xl transition cursor-pointer">
            Customer
          </button>
          <button className="bg-lime-500 hover:bg-lime-600 text-black text-2xl font-medium px-8 py-3 rounded-2xl transition cursor-pointer">
            Renter
          </button>
        </div>
      </div>
    </div>
  );
}