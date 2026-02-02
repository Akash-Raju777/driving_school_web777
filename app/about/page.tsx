import Navbar from "@/components/navbar"
import Footer from "@/components/footer"

export default function About() {
  return (
    <>
      <Navbar />

      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-8 text-foreground">About Friends Driving School</h1>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
            <div>
              <h2 className="text-2xl font-bold mb-4 text-foreground">Our Story</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Friends Driving School was established with a mission to provide affordable, quality driving education
                to aspiring drivers. With over 15 years of experience in the industry, we have trained thousands of
                confident drivers.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Our commitment is to make driving education accessible, practical, and enjoyable for everyone,
                regardless of their background or experience level.
              </p>
            </div>

            <div className="bg-card border border-border rounded-lg p-6">
              <div className="mb-6">
                <h3 className="text-xl font-bold text-foreground mb-2">Experience</h3>
                <p className="text-3xl font-bold text-primary">20+ Years</p>
                <p className="text-muted-foreground">Serving the community</p>
              </div>
              <div>
                <h3 className="text-xl font-bold text-foreground mb-2">Students Trained</h3>
                <p className="text-3xl font-bold text-secondary">5,000+</p>
                <p className="text-muted-foreground">Successful Drivers From Friends School</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="bg-accent/10 rounded-lg p-6 border border-accent/20">
              <h3 className="text-2xl font-bold mb-4 text-foreground">Our Mission</h3>
              <p className="text-muted-foreground leading-relaxed">
                To provide world-class driving education that empowers individuals to become safe, confident, and
                responsible drivers through professional instruction, modern training methods, and personalized support.
              </p>
            </div>

            <div className="bg-primary/10 rounded-lg p-6 border border-primary/20">
              <h3 className="text-2xl font-bold mb-4 text-foreground">Our Vision</h3>
              <p className="text-muted-foreground leading-relaxed">
                To be the most trusted and preferred driving school in the region, recognized for excellence in training
                quality, student satisfaction, and contributing to safer roads through well-trained drivers.
              </p>
            </div>
          </div>

          <h2 className="text-3xl font-bold mb-8 text-foreground">Why Choose Us?</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex gap-4">
              <div className="text-3xl">✓</div>
              <div>
                <h4 className="font-bold text-foreground mb-2">Certified Instructors</h4>
                <p className="text-muted-foreground">
                  All our trainers are professionally certified and background-verified
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="text-3xl">✓</div>
              <div>
                <h4 className="font-bold text-foreground mb-2">Modern Vehicles</h4>
                <p className="text-muted-foreground">
                  Latest model cars and two-wheelers for safe and practical training
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="text-3xl">✓</div>
              <div>
                <h4 className="font-bold text-foreground mb-2">One-to-One Training</h4>
                <p className="text-muted-foreground">Personalized attention tailored to individual learning pace</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="text-3xl">✓</div>
              <div>
                <h4 className="font-bold text-foreground mb-2">Friendly Environment</h4>
                <p className="text-muted-foreground">Supportive and encouraging atmosphere for confident learning</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
