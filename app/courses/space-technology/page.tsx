"use client";

import { motion } from "framer-motion";
import { Satellite, CheckCircle, Clock, Users, Award, ArrowRight, Target, Briefcase } from "lucide-react";
import NewsletterForm from "@/components/NewsletterForm";
import Link from "next/link";

const modules = [
  {
    level: "Beginner",
    duration: "3 months",
    topics: [
      "Introduction to Space Systems",
      "Orbital Mechanics Fundamentals",
      "Satellite Components Overview",
      "Space Environment Basics",
      "Communication Systems Intro",
    ],
  },
  {
    level: "Intermediate",
    duration: "5 months",
    topics: [
      "Spacecraft Design & Engineering",
      "Attitude Control Systems",
      "Power Systems for Satellites",
      "Payload Integration",
      "Mission Planning & Operations",
    ],
  },
  {
    level: "Advanced",
    duration: "4 months",
    topics: [
      "Advanced Orbital Dynamics",
      "Satellite Constellation Design",
      "Deep Space Communication",
      "Autonomous Systems",
      "Capstone Project: Design Your Satellite",
    ],
  },
];

const outcomes = [
  "Design and analyze satellite systems for various applications",
  "Understand orbital mechanics and spacecraft dynamics",
  "Work with satellite communication protocols and systems",
  "Develop mission plans and operational procedures",
  "Build and test CubeSat prototypes",
  "Analyze space mission data and telemetry",
];

const prerequisites = [
  "Basic understanding of physics and mathematics",
  "Interest in space technology and engineering",
  "No prior space industry experience required",
  "Programming knowledge is helpful but not mandatory",
];

const careers = [
  "Satellite Systems Engineer",
  "Spacecraft Design Engineer",
  "Mission Operations Specialist",
  "Space Systems Analyst",
  "Orbital Mechanics Engineer",
  "CubeSat Developer",
];

const targetAudience = [
  "Engineering students interested in space technology",
  "Professionals looking to transition into space industry",
  "Aerospace enthusiasts and hobbyists",
  "Researchers in related fields",
  "Startup founders in space tech sector",
];

export default function SpaceTechnologyPage() {
  return (
    <div className="relative min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary/5 to-blue-500/5">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Link
              href="/courses"
              className="inline-flex items-center text-sm text-muted-foreground hover:text-primary mb-6 transition-colors"
            >
              ← Back to All Courses
            </Link>

            <div className="flex flex-col md:flex-row items-start gap-8">
              <div className="flex-1">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                  className="inline-flex p-4 rounded-xl bg-primary/10 mb-6"
                >
                  <Satellite className="h-12 w-12 text-primary" />
                </motion.div>

                <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
                  Space Technology Track
                </h1>

                <p className="text-lg text-muted-foreground mb-6">
                  Master satellite systems, orbital mechanics, and spacecraft design. Learn from industry 
                  experts about the future of space exploration and satellite technology.
                </p>

                <div className="flex flex-wrap gap-4 mb-6">
                  <div className="flex items-center space-x-2 text-sm">
                    <Clock className="h-5 w-5 text-primary" />
                    <span className="text-muted-foreground">12 months</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm">
                    <Users className="h-5 w-5 text-primary" />
                    <span className="text-muted-foreground">All levels</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm">
                    <Award className="h-5 w-5 text-primary" />
                    <span className="text-muted-foreground">Industry certified</span>
                  </div>
                </div>

                <div className="inline-flex px-4 py-2 rounded-full bg-primary/20 text-primary text-sm font-medium">
                  Expected Launch: Q2 2026
                </div>
              </div>

              {/* Waitlist Card */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                className="w-full md:w-96 bg-card border border-border rounded-xl p-6"
              >
                <h3 className="text-xl font-semibold text-foreground mb-4">
                  Join the Waitlist
                </h3>
                <p className="text-sm text-muted-foreground mb-6">
                  Be among the first to enroll when this track launches. Early subscribers get 
                  special discounts!
                </p>
                <NewsletterForm />
                <p className="text-xs text-muted-foreground mt-4 text-center">
                  250+ students already registered
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Track Overview */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-foreground mb-8">Track Overview</h2>
            
            <div className="prose prose-lg max-w-none text-muted-foreground">
              <p>
                The Space Technology Track is a comprehensive 12-month program designed to transform you into a 
                satellite systems expert. You'll learn from ISRO scientists and industry professionals who have 
                worked on real space missions.
              </p>
              <p>
                This track covers everything from the fundamentals of orbital mechanics to advanced spacecraft 
                design. You'll work on hands-on projects, including designing and potentially building your own 
                CubeSat. By the end of the program, you'll be ready for careers in the rapidly growing Indian 
                space industry.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Course Modules */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-card/30">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-foreground mb-4">Course Modules</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Structured learning path from fundamentals to advanced concepts
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {modules.map((module, index) => (
                <motion.div
                  key={module.level}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="relative bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-all"
                >
                  {/* Coming Soon Overlay */}
                  <div className="absolute inset-0 bg-background/60 backdrop-blur-[2px] rounded-xl flex items-center justify-center z-10">
                    <div className="text-center">
                      <div className="inline-block px-4 py-2 rounded-full bg-primary/20 text-primary text-sm font-medium">
                        Coming Q2 2026
                      </div>
                    </div>
                  </div>

                  <div className="opacity-50">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-xl font-semibold text-foreground">{module.level}</h3>
                      <span className="text-sm text-muted-foreground">{module.duration}</span>
                    </div>

                    <ul className="space-y-2">
                      {module.topics.map((topic) => (
                        <li key={topic} className="flex items-start space-x-2 text-sm text-muted-foreground">
                          <CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                          <span>{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Learning Outcomes */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Left Column */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center space-x-2 mb-4">
                <Target className="h-6 w-6 text-primary" />
                <h2 className="text-3xl font-bold text-foreground">Learning Outcomes</h2>
              </div>
              <p className="text-muted-foreground mb-6">
                By completing this track, you will be able to:
              </p>
              <ul className="space-y-3">
                {outcomes.map((outcome, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-start space-x-3"
                  >
                    <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">{outcome}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Right Column */}
            <div className="space-y-8">
              {/* Prerequisites */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h3 className="text-2xl font-bold text-foreground mb-4">Prerequisites</h3>
                <ul className="space-y-2">
                  {prerequisites.map((item, index) => (
                    <li key={index} className="flex items-start space-x-2 text-sm text-muted-foreground">
                      <ArrowRight className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Who Should Take This */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                <h3 className="text-2xl font-bold text-foreground mb-4">Who Should Take This</h3>
                <ul className="space-y-2">
                  {targetAudience.map((item, index) => (
                    <li key={index} className="flex items-start space-x-2 text-sm text-muted-foreground">
                      <Users className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Career Opportunities */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary/5 to-blue-500/5">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <div className="flex items-center justify-center space-x-2 mb-4">
              <Briefcase className="h-6 w-6 text-primary" />
              <h2 className="text-3xl font-bold text-foreground">Career Opportunities</h2>
            </div>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Graduates from this track will be prepared for roles in:
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
            {careers.map((career, index) => (
              <motion.div
                key={career}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-4 rounded-lg bg-card border border-border text-center hover:border-primary/50 transition-all"
              >
                <p className="font-medium text-foreground">{career}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 text-center"
          >
            <p className="text-sm text-muted-foreground">
              Our graduates work at: ISRO, Skyroot, Agnikul, Pixxel, Dhruva Space, and more
            </p>
          </motion.div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-primary/10 to-blue-500/10 rounded-2xl p-8 md:p-12 text-center border border-primary/20"
          >
            <Satellite className="h-16 w-16 text-primary mx-auto mb-6" />
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Ready to Launch Your Career?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join our waitlist now and be among the first to enroll when this track launches. 
              Early subscribers receive exclusive benefits and discounts!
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
