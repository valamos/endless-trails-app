"use client"

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <header className="bg-gray-100 text-gray-900 sticky top-0 z-50">
      <nav className="container mx-auto flex items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center text-lg font-semibold">
          <Image
            src="/logo.png"
            alt="Endless Trails E-Bikes Logo"
            width={36}
            height={36}
            className="mr-2"
          />
          <span className="text-base sm:text-lg">Endless Trails E-Bikes</span>
        </Link>
        <button
          className="md:hidden"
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
              d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
            />
          </svg>
        </button>
        <ul className="hidden md:flex gap-6 text-gray-900">
          <li>
            <Link href="/" className="hover:text-gray-600 transition-colors">
              Home
            </Link>
          </li>
          <li>
            <Link href="/shop-new" className="hover:text-gray-600 transition-colors">
              Shop New
            </Link>
          </li>
          <li>
            <Link href="/shop-used" className="hover:text-gray-600 transition-colors">
              Shop Used
            </Link>
          </li>
          <li>
            <Link href="/rentals" className="hover:text-gray-600 transition-colors">
              Rentals
            </Link>
          </li>
          <li>
            <Link href="/repairs" className="hover:text-gray-600 transition-colors">
              Repairs
            </Link>
          </li>
          <li>
            <Link href="/contact" className="hover:text-gray-600 transition-colors">
              Contact
            </Link>
          </li>
        </ul>
      </nav>
      <div
        className={`fixed inset-0 bg-black/20 transition-opacity duration-300 md:hidden ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={toggleMenu}
      >
        <ul
          className={`fixed top-0 left-0 w-64 bg-gray-100 h-full p-6 space-y-4 text-gray-900 transform transition-transform duration-300 md:hidden ${
            isOpen ? "translate-x-0" : "-translate-x-full"
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          <li>
            <Link
              href="/"
              className="block py-2 hover:text-gray-600 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              href="/shop-new"
              className="block py-2 hover:text-gray-600 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Shop New
            </Link>
          </li>
          <li>
            <Link
              href="/shop-used"
              className="block py-2 hover:text-gray-600 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Shop Used
            </Link>
          </li>
          <li>
            <Link
              href="/rentals"
              className="block py-2 hover:text-gray-600 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Rentals
            </Link>
          </li>
          <li>
            <Link
              href="/repairs"
              className="block py-2 hover:text-gray-600 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Repairs
            </Link>
          </li>
          <li>
            <Link
              href="/contact"
              className="block py-2 hover:text-gray-600 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Contact
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
}