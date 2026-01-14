"use client";

import { motion } from "framer-motion";
import { Search, Filter, Rocket, Satellite, Shield, Ship, Telescope } from "lucide-react";
import ComingSoon from "@/components/ComingSoon";
import NewsletterForm from "@/components/NewsletterForm";

const courses = [
  {
    title: "Space Technology Track",
    description: "Comprehensive program covering satellite systems, orbital mechanics, spacecraft design, and space mission planning. Learn to design and operate satellites for communication, navigation, and Earth observation.",
    icon: Satellite,
    href: "/courses/space-technology",
    timeline: "Q2 2026",
    gradient: "bg-gradient-to-br from-cyan-500 to-blue-600",
    modules: ["Beginner", "Intermediate", "Advanced"],
    duration: "12 months",
  },
  {
    title: "Rocketry & Propulsion Track",
    description: "Deep dive into rocket science, propulsion systems, launch vehicle technology, and mission operations. Build and test real rockets while mastering the physics of space travel.",
    icon: Rocket,
    href: "/courses/rocketry",
    timeline: "Q2 2026",
    gradient: "bg-gradient-to-br from-blue-500 to-purple-600",
    modules: ["Beginner", "Intermediate", "Advanced"],
    duration: "12 months",
  },
  {
    title: "Defense & AI Track",
    description: "Explore cutting-edge defense technologies, AI applications in security, autonomous systems, and strategic defense planning. Learn from defense experts and work on real-world scenarios.",
    icon: Shield,
    href: "/courses/defense-ai",
    timeline: "Q3 2026",
    gradient: "bg-gradient-to-br from-purple-500 to-pink-600",
    modules: ["Beginner", "Intermediate", "Advanced"],
    duration: "10 months",
  },
  {
    title: "Marine Technology Track",
    description: "Master naval systems, underwater robotics, marine exploration, and oceanographic technology. Understand the intersection of defense and marine innovation.",
    icon: Ship,
    href: "/courses/marine-technology",
    timeline: "Q3 2026",
    gradient: "bg-gradient-to-br from-teal-500 to-cyan-600",
    modules: ["Beginner", "Intermediate", "Advanced"],
    duration: "10 months",
  },
  {
    title: "Astronomy Track",
    description: "Study celestial bodies, astrophysics, observational astronomy, and space science. Work with telescopes, analyze astronomical data, and explore the cosmos.",
    icon: Telescope,
    href: "/courses/astronomy",
    timeline: "Q4 2026",
    gradient: "bg-gradient-to-br from-indigo-500 to-blue-600",
    modules: ["Beginner", "Intermediate", "Advanced"],
    duration: "8 months",
  },
];

export default function CoursesPage() {
  return (
    <div className="relative min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-foreground mb-6">
              Explore Our
              <span className="block mt-2 bg-gradient-to-r from-primary via-blue-400 to-cyan-400 bg-clip-text text-transparent">
                Course Tracks
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
              Choose from our comprehensive learning paths designed to transform you into a space 
              and defense technology expert.
            </p>

            {/* Coming Soon Banner */}
            <div className="max-w-3xl mx-auto mb-12">
              <ComingSoon
                variant="banner"
                title="Courses Under Development"
                description="Our expert instructors are crafting world-class content. Be among the first to enroll!"
                timeline="Q2 2026"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Search and Filter Section */}
      <section className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-card/50 backdrop-blur-sm border border-border rounded-xl p-6"
          >
            <div className="flex flex-col md:flex-row gap-4">
              {/* Search Bar */}
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search courses..."
                  disabled
                  className="w-full pl-11 pr-4 py-3 rounded-lg bg-background/50 border border-border focus:outline-none focus:ring-2 focus:ring-primary disabled:opacity-50 disabled:cursor-not-allowed"
                />
              </div>

              {/* Filter Button */}
              <button
                disabled
                className="px-6 py-3 rounded-lg bg-primary/10 text-primary font-medium hover:bg-primary/20 transition-all flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Filter className="h-5 w-5" />
                <span>Filters</span>
              </button>
            </div>

            <p className="text-sm text-muted-foreground mt-4 flex items-center">
              <span className="inline-block w-2 h-2 rounded-full bg-primary mr-2 animate-pulse" />
              Search and filters will be available when courses launch
            </p>
          </motion.div>
        </div>
      </section>

      {/* Course Cards Grid */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {courses.map((course, index) => (
              <motion.div
                key={course.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="h-full"
              >
                <div className="group h-full p-8 rounded-xl border border-border bg-card backdrop-blur-sm overflow-hidden transition-all hover:border-primary/50 relative">
                  {/* Gradient Background */}
                  <div className={`absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity ${course.gradient}`} />

                  {/* Coming Soon Badge */}
                  <div className="absolute top-6 right-6 px-3 py-1 rounded-full bg-primary/20 text-primary text-xs font-medium">
                    Coming {course.timeline}
                  </div>

                  {/* Icon */}
                  <motion.div
                    whileHover={{ rotate: 10 }}
                    transition={{ duration: 0.3 }}
                    className="inline-flex p-4 rounded-lg bg-primary/10 mb-6"
                  >
                    <course.icon className="h-10 w-10 text-primary" />
                  </motion.div>

                  {/* Content */}
                  <h3 className="text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                    {course.title}
                  </h3>
                  
                  <p className="text-sm text-muted-foreground mb-6">
                    {course.description}
                  </p>

                  {/* Course Details */}
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Duration:</span>
                      <span className="font-medium text-foreground">{course.duration}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Modules:</span>
                      <span className="font-medium text-foreground">{course.modules.join(" · ")}</span>
                    </div>
                  </div>

                  {/* CTA Button */}
                  <button className="w-full py-3 rounded-lg border-2 border-primary text-primary font-medium hover:bg-primary hover:text-primary-foreground transition-all">
                    Notify Me When Available
                  </button>

                  {/* Hover Indicator */}
                  <div className="absolute bottom-0 left-0 w-0 h-1 bg-gradient-to-r from-primary to-blue-400 group-hover:w-full transition-all duration-300" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* What to Expect Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card/30">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              What to Expect
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Each course track is designed to take you from beginner to expert
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-center p-6"
            >
              <div className="text-4xl font-bold text-primary mb-2">01</div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Beginner</h3>
              <p className="text-sm text-muted-foreground">
                Foundational concepts, basic principles, and introduction to tools and technologies
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-center p-6"
            >
              <div className="text-4xl font-bold text-primary mb-2">02</div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Intermediate</h3>
              <p className="text-sm text-muted-foreground">
                Advanced topics, hands-on projects, and real-world applications
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="text-center p-6"
            >
              <div className="text-4xl font-bold text-primary mb-2">03</div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Advanced</h3>
              <p className="text-sm text-muted-foreground">
                Expert-level skills, research projects, and industry certifications
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-primary/10 to-blue-500/10 rounded-2xl p-8 md:p-12 text-center border border-primary/20"
          >
            <Rocket className="h-16 w-16 text-primary mx-auto mb-6" />
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Ready to Begin Your Journey?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join our waitlist to get notified when enrollment opens. Early subscribers get 
              exclusive discounts and bonus content!
            </p>
            <div className="flex justify-center">
              <NewsletterForm />
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
