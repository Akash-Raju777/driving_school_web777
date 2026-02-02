import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import Link from "next/link"

export default function Home() {
  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary via-primary/90 to-primary text-primary-foreground py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="mb-4 flex justify-center">
            <div className=" center justify-center text-6xl height-43 w-43 rounded-lg overflow-hidden">
              <img src="/fds logo.jpeg" alt="Friends Driving School Logo" className="h-40 w-40 rounded-lg" />
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance">Learn to Drive with Confidence</h1>
          <p className="text-xl md:text-2xl mb-8 text-primary-foreground/90 text-balance">
            Friends Driving School – Safe, Smart & Professional Driving Training
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <button className="bg-accent text-accent-foreground px-8 py-3 rounded-lg font-bold hover:opacity-90 transition w-full sm:w-auto">
                Enroll Now
              </button>
            </Link>
            <Link href="/contact">
              <button className="border-2 border-primary-foreground text-primary-foreground px-8 py-3 rounded-lg font-bold hover:bg-primary-foreground/10 transition w-full sm:w-auto">
                Contact Us
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-foreground">
            Why Choose Friends Driving School?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center p-6 rounded-lg bg-card border border-border hover:shadow-lg transition">
              <div className="text-5xl mb-4">🚗</div>
              <h3 className="text-lg font-bold mb-2 text-foreground">Professional Trainers</h3>
              <p className="text-muted-foreground">Certified and experienced instructors dedicated to your success</p>
            </div>

            <div className="text-center p-6 rounded-lg bg-card border border-border hover:shadow-lg transition">
              <div className="text-5xl mb-4">⏰</div>
              <h3 className="text-lg font-bold mb-2 text-foreground">Flexible Timings</h3>
              <p className="text-muted-foreground">Schedule classes at times that work best for you</p>
            </div>

            <div className="text-center p-6 rounded-lg bg-card border border-border hover:shadow-lg transition">
              <div className="text-5xl mb-4">💰</div>
              <h3 className="text-lg font-bold mb-2 text-foreground">Affordable Fees</h3>
              <p className="text-muted-foreground">Competitive pricing for quality driving education</p>
            </div>

            <div className="text-center p-6 rounded-lg bg-card border border-border hover:shadow-lg transition">
              <div className="text-5xl mb-4">🪪</div>
              <h3 className="text-lg font-bold mb-2 text-foreground">License Support</h3>
              <p className="text-muted-foreground">Complete guidance through the licensing process</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
