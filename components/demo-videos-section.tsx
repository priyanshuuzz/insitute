"use client"

import { useState } from "react"
import { Play } from "lucide-react"
import { Button } from "@/components/ui/button"

interface VideoCard {
  id: string
  title: string
  subject: string
  instructor: string
  thumbnail: string
  videoUrl: string
}

const videos: VideoCard[] = [
  {
    id: "1",
    title: "Physics Fundamentals - Motion & Forces",
    subject: "Physics",
    instructor: "Dr. Rajesh Kumar",
    thumbnail: "/physics-class.jpg",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
  },
  {
    id: "2",
    title: "Chemistry Basics - Atomic Structure",
    subject: "Chemistry",
    instructor: "Prof. Priya Sharma",
    thumbnail: "/chemistry-class.jpg",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
  },
  {
    id: "3",
    title: "Mathematics - Calculus Essentials",
    subject: "Mathematics",
    instructor: "Mr. Vikram Singh",
    thumbnail: "/mathematics-class.jpg",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
  },
]

export function DemoVideosSection() {
  const [selectedVideo, setSelectedVideo] = useState<VideoCard | null>(null)

  return (
    <section id="videos" className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Watch Demo Classes</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Get a glimpse of our teaching methodology and expert instructors. Watch sample classes from our most popular
            subjects.
          </p>
        </div>

        {/* Video Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {videos.map((video) => (
            <div key={video.id} className="group cursor-pointer" onClick={() => setSelectedVideo(video)}>
              <div className="relative overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
                <img
                  src={video.thumbnail || "/placeholder.svg"}
                  alt={video.title}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors flex items-center justify-center">
                  <div className="bg-secondary text-secondary-foreground p-3 rounded-full group-hover:scale-110 transition-transform">
                    <Play size={24} fill="currentColor" />
                  </div>
                </div>
              </div>
              <div className="mt-4">
                <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                  {video.title}
                </h3>
                <p className="text-sm text-muted-foreground mt-1">
                  {video.subject} • {video.instructor}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Video Player Modal */}
        {selectedVideo && (
          <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-lg max-w-4xl w-full">
              <div className="flex justify-between items-center p-6 border-b">
                <h3 className="text-xl font-semibold text-foreground">{selectedVideo.title}</h3>
                <button
                  onClick={() => setSelectedVideo(null)}
                  className="text-muted-foreground hover:text-foreground text-2xl"
                >
                  ×
                </button>
              </div>
              <div className="aspect-video bg-black">
                <iframe
                  width="100%"
                  height="100%"
                  src={selectedVideo.videoUrl}
                  title={selectedVideo.title}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              <div className="p-6 border-t">
                <p className="text-sm text-muted-foreground mb-4">
                  Instructor: <span className="font-semibold text-foreground">{selectedVideo.instructor}</span>
                </p>
                <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                  Enroll in {selectedVideo.subject}
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
