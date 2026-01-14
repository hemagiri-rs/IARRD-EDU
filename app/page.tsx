"use client";

import { motion } from "framer-motion";
import { ArrowRight, Rocket, Satellite, Shield, Ship, Telescope, Users, BookOpen, Target, TrendingUp } from "lucide-react";
import Link from "next/link";
import CourseCard from "@/components/CourseCard";
import StatsCounter from "@/components/StatsCounter";
import NewsletterForm from "@/components/NewsletterForm";
import ComingSoon from "@/components/ComingSoon";

const learningTracks = [
  {
    title: "Space Technology",
    description: "Master satellite systems, orbital mechanics, and spacecraft design. Learn from industry experts about the future of space exploration.",
    icon: Satellite,
    href: "/courses/space-technology",
    timeline: "Q2 2026",
    gradient: "bg-gradient-to-br from-cyan-500 to-blue-600",
  },
  {
    title: "Rocketry & Propulsion",
    description: "Dive deep into rocket science, propulsion systems, and launch vehicle technology. Build real rockets and understand the physics behind them.",
    icon: Rocket,
    href: "/courses/rocketry",
    timeline: "Q2 2026",
    gradient: "bg-gradient-to-br from-blue-500 to-purple-600",
  },
  {
    title: "Defense & AI",
    description: "Explore defense technologies, AI applications in security, and autonomous systems. Learn cutting-edge defense strategies.",
    icon: Shield,
    href: "/courses/defense-ai",
    timeline: "Q3 2026",
    gradient: "bg-gradient-to-br from-purple-500 to-pink-600",
  },
  {
    title: "Marine Technology",
    description: "Understand naval systems, underwater robotics, and marine exploration. Discover the depths of ocean technology.",
    icon: Ship,
    href: "/courses/marine-technology",
    timeline: "Q3 2026",
    gradient: "bg-gradient-to-br from-teal-500 to-cyan-600",
  },
  {
    title: "Astronomy",
    description: "Study celestial bodies, astrophysics, and observational astronomy. Explore the mysteries of the universe.",
    icon: Telescope,
    href: "/courses/astronomy",
    timeline: "Q4 2026",
    gradient: "bg-gradient-to-br from-indigo-500 to-blue-600",
  },
];

const stats = [
  { label: "Students Enrolled", value: 0, suffix: "+", comingSoon: true },
  { label: "Courses Available", value: 5, suffix: "", comingSoon: true },
  { label: "Projects Completed", value: 0, suffix: "+", comingSoon: true },
  { label: "Industry Partners", value: 0, suffix: "+", comingSoon: true },
];

const features = [
  {
    icon: Users,
    title: "Expert Instructors",
    description: "Learn from ISRO scientists, defense experts, and industry professionals with decades of experience.",
  },
  {
    icon: BookOpen,
    title: "Hands-On Projects",
    description: "Build real rockets, design satellites, and work on cutting-edge projects that matter.",
  },
  {
    icon: Target,
    title: "Career Pathways",
    description: "Direct pathways to careers in ISRO, DRDO, HAL, and leading aerospace companies.",
  },
  {
    icon: TrendingUp,
    title: "Industry Recognition",
    description: "Certifications recognized by top space and defense organizations across India.",
  },
];

export default function Home() {
  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="max-w-7xl mx-auto text-center z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8"
            >
              <Rocket className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-primary">Education Division of IARRD</span>
            </motion.div>

            <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-foreground mb-6">
              Launch Your Journey in
              <span className="block mt-2 bg-gradient-to-r from-primary via-blue-400 to-cyan-400 bg-clip-text text-transparent">
                Space & Defense Technology
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              Master the technologies shaping India's future in space exploration, defense systems, 
              marine innovation, and astronomical research.
            </p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
            >
              <Link
                href="/courses"
                className="group px-8 py-4 rounded-full bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-all flex items-center space-x-2"
              >
                <span>Explore Courses</span>
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/about"
                className="px-8 py-4 rounded-full border-2 border-primary text-primary font-semibold hover:bg-primary/10 transition-all"
              >
                Learn More
              </Link>
            </motion.div>

            {/* Coming Soon Banner */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="max-w-2xl mx-auto"
            >
              <ComingSoon
                variant="banner"
                title="Content Under Development"
                description="Our courses are being developed by industry experts. Join the waitlist to be notified when we launch!"
                timeline="Q2 2026"
              />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="relative inline-block">
                  {stat.comingSoon ? (
                    <div className="text-4xl md:text-5xl font-bold text-muted-foreground/30">
                      {stat.value}{stat.suffix}
                    </div>
                  ) : (
                    <StatsCounter
                      end={stat.value}
                      suffix={stat.suffix}
                      duration={2}
                    />
                  )}
                  {stat.comingSoon && (
                    <div className="absolute -top-2 -right-6 text-xs px-2 py-1 rounded bg-primary/20 text-primary font-medium">
                      Soon
                    </div>
                  )}
                </div>
                <p className="text-sm text-muted-foreground mt-2">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Learning Tracks */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Choose Your Learning Path
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Explore our comprehensive tracks designed to prepare you for careers in India's 
              most exciting technology sectors.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {learningTracks.map((track, index) => (
              <motion.div
                key={track.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <CourseCard {...track} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose IARRD EDU */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card/50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Why Choose IARRD EDU?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Join India's premier educational platform for space and defense technology
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center p-6"
              >
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="inline-flex p-4 rounded-full bg-primary/10 mb-4"
                >
                  <feature.icon className="h-8 w-8 text-primary" />
                </motion.div>
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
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
              Be the First to Launch
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join our waitlist and get early access to courses, exclusive content, and special 
              launch offers. Over 500+ students already waiting!
            </p>
            <div className="flex justify-center">
              <NewsletterForm />
            </div>
            <p className="text-sm text-muted-foreground mt-6">
              Part of{" "}
              <a
                href="https://iarrd.org"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline font-medium"
              >
                Indian Astronomy Rocket Research and Development
              </a>
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

