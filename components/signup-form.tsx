"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"

export default function SignupForm() {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    companyName: "",
    companyWebsite: "",
    companySize: "",
    password: "",
    confirmPassword: "",
  })
  const [showSizeDropdown, setShowSizeDropdown] = useState(false)
  const [selectedSize, setSelectedSize] = useState("")

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSizeSelect = (size: string) => {
    setFormData((prev) => ({ ...prev, companySize: size }))
    setSelectedSize(size)
    setShowSizeDropdown(false)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In a real app, you would handle form submission here
    console.log("Form submitted:", formData)
    // Redirect to dashboard or next step
  }

  return (
    <div className="bg-white/10 backdrop-blur-md rounded-lg shadow-xl overflow-hidden">
      <div className="bg-white/20 p-6">
        <h2 className="text-xl font-semibold text-center text-white">
          {step === 1 ? "Set Up Your Office" : "Create Your Account"}
        </h2>

        {step === 1 && (
          <div className="flex justify-center mt-4">
            <div className="w-24 h-24 rounded-full bg-gray-700 flex items-center justify-center">
              <span className="text-white text-sm">Logo here</span>
              <div className="absolute bottom-0 right-0 bg-amber-500 w-4 h-4 rounded-full"></div>
            </div>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="p-6">
        {step === 1 ? (
          <>
            <div className="mb-4">
              <label htmlFor="fullName" className="block text-white text-sm mb-1">
                Enter Your Name *
              </label>
              <input
                type="text"
                id="fullName"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="First & Last Name"
                className="w-full px-3 py-2 bg-white/10 border border-gray-300 rounded-md text-white placeholder-gray-400"
                required
              />
            </div>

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

            <div className="mb-4">
              <label htmlFor="companyName" className="block text-white text-sm mb-1">
                Your Company Name *
              </label>
              <input
                type="text"
                id="companyName"
                name="companyName"
                value={formData.companyName}
                onChange={handleChange}
                placeholder="Name Here"
                className="w-full px-3 py-2 bg-white/10 border border-gray-300 rounded-md text-white placeholder-gray-400"
                required
              />
            </div>

            <div className="mb-4">
              <label htmlFor="companyWebsite" className="block text-white text-sm mb-1">
                Your Company Website *
              </label>
              <input
                type="url"
                id="companyWebsite"
                name="companyWebsite"
                value={formData.companyWebsite}
                onChange={handleChange}
                placeholder="Website Here"
                className="w-full px-3 py-2 bg-white/10 border border-gray-300 rounded-md text-white placeholder-gray-400"
                required
              />
            </div>

            <div className="mb-4 relative">
              <label htmlFor="companySize" className="block text-white text-sm mb-1">
                Company Size *
              </label>
              <div
                className="w-full px-3 py-2 bg-white/10 border border-gray-300 rounded-md text-white flex justify-between items-center cursor-pointer"
                onClick={() => setShowSizeDropdown(!showSizeDropdown)}
              >
                <span className={selectedSize ? "text-white" : "text-gray-400"}>
                  {selectedSize || "Choose Your Company Size"}
                </span>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path
                    fillRule="evenodd"
                    d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>

              {showSizeDropdown && (
                <div className="absolute z-10 w-full mt-1 bg-white/10 backdrop-blur-md border border-gray-300 rounded-md shadow-lg">
                  <div
                    className="px-3 py-2 hover:bg-white/20 cursor-pointer flex items-center"
                    onClick={() => handleSizeSelect("0 to 10 Employees")}
                  >
                    <span className="flex-grow text-white">0 to 10 Employees</span>
                    <div
                      className={`w-4 h-4 border border-amber-500 rounded-sm ${formData.companySize === "0 to 10 Employees" ? "bg-amber-500" : ""}`}
                    ></div>
                  </div>
                  <div
                    className="px-3 py-2 hover:bg-white/20 cursor-pointer flex items-center"
                    onClick={() => handleSizeSelect("11 to 50 Employees")}
                  >
                    <span className="flex-grow text-white">11 to 50 Employees</span>
                    <div
                      className={`w-4 h-4 border border-amber-500 rounded-sm ${formData.companySize === "11 to 50 Employees" ? "bg-amber-500" : ""}`}
                    ></div>
                  </div>
                  <div
                    className="px-3 py-2 hover:bg-white/20 cursor-pointer flex items-center"
                    onClick={() => handleSizeSelect("> Than 50 Employees")}
                  >
                    <span className="flex-grow text-white">{">"} Than 50 Employees</span>
                    <div
                      className={`w-4 h-4 border border-amber-500 rounded-sm ${formData.companySize === "> Than 50 Employees" ? "bg-amber-500" : ""}`}
                    ></div>
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => setStep(2)}
              className="w-full bg-gray-700 hover:bg-gray-800 text-white font-medium py-2 px-4 rounded-md transition mt-4"
            >
              Continue
            </button>
          </>
        ) : (
          <>
            <div className="mb-4">
              <label htmlFor="password" className="block text-white text-sm mb-1">
                Create Password *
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

            <div className="mb-6">
              <label htmlFor="confirmPassword" className="block text-white text-sm mb-1">
                Confirm Password *
              </label>
              <input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Confirm Password"
                className="w-full px-3 py-2 bg-white/10 border border-gray-300 rounded-md text-white placeholder-gray-400"
                required
              />
            </div>

            <div className="flex mb-4">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="mr-2 bg-transparent border border-gray-300 text-white font-medium py-2 px-4 rounded-md transition"
              >
                Back
              </button>
              <button
                type="submit"
                className="flex-grow bg-gray-700 hover:bg-gray-800 text-white font-medium py-2 px-4 rounded-md transition"
              >
                Continue
              </button>
            </div>
          </>
        )}

        <div className="text-center text-white text-sm mt-4">
          Already have an account?{" "}
          <Link href="/login" className="text-amber-500 hover:underline">
            Sign In
          </Link>
        </div>
      </form>
    </div>
  )
}

