// src/app/page.tsx
"use client";

import React from "react";

const Home = () => {
  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white text-gray-900 flex flex-col items-center justify-center px-6 py-12">
      {/* Hero Section */}
      <section className="text-center max-w-4xl">
        <h1 className="text-5xl md:text-6xl font-extrabold mb-6">
          Welcome to <span className="text-gray-800">AppleZone</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-600 mb-8">
          Hum provide karte hain premium{" "}
          <span className="font-semibold text-gray-900">Apple Accessories</span>{" "}
          jo aapke iPhone, iPad aur Mac ko stylish aur powerful banate hain.
        </p>
        <button className="bg-gray-900 hover:bg-gray-800 text-white px-8 py-3 rounded-full font-semibold transition">
          Explore Accessories
        </button>
      </section>

      {/* Categories Section */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 max-w-6xl w-full">
        <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
          <h2 className="text-2xl font-semibold text-gray-900 mb-3">Covers</h2>
          <p className="text-gray-600">
            Stylish aur protective covers jo aapke iPhone ko safe aur premium
            look dete hain.
          </p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
          <h2 className="text-2xl font-semibold text-gray-900 mb-3">
            Chargers
          </h2>
          <p className="text-gray-600">
            Fast aur reliable chargers jo aapke Apple devices ko jaldi aur
            safely charge karte hain.
          </p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
          <h2 className="text-2xl font-semibold text-gray-900 mb-3">
            Headphones
          </h2>
          <p className="text-gray-600">
            High-quality sound aur comfortable design ke sath Apple-compatible
            headphones.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-20 text-gray-500 text-sm">
        © {new Date().getFullYear()} AppleZone. All rights reserved.
      </footer>
    </main>
  );
};

export default Home;
