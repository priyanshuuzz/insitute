import Link from "next/link"
import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center">
                <span className="font-bold text-primary">ME</span>
              </div>
              <span className="font-bold text-lg">Madhav Excellence</span>
            </div>
            <p className="text-primary-foreground/80 text-sm">
              Premier coaching institute dedicated to your academic success.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="#home" className="text-primary-foreground/80 hover:text-primary-foreground transition">
                  Home
                </Link>
              </li>
              <li>
                <Link href="#videos" className="text-primary-foreground/80 hover:text-primary-foreground transition">
                  Demo Videos
                </Link>
              </li>
              <li>
                <Link href="#faculty" className="text-primary-foreground/80 hover:text-primary-foreground transition">
                  Faculty
                </Link>
              </li>
              <li>
                <Link href="#services" className="text-primary-foreground/80 hover:text-primary-foreground transition">
                  Courses
                </Link>
              </li>
            </ul>
          </div>

          {/* Courses */}
          <div>
            <h4 className="font-semibold mb-4">Courses</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#services" className="text-primary-foreground/80 hover:text-primary-foreground transition">
                  Class 9 Foundation
                </a>
              </li>
              <li>
                <a href="#services" className="text-primary-foreground/80 hover:text-primary-foreground transition">
                  Class 10 Excellence
                </a>
              </li>
              <li>
                <a href="#services" className="text-primary-foreground/80 hover:text-primary-foreground transition">
                  JEE Preparation
                </a>
              </li>
              <li>
                <a href="#services" className="text-primary-foreground/80 hover:text-primary-foreground transition">
                  NEET Preparation
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li className="text-primary-foreground/80">
                <span className="font-semibold">Phone:</span> +91 92755 45964
              </li>
              <li className="text-primary-foreground/80">
                <span className="font-semibold">Email:</span> geeksokgeeks@gmail.com
              </li>
              <li className="text-primary-foreground/80">
                <span className="font-semibold">Location:</span> Indore, MP
              </li>
            </ul>
          </div>
        </div>

        {/* Social Links */}
        <div className="border-t border-primary-foreground/20 pt-8 mb-8">
          <div className="flex justify-center gap-6">
            <a href="#" className="text-primary-foreground/80 hover:text-primary-foreground transition">
              <Facebook size={20} />
            </a>
            <a href="#" className="text-primary-foreground/80 hover:text-primary-foreground transition">
              <Twitter size={20} />
            </a>
            <a href="#" className="text-primary-foreground/80 hover:text-primary-foreground transition">
              <Instagram size={20} />
            </a>
            <a href="#" className="text-primary-foreground/80 hover:text-primary-foreground transition">
              <Linkedin size={20} />
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-primary-foreground/20 pt-8 text-center text-sm text-primary-foreground/80">
          <p>&copy; {currentYear} Madhav Excellence. All rights reserved. | Privacy Policy | Terms of Service</p>
        </div>
      </div>
    </footer>
  )
}
