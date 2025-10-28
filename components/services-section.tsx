import type React from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CheckCircle2, BookOpen, Users, Zap } from "lucide-react"

interface Course {
  id: string
  name: string
  level: string
  duration: string
  students: number
  price: string
  features: string[]
  icon: React.ReactNode
}

const courses: Course[] = [
  {
    id: "1",
    name: "Class 9 Foundation",
    level: "Class 9",
    duration: "1 Year",
    students: 120,
    price: "₹25,000",
    features: ["Expert Faculty", "Regular Tests", "Doubt Sessions", "Study Material"],
    icon: <BookOpen className="w-6 h-6" />,
  },
  {
    id: "2",
    name: "Class 10 Excellence",
    level: "Class 10",
    duration: "1 Year",
    students: 150,
    price: "₹30,000",
    features: ["Board Preparation", "Mock Exams", "Personalized Guidance", "Career Counseling"],
    icon: <Users className="w-6 h-6" />,
  },
  {
    id: "3",
    name: "JEE Preparation",
    level: "Advanced",
    duration: "2 Years",
    students: 200,
    price: "₹80,000",
    features: ["Advanced Concepts", "Problem Solving", "Test Series", "Mentorship"],
    icon: <Zap className="w-6 h-6" />,
  },
  {
    id: "4",
    name: "NEET Preparation",
    level: "Advanced",
    duration: "2 Years",
    students: 180,
    price: "₹75,000",
    features: ["Biology Focus", "Medical Concepts", "Practice Tests", "Expert Guidance"],
    icon: <BookOpen className="w-6 h-6" />,
  },
]

export function ServicesSection() {
  return (
    <section id="services" className="py-20 md:py-32 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Our Courses & Services</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive coaching programs designed to help you excel in your academic journey. Choose the course that
            fits your goals.
          </p>
        </div>

        {/* Courses Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {courses.map((course) => (
            <Card
              key={course.id}
              className="overflow-hidden hover:shadow-lg transition-shadow duration-300 flex flex-col"
            >
              <div className="p-6 bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center h-24">
                <div className="text-primary">{course.icon}</div>
              </div>

              <div className="p-6 flex-1 flex flex-col">
                <h3 className="font-bold text-lg text-foreground mb-2">{course.name}</h3>
                <p className="text-sm text-muted-foreground mb-4">{course.level}</p>

                <div className="space-y-2 mb-6 flex-1">
                  <p className="text-sm">
                    <span className="font-semibold text-foreground">Duration:</span> {course.duration}
                  </p>
                  <p className="text-sm">
                    <span className="font-semibold text-foreground">Students:</span> {course.students}+
                  </p>
                </div>

                <div className="mb-6">
                  <p className="text-xs font-semibold text-foreground mb-3">Features:</p>
                  <ul className="space-y-2">
                    {course.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <CheckCircle2 size={16} className="text-secondary flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t pt-4">
                  <p className="text-2xl font-bold text-primary mb-4">{course.price}</p>
                  <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">Enroll Now</Button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Additional Services */}
        <div className="bg-white rounded-lg p-8 md:p-12">
          <h3 className="text-2xl font-bold text-foreground mb-8 text-center">Additional Services</h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <BookOpen className="w-8 h-8 text-primary" />
              </div>
              <h4 className="font-semibold text-foreground mb-2">Study Material</h4>
              <p className="text-muted-foreground text-sm">
                Comprehensive notes and practice problems curated by expert faculty
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Zap className="w-8 h-8 text-primary" />
              </div>
              <h4 className="font-semibold text-foreground mb-2">Mock Tests</h4>
              <p className="text-muted-foreground text-sm">
                Regular mock exams to assess your progress and identify weak areas
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-primary" />
              </div>
              <h4 className="font-semibold text-foreground mb-2">Doubt Sessions</h4>
              <p className="text-muted-foreground text-sm">
                One-on-one and group sessions to clarify concepts and resolve doubts
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
