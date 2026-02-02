"use client"

import type React from "react"

import { useState } from "react"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { MessageCircle } from "lucide-react"

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    // Create WhatsApp message
    const message = `Hello, I am ${formData.name}.\nPhone: ${formData.phone}\nEmail: ${formData.email}\n\nMessage: ${formData.message}`
    const encodedMessage = encodeURIComponent(message)
    const whatsappUrl = `https://wa.me/916384241882?text=${encodedMessage}`
    
    // Open WhatsApp
    window.open(whatsappUrl, "_blank")
    
    setSubmitted(true)
    setTimeout(() => {
      setFormData({ name: "", phone: "", email: "", message: "" })
      setSubmitted(false)
    }, 3000)
  }

  return (
    <>
      <Navbar />

      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-4 text-foreground">Get In Touch</h1>
          <p className="text-center text-muted-foreground text-lg mb-12 text-balance">
            Have questions? We'd love to hear from you. Send us a message!
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-card border border-border rounded-lg p-8">
              <h2 className="text-2xl font-bold mb-6 text-foreground">Send us a Message</h2>

              {submitted && (
                <div className="mb-6 p-4 bg-green-100 border border-green-300 rounded-lg text-green-800 font-semibold">
                  ✓ Thank you! We'll get back to you soon.
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-input rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-input rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition"
                    placeholder="Your phone number"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-input rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition"
                    placeholder="Your email"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-2 border border-input rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition resize-none"
                    placeholder="Your message"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-primary text-primary-foreground py-3 rounded-lg font-bold hover:opacity-90 transition"
                >
                  Send Message
                </button>
              </form>
            </div>

            {/* Contact Information */}
            <div>
              <div className="space-y-8">
                <div className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition">
                  <h3 className="text-xl font-bold text-foreground mb-3 flex items-center gap-2">📍 Address</h3>
                  <p className="text-muted-foreground">
                    Grama Bank Opp,Saelm Main Road
                    <br />
                    Chinnasalem - 606 201
                    <br />
                    Kallakurichi (dt)
                  </p>
                </div>

                <div className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition">
                  <h3 className="text-xl font-bold text-foreground mb-3 flex items-center gap-2">📞 Phone</h3>
                  <p className="text-muted-foreground">
                    <a href="tel:+1234567890" className="hover:text-primary transition">
                      6384241882
                    </a>
                  </p>
                </div>

                <div className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition">
                  <h3 className="text-xl font-bold text-foreground mb-3 flex items-center gap-2">📧 Email</h3>
                  <p className="text-muted-foreground">
                    <a href="mailto:info@friendsdrivingschool.com" className="hover:text-primary transition">
                   ash268201@gmail.com
                    </a>
                  </p>
                </div>

                <div className="bg-accent/20 border border-accent/40 rounded-lg p-6">
                  <h3 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                    <MessageCircle className="text-accent" />
                    WhatsApp Support
                  </h3>
                  <p className="text-muted-foreground mb-4">Chat with us directly on WhatsApp for quick responses</p>
                  <a
                    href="https://wa.me/916384241882"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block bg-accent text-accent-foreground px-6 py-2 rounded-lg font-bold hover:opacity-90 transition"
                  >
                    Open WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
