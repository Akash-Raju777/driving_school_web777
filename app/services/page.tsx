import Navbar from "@/components/navbar"
import Footer from "@/components/footer"

export default function Services() {
  return (
    <>
      <Navbar />

      {/* Page Header */}
      <section className="py-16 md:py-20 text-center bg-primary text-primary-foreground">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Our Services
        </h1>
        <p className="text-lg md:text-xl max-w-3xl mx-auto text-primary-foreground/90">
          Professional driving training designed to build confidence and road safety
        </p>
      </section>

      {/* Services Section */}
      <section className="py-16 md:py-24 bg-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

            {/* Card */}
            <div className="bg-card border border-border rounded-xl p-8 shadow-sm hover:shadow-lg transition">
              <div className="text-4xl mb-4 text-primary">🚗</div>
              <h3 className="text-xl font-bold mb-2 text-foreground">
                Beginner Driving Course
              </h3>
              <p className="text-muted-foreground">
                Ideal for first-time drivers. Learn basics, traffic rules, and safe driving techniques.
              </p>
            </div>

            {/* Card */}
            <div className="bg-card border border-border rounded-xl p-8 shadow-sm hover:shadow-lg transition">
              <div className="text-4xl mb-4 text-primary">🛣️</div>
              <h3 className="text-xl font-bold mb-2 text-foreground">
                Advanced Driving Training
              </h3>
              <p className="text-muted-foreground">
                Improve highway driving skills, parking techniques, and overall confidence.
              </p>
            </div>

            {/* Card */}
            <div className="bg-card border border-border rounded-xl p-8 shadow-sm hover:shadow-lg transition">
              <div className="text-4xl mb-4 text-primary">🪪</div>
              <h3 className="text-xl font-bold mb-2 text-foreground">
                License Assistance
              </h3>
              <p className="text-muted-foreground">
                Complete guidance for learner’s license and permanent driving license.
              </p>
            </div>

            {/* Card */}
            <div className="bg-card border border-border rounded-xl p-8 shadow-sm hover:shadow-lg transition">
              <div className="text-4xl mb-4 text-primary">⏰</div>
              <h3 className="text-xl font-bold mb-2 text-foreground">
                Flexible Timings
              </h3>
              <p className="text-muted-foreground">
                Morning and evening sessions available as per your convenience.
              </p>
            </div>

            {/* Card */}
            <div className="bg-card border border-border rounded-xl p-8 shadow-sm hover:shadow-lg transition">
              <div className="text-4xl mb-4 text-primary">👨‍🏫</div>
              <h3 className="text-xl font-bold mb-2 text-foreground">
                Professional Trainers
              </h3>
              <p className="text-muted-foreground">
                Certified instructors with a friendly and patient teaching approach.
              </p>
            </div>

            {/* Card */}
            <div className="bg-card border border-border rounded-xl p-8 shadow-sm hover:shadow-lg transition">
              <div className="text-4xl mb-4 text-primary">💰</div>
              <h3 className="text-xl font-bold mb-2 text-foreground">
                Affordable Fees
              </h3>
              <p className="text-muted-foreground">
                Quality driving education at reasonable and transparent pricing.
              </p>
            </div>

          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
