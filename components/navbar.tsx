"use client"

import Link from "next/link"
import { useState } from "react"

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <nav className="absolute top-0 left-0 right-0 z-50 py-4 px-6">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link href="/" className="flex items-center">
          <span className="text-white text-2xl font-bold">
            <span className="text-amber-500">team</span>ify
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8">
          <Link href="/" className="text-white hover:text-amber-500 transition">
            Home
          </Link>
          <Link href="/features" className="text-white hover:text-amber-500 transition">
            Features
          </Link>
          <Link href="/about" className="text-white hover:text-amber-500 transition">
            About Us
          </Link>
          <Link href="/contact" className="text-white hover:text-amber-500 transition">
            Contact Us
          </Link>
          <Link href="/login" className="bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded-md transition">
            Sign In
          </Link>
        </div>

        {/* Mobile menu button */}
        <button className="md:hidden text-white" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            className="w-6 h-6"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-gray-900/95 mt-4 py-4 px-6 rounded-lg">
          <div className="flex flex-col space-y-4">
            <Link
              href="/"
              className="text-white hover:text-amber-500 transition"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              href="/features"
              className="text-white hover:text-amber-500 transition"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Features
            </Link>
            <Link
              href="/about"
              className="text-white hover:text-amber-500 transition"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              About Us
            </Link>
            <Link
              href="/contact"
              className="text-white hover:text-amber-500 transition"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Contact Us
            </Link>
            <Link
              href="/login"
              className="bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded-md transition inline-block text-center"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Sign In
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}

