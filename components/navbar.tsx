"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { Menu, X } from "lucide-react"

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()

  const isActive = (href: string) => pathname === href

  const navLinkClass = (href: string) =>
    `transition font-medium ${
      isActive(href)
        ? "opacity-100 underline underline-offset-4"
        : "opacity-90 hover:opacity-100"
    }`

  return (
    <nav className="sticky top-0 z-50 bg-primary text-primary-foreground shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="font-bold text-2xl hover:opacity-90 transition">
             Friends Driving School
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-8">
            <Link href="/" className={navLinkClass("/")}>
              Home
            </Link>
            <Link href="/services" className={navLinkClass("/services")}>
              Services
            </Link>
            <Link href="/about" className={navLinkClass("/about")}>
              About Us
            </Link>
            <Link href="/founder" className={navLinkClass("/founder")}>
              Founder
            </Link>
            <Link href="/contact" className={navLinkClass("/contact")}>
              Contact
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 hover:bg-primary-foreground hover:text-primary rounded transition"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 flex flex-col gap-4">
            <Link href="/" className={`${navLinkClass("/")} block`} onClick={() => setIsOpen(false)}>
              Home
            </Link>
            <Link href="/services" className={`${navLinkClass("/services")} block`} onClick={() => setIsOpen(false)}>
              Services
            </Link>
            <Link href="/about" className={`${navLinkClass("/about")} block`} onClick={() => setIsOpen(false)}>
              About Us
            </Link>
            <Link href="/founder" className={`${navLinkClass("/founder")} block`} onClick={() => setIsOpen(false)}>
              Founder
            </Link>
            <Link href="/contact" className={`${navLinkClass("/contact")} block`} onClick={() => setIsOpen(false)}>
              Contact
            </Link>
          </div>
        )}
      </div>
    </nav>
  )
}
