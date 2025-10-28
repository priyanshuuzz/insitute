import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Mail } from "lucide-react"

interface FacultyMember {
  id: string
  name: string
  subject: string
  qualification: string
  experience: string
  image: string
  email: string
  specialization: string[]
}

const faculty: FacultyMember[] = [
  {
    id: "1",
    name: "Dr. Rajesh Kumar",
    subject: "Physics",
    qualification: "Ph.D. in Physics",
    experience: "15+ years",
    image: "/faculty-rajesh.jpg",
    email: "rajesh@madhavexcellence.com",
    specialization: ["Mechanics", "Thermodynamics", "Electromagnetism"],
  },
  {
    id: "2",
    name: "Prof. Priya Sharma",
    subject: "Chemistry",
    qualification: "M.Sc. Chemistry",
    experience: "12+ years",
    image: "/faculty-priya.jpg",
    email: "priya@madhavexcellence.com",
    specialization: ["Organic Chemistry", "Inorganic Chemistry", "Physical Chemistry"],
  },
  {
    id: "3",
    name: "Mr. Vikram Singh",
    subject: "Mathematics",
    qualification: "M.Sc. Mathematics",
    experience: "18+ years",
    image: "/faculty-vikram.jpg",
    email: "vikram@madhavexcellence.com",
    specialization: ["Calculus", "Algebra", "Coordinate Geometry"],
  },
  {
    id: "4",
    name: "Ms. Anjali Patel",
    subject: "Biology",
    qualification: "M.Sc. Biology",
    experience: "10+ years",
    image: "/faculty-anjali.jpg",
    email: "anjali@madhavexcellence.com",
    specialization: ["Botany", "Zoology", "Ecology"],
  },
]

export function FacultySection() {
  return (
    <section id="faculty" className="py-20 md:py-32 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Meet Our Expert Faculty</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Learn from highly qualified and experienced educators dedicated to your success. Our faculty members bring
            years of expertise and passion for teaching.
          </p>
        </div>

        {/* Faculty Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {faculty.map((member) => (
            <Card key={member.id} className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
              <div className="aspect-square overflow-hidden bg-muted">
                <img
                  src={member.image || "/placeholder.svg"}
                  alt={member.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <h3 className="font-bold text-lg text-foreground mb-1">{member.name}</h3>
                <p className="text-sm font-semibold text-primary mb-3">{member.subject}</p>

                <div className="space-y-2 mb-4 text-sm text-muted-foreground">
                  <p>
                    <span className="font-semibold">Qualification:</span> {member.qualification}
                  </p>
                  <p>
                    <span className="font-semibold">Experience:</span> {member.experience}
                  </p>
                </div>

                <div className="mb-4">
                  <p className="text-xs font-semibold text-foreground mb-2">Specialization:</p>
                  <div className="flex flex-wrap gap-2">
                    {member.specialization.map((spec) => (
                      <Badge key={spec} variant="secondary" className="text-xs">
                        {spec}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="space-y-2 pt-4 border-t">
                  <a
                    href={`mailto:${member.email}`}
                    className="flex items-center gap-2 text-sm text-primary hover:text-primary/80 transition-colors"
                  >
                    <Mail size={16} />
                    Contact
                  </a>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
