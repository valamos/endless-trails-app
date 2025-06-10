import React from 'react';
import Link from "next/link";

export default function Repairs() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-semibold text-center mb-8">
        Repairs
      </h1>
      <div className="flex flex-col lg:flex-row items-center gap-12">
        <div className="w-full lg:w-1/2">
          <img
            src="/images/repairs.jpg"
            alt="Bike repair"
            className="w-full h-auto rounded-xl shadow-2xl transition-transform duration-300"
          />
        </div>
        <div className="w-full lg:w-1/2 space-y-6">
          <h2 className="text-3xl font-semibold text-gray-900 sm:text-4xl animate-slide-up">
            Keep Your Ride Smooth with Endless Trails
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed sm:text-xl">
            At Endless Trails E-bikes, we know a well-maintained bike is essential for safe and enjoyable rides. 
            From daily commuters to weekend adventurers, our expert repair services ensure your bike is always ready to roll.
          </p>
          <Link
            href="/contact"
            className="inline-block px-6 py-3 bg-indigo-600 text-white font-medium rounded-lg shadow-md hover:bg-indigo-700 transition-colors duration-200"
          >
            Book a Repair
          </Link>
        </div>
      </div>
    </div>
  );
}