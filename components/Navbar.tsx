"use client"

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <header className="bg-gray-100 text-gray-900">
      <nav className="container mx-auto flex items-center justify-between p-4">
        <Link href="/" className="flex items-center text-lg font-semibold">
          <Image
            src="/logo.png"
            alt="Endless Trails E-Bikes Logo"
            width={40}
            height={40}
            className="mr-2"
          />
          Endless Trails E-Bikes
        </Link>
        <button
          className="sm:hidden"
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
        <ul className="hidden sm:flex gap-4 text-gray-900">
          <li>
            <Link href="/">Home</Link>
          </li>
          <li>
            <Link href="/shop-new">Shop New</Link>
          </li>
          <li>
            <Link href="/shop-used">Shop Used</Link>
          </li>
          <li>
            <Link href="/rentals">Rentals</Link>
          </li>
          <li>
            <Link href="/repairs">Repairs</Link>
          </li>
        </ul>
      </nav>
      {isOpen && (
        <ul className="sm:hidden bg-gray-200 text-gray-900 p-4 space-y-2">
          <li>
            <Link href="/" onClick={() => setIsOpen(false)}>
              Home
            </Link>
          </li>
          <li>
            <Link href="/shop-new" onClick={() => setIsOpen(false)}>
              Shop New
            </Link>
          </li>
          <li>
            <Link href="/shop-used" onClick={() => setIsOpen(false)}>
              Shop Used
            </Link>
          </li>
          <li>
            <Link href="/rentals" onClick={() => setIsOpen(false)}>
              Rentals
            </Link>
          </li>
          <li>
            <Link href="/repairs" onClick={() => setIsOpen(false)}>
              Repairs
            </Link>
          </li>
        </ul>
      )}
    </header>
  );
}
