"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"

export default function LoginForm() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In a real app, you would handle login here
    console.log("Login submitted:", formData)
    // Redirect to dashboard
  }

  return (
    <div className="bg-white/10 backdrop-blur-md rounded-lg shadow-xl overflow-hidden">
      <div className="bg-white/20 p-6">
        <h2 className="text-xl font-semibold text-center text-white">Welcome Back</h2>
      </div>

      <form onSubmit={handleSubmit} className="p-6">
        <div className="mb-4">
          <label htmlFor="email" className="block text-white text-sm mb-1">
            Enter Your Email *
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email Here"
            className="w-full px-3 py-2 bg-white/10 border border-gray-300 rounded-md text-white placeholder-gray-400"
            required
          />
        </div>

        <div className="mb-2">
          <label htmlFor="password" className="block text-white text-sm mb-1">
            Enter Your Password *
          </label>
          <input
            type="password"
            id="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Type Password"
            className="w-full px-3 py-2 bg-white/10 border border-gray-300 rounded-md text-white placeholder-gray-400"
            required
          />
        </div>

        <div className="flex justify-end mb-4">
          <Link href="/forgot-password" className="text-sm text-white hover:text-amber-500 transition">
            Forgot Password?
          </Link>
        </div>

        <button
          type="submit"
          className="w-full bg-gray-700 hover:bg-gray-800 text-white font-medium py-2 px-4 rounded-md transition"
        >
          Continue
        </button>

        <div className="text-center text-white text-xs mt-4">
          By proceeding you are agreeing to the
          <Link href="/terms" className="text-amber-500 hover:underline mx-1">
            Terms & Conditions
          </Link>
          and
          <Link href="/privacy" className="text-amber-500 hover:underline ml-1">
            Privacy Policy
          </Link>
        </div>
      </form>
    </div>
  )
}

