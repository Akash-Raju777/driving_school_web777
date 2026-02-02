import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import Image from "next/image"

export default function Founder() {
  return (
    <>
      <Navbar />

      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-12 text-foreground text-center">Meet Our Founder</h1>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
            <div className="flex justify-center">
              <div className="relative w-full max-w-md aspect-square rounded-lg overflow-hidden shadow-lg border border-border">
                <Image
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=500&fit=crop"
                  alt="Founder"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>

            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">HE</h2>
              <p className="text-lg text-primary font-semibold mb-6">Founder & Head Instructor</p>

              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold mb-2 text-foreground">Our Vision</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    With over 25 years of professional driving experience and a passion for education, John established Friends Driving School to revolutionize how people learn to drive. His commitment to excellence and safety has shaped the foundation of our institution.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-bold mb-2 text-foreground">Experience & Expertise</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex items-start gap-3">
                      <span className="text-primary font-bold mt-1">•</span>
                      <span>25+ years of professional driving experience</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-primary font-bold mt-1">•</span>
                      <span>Certified Master Instructor with multiple awards</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-primary font-bold mt-1">•</span>
                      <span>Dedicated to road safety and driver education</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-primary font-bold mt-1">•</span>
                      <span>Mentored hundreds of instructors nationwide</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-bold mb-2 text-foreground">Philosophy</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Our Fournder believes that every student deserves patient, professional instruction tailored to their learning style. His teaching methodology combines practical skills with defensive driving techniques, ensuring our students become confident and responsible drivers.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-card border border-border rounded-lg p-6 text-center">
              <div className="text-4xl font-bold text-primary mb-2">25+</div>
              <p className="text-foreground font-semibold mb-2">Years Experience</p>
              <p className="text-muted-foreground text-sm">In professional driving and instruction</p>
            </div>

            <div className="bg-card border border-border rounded-lg p-6 text-center">
              <div className="text-4xl font-bold text-primary mb-2">10k+</div>
              <p className="text-foreground font-semibold mb-2">Students Trained</p>
              <p className="text-muted-foreground text-sm">Successfully guided through their driving journey</p>
            </div>

            <div className="bg-card border border-border rounded-lg p-6 text-center">
              <div className="text-4xl font-bold text-primary mb-2">100%</div>
              <p className="text-foreground font-semibold mb-2">Commitment</p>
              <p className="text-muted-foreground text-sm">To student success and safety</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
