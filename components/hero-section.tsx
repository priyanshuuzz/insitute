import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function HeroSection() {
  return (
    <section id="home" className="relative bg-gradient-to-br from-primary/5 to-secondary/5 py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <div className="inline-block bg-secondary/20 text-primary px-4 py-2 rounded-full text-sm font-semibold">
              Excellence in Education
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground leading-tight">
              Your Path to Success Starts Here
            </h1>
            <p className="text-lg text-muted-foreground max-w-lg">
              Madhav Excellence provides comprehensive coaching for JEE, NEET, and Class 9-12 preparation with expert
              faculty and proven results.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                Start Your Journey
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-primary text-primary hover:bg-primary/5 bg-transparent"
              >
                Watch Demo
              </Button>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative h-96 md:h-full">
            <img
              src="/students-studying-together-in-classroom.jpg"
              alt="Students studying"
              className="w-full h-full object-cover rounded-lg shadow-lg"
            />
            <div className="absolute -bottom-4 -right-4 bg-secondary text-secondary-foreground px-6 py-3 rounded-lg shadow-lg font-semibold">
              500+ Students Enrolled
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
