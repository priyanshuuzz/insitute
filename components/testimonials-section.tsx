import { Card } from "@/components/ui/card"
import { Star } from "lucide-react"

interface Testimonial {
  id: string
  name: string
  course: string
  score: string
  image: string
  quote: string
  rating: number
}

const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Aarav Patel",
    course: "JEE Advanced",
    score: "AIR 245",
    image: "/student-aarav.jpg",
    quote:
      "Madhav Excellence transformed my preparation. The faculty's personalized approach and regular mock tests helped me crack JEE Advanced. Highly recommended!",
    rating: 5,
  },
  {
    id: "2",
    name: "Diya Sharma",
    course: "NEET",
    score: "99.2 Percentile",
    image: "/student-diya.jpg",
    quote:
      "The best coaching institute I could have chosen. The teachers are incredibly supportive and the study material is comprehensive. I achieved my dream score!",
    rating: 5,
  },
  {
    id: "3",
    name: "Rohan Verma",
    course: "Class 12 Foundation",
    score: "95% in Boards",
    image: "/student-rohan.jpg",
    quote:
      "Outstanding teaching quality and a supportive learning environment. The foundation classes prepared me perfectly for competitive exams. Thank you!",
    rating: 5,
  },
]

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Success Stories</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Hear from our students who have achieved their dreams with Madhav Excellence. Their success is our pride.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.id} className="p-8 hover:shadow-lg transition-shadow duration-300">
              {/* Rating Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} size={18} className="fill-secondary text-secondary" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-foreground mb-6 leading-relaxed italic">"{testimonial.quote}"</p>

              {/* Student Info */}
              <div className="flex items-center gap-4 pt-6 border-t">
                <img
                  src={testimonial.image || "/placeholder.svg"}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h4 className="font-semibold text-foreground">{testimonial.name}</h4>
                  <p className="text-sm text-muted-foreground">{testimonial.course}</p>
                  <p className="text-sm font-semibold text-primary">{testimonial.score}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Stats Section */}
        <div className="grid md:grid-cols-4 gap-8 mt-20 pt-20 border-t">
          <div className="text-center">
            <div className="text-4xl font-bold text-primary mb-2">500+</div>
            <p className="text-muted-foreground">Students Enrolled</p>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-primary mb-2">95%</div>
            <p className="text-muted-foreground">Success Rate</p>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-primary mb-2">50+</div>
            <p className="text-muted-foreground">Expert Faculty</p>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-primary mb-2">15+</div>
            <p className="text-muted-foreground">Years Experience</p>
          </div>
        </div>
      </div>
    </section>
  )
}
