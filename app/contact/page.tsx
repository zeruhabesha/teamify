"use client"

import type React from "react"

import { useState } from "react"
import { Mail, Phone, MapPin, Clock, Send } from "lucide-react"

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    subject: "",
    message: "",
  })
  const [formStatus, setFormStatus] = useState<"idle" | "submitting" | "success" | "error">("idle")

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setFormStatus("submitting")

    // Simulate form submission
    setTimeout(() => {
      setFormStatus("success")
      // Reset form after 3 seconds
      setTimeout(() => {
        setFormData({
          name: "",
          email: "",
          company: "",
          subject: "",
          message: "",
        })
        setFormStatus("idle")
      }, 3000)
    }, 1500)
  }

  return (
    <div className="relative min-h-screen bg-[url('/images/background.jpg')] bg-cover bg-center">
      <div className="absolute inset-0 bg-black/70"></div>

      {/* Hero Section */}
      <div className="relative z-10 pt-24 pb-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-white">
            Get in <span className="text-amber-500">Touch</span>
          </h1>
          <p className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto">
            Have questions or want to learn more about Teamify? Our team is here to help.
          </p>
        </div>
      </div>

      {/* Contact Information */}
      <div className="relative z-10 px-4 pb-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Email */}
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 text-center transform transition-all duration-300 hover:scale-105 hover:bg-white/15">
              <div className="h-14 w-14 rounded-full bg-amber-500/20 flex items-center justify-center mx-auto mb-6">
                <Mail className="h-7 w-7 text-amber-500" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Email Us</h3>
              <p className="text-gray-300">
                <a href="mailto:info@teamify.com" className="hover:text-amber-500 transition">
                  info@teamify.com
                </a>
              </p>
            </div>

            {/* Phone */}
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 text-center transform transition-all duration-300 hover:scale-105 hover:bg-white/15">
              <div className="h-14 w-14 rounded-full bg-amber-500/20 flex items-center justify-center mx-auto mb-6">
                <Phone className="h-7 w-7 text-amber-500" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Call Us</h3>
              <p className="text-gray-300">
                <a href="tel:+1-800-123-4567" className="hover:text-amber-500 transition">
                  +1 (800) 123-4567
                </a>
              </p>
            </div>

            {/* Office */}
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 text-center transform transition-all duration-300 hover:scale-105 hover:bg-white/15">
              <div className="h-14 w-14 rounded-full bg-amber-500/20 flex items-center justify-center mx-auto mb-6">
                <MapPin className="h-7 w-7 text-amber-500" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Visit Us</h3>
              <p className="text-gray-300">
                123 Innovation Drive
                <br />
                San Francisco, CA 94103
              </p>
            </div>

            {/* Hours */}
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 text-center transform transition-all duration-300 hover:scale-105 hover:bg-white/15">
              <div className="h-14 w-14 rounded-full bg-amber-500/20 flex items-center justify-center mx-auto mb-6">
                <Clock className="h-7 w-7 text-amber-500" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Business Hours</h3>
              <p className="text-gray-300">
                Monday - Friday
                <br />
                9:00 AM - 6:00 PM PST
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Form & Map */}
      <div className="relative z-10 px-4 pb-24">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-8 md:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Contact Form */}
              <div>
                <h2 className="text-3xl font-bold text-white mb-6">Send Us a Message</h2>
                <p className="text-gray-300 mb-8">
                  Fill out the form below and our team will get back to you as soon as possible.
                </p>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-white text-sm mb-2">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="John Doe"
                        className="w-full px-4 py-3 bg-white/10 border border-gray-300 rounded-md text-white placeholder-gray-400"
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-white text-sm mb-2">
                        Your Email *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="john@example.com"
                        className="w-full px-4 py-3 bg-white/10 border border-gray-300 rounded-md text-white placeholder-gray-400"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="company" className="block text-white text-sm mb-2">
                        Company Name
                      </label>
                      <input
                        type="text"
                        id="company"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        placeholder="Your Company"
                        className="w-full px-4 py-3 bg-white/10 border border-gray-300 rounded-md text-white placeholder-gray-400"
                      />
                    </div>
                    <div>
                      <label htmlFor="subject" className="block text-white text-sm mb-2">
                        Subject *
                      </label>
                      <select
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-white/10 border border-gray-300 rounded-md text-white"
                        required
                      >
                        <option value="" disabled className="bg-gray-800">
                          Select a subject
                        </option>
                        <option value="general" className="bg-gray-800">
                          General Inquiry
                        </option>
                        <option value="support" className="bg-gray-800">
                          Technical Support
                        </option>
                        <option value="sales" className="bg-gray-800">
                          Sales
                        </option>
                        <option value="partnership" className="bg-gray-800">
                          Partnership
                        </option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-white text-sm mb-2">
                      Your Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="How can we help you?"
                      rows={5}
                      className="w-full px-4 py-3 bg-white/10 border border-gray-300 rounded-md text-white placeholder-gray-400"
                      required
                    ></textarea>
                  </div>

                  <div>
                    <button
                      type="submit"
                      disabled={formStatus === "submitting" || formStatus === "success"}
                      className={`flex items-center justify-center w-full md:w-auto px-8 py-3 rounded-md font-medium transition ${
                        formStatus === "success"
                          ? "bg-green-600 text-white"
                          : "bg-amber-500 hover:bg-amber-600 text-white"
                      }`}
                    >
                      {formStatus === "submitting" ? (
                        <>
                          <svg
                            className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                          >
                            <circle
                              className="opacity-25"
                              cx="12"
                              cy="12"
                              r="10"
                              stroke="currentColor"
                              strokeWidth="4"
                            ></circle>
                            <path
                              className="opacity-75"
                              fill="currentColor"
                              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                            ></path>
                          </svg>
                          Sending...
                        </>
                      ) : formStatus === "success" ? (
                        <>
                          <svg
                            className="w-5 h-5 mr-2"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              d="M5 13l4 4L19 7"
                            ></path>
                          </svg>
                          Message Sent!
                        </>
                      ) : (
                        <>
                          <Send className="w-5 h-5 mr-2" />
                          Send Message
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </div>

              {/* Map */}
              <div>
                <h2 className="text-3xl font-bold text-white mb-6">Our Location</h2>
                <p className="text-gray-300 mb-8">
                  Visit our headquarters in the heart of San Francisco's tech district.
                </p>

                <div className="relative h-[400px] rounded-xl overflow-hidden">
                  <div className="absolute inset-0 bg-amber-500/30 rounded-lg blur-md"></div>
                  <div className="relative h-full w-full bg-black/40 backdrop-blur-sm rounded-lg overflow-hidden border border-white/10">
                    {/* This would be a real map in a production environment */}
                    <div className="h-full w-full bg-gray-800 flex items-center justify-center">
                      <div className="text-center">
                        <MapPin className="h-12 w-12 text-amber-500 mx-auto mb-4" />
                        <p className="text-white text-lg font-medium">Teamify Headquarters</p>
                        <p className="text-gray-300">123 Innovation Drive, San Francisco</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="relative z-10 px-4 pb-24">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Frequently Asked Questions</h2>
            <p className="text-xl text-gray-300">Find quick answers to common questions about Teamify.</p>
          </div>

          <div className="space-y-6">
            {/* FAQ Item 1 */}
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6">
              <h3 className="text-xl font-bold text-white mb-3">How do I get started with Teamify?</h3>
              <p className="text-gray-300">
                Getting started is easy! Simply sign up for a free account, invite your team members, and start
                collaborating right away. Our onboarding process will guide you through setting up your workspace.
              </p>
            </div>

            {/* FAQ Item 2 */}
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6">
              <h3 className="text-xl font-bold text-white mb-3">Is there a free trial available?</h3>
              <p className="text-gray-300">
                Yes, we offer a 14-day free trial on all our plans with no credit card required. You'll have full access
                to all features during your trial period.
              </p>
            </div>

            {/* FAQ Item 3 */}
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6">
              <h3 className="text-xl font-bold text-white mb-3">Can I upgrade or downgrade my plan later?</h3>
              <p className="text-gray-300">
                You can upgrade or downgrade your plan at any time. Changes to your subscription will be prorated based
                on your billing cycle.
              </p>
            </div>

            {/* FAQ Item 4 */}
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6">
              <h3 className="text-xl font-bold text-white mb-3">How secure is my data with Teamify?</h3>
              <p className="text-gray-300">
                Security is our top priority. We use industry-standard encryption, regular security audits, and strict
                access controls to ensure your data is always protected. Our platform is SOC 2 compliant.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="relative z-10 px-4 pb-24">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Ready to Transform Your Team's Workflow?</h2>
          <p className="text-xl text-gray-300 mb-8">
            Join thousands of teams that use Teamify to collaborate more effectively and achieve their goals faster.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/signup"
              className="bg-amber-500 hover:bg-amber-600 text-white font-bold py-3 px-8 rounded-md transition"
            >
              Get Started Free
            </a>
            <a
              href="/pricing"
              className="bg-transparent hover:bg-white/10 border border-white text-white font-bold py-3 px-8 rounded-md transition"
            >
              View Pricing
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

