"use client";

import { motion } from "framer-motion";
import { Rocket, CheckCircle, Clock, Users, Award, ArrowRight, Target, Briefcase } from "lucide-react";
import NewsletterForm from "@/components/NewsletterForm";
import Link from "next/link";

const modules = [
  {
    level: "Beginner",
    duration: "3 months",
    topics: [
      "Rocket Science Fundamentals",
      "Newton's Laws & Rocket Equation",
      "Propulsion System Basics",
      "Rocket Design Principles",
      "Launch Safety & Regulations",
    ],
  },
  {
    level: "Intermediate",
    duration: "5 months",
    topics: [
      "Solid & Liquid Propulsion Systems",
      "Nozzle Design & Optimization",
      "Launch Vehicle Structures",
      "Flight Dynamics & Control",
      "Build Your First Model Rocket",
    ],
  },
  {
    level: "Advanced",
    duration: "4 months",
    topics: [
      "Advanced Propulsion Technologies",
      "Multi-Stage Rocket Design",
      "Launch Operations & Mission Planning",
      "Reusable Launch Systems",
      "Capstone Project: High-Power Rocket",
    ],
  },
];

const outcomes = [
  "Design and analyze rocket propulsion systems",
  "Understand launch vehicle dynamics and control",
  "Build and test model rockets safely",
  "Calculate trajectories and performance metrics",
  "Optimize rocket designs for specific missions",
  "Understand reusable rocket technologies",
];

const prerequisites = [
  "Basic physics and mathematics knowledge",
  "Interest in rocket science and engineering",
  "Safety-first mindset for practical work",
  "No prior rocketry experience required",
];

const careers = [
  "Propulsion Systems Engineer",
  "Launch Vehicle Engineer",
  "Flight Dynamics Specialist",
  "Rocket Design Engineer",
  "Mission Operations Engineer",
  "Test & Evaluation Engineer",
];

const targetAudience = [
  "Aerospace engineering students",
  "Rocketry enthusiasts and hobbyists",
  "Engineers transitioning to space industry",
  "Research scientists in propulsion",
  "Defense technology professionals",
];

export default function RocketryPage() {
  return (
    <div className="relative min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-500/5 to-purple-500/5">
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
                  className="inline-flex p-4 rounded-xl bg-gradient-to-br from-blue-500/10 to-purple-500/10 mb-6"
                >
                  <Rocket className="h-12 w-12 text-blue-500" />
                </motion.div>

                <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
                  Rocketry & Propulsion Track
                </h1>

                <p className="text-lg text-muted-foreground mb-6">
                  Dive deep into rocket science, propulsion systems, and launch vehicle technology. 
                  Build real rockets and understand the physics that powers space exploration.
                </p>

                <div className="flex flex-wrap gap-4 mb-6">
                  <div className="flex items-center space-x-2 text-sm">
                    <Clock className="h-5 w-5 text-blue-500" />
                    <span className="text-muted-foreground">12 months</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm">
                    <Users className="h-5 w-5 text-blue-500" />
                    <span className="text-muted-foreground">All levels</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm">
                    <Award className="h-5 w-5 text-blue-500" />
                    <span className="text-muted-foreground">Industry certified</span>
                  </div>
                </div>

                <div className="inline-flex px-4 py-2 rounded-full bg-blue-500/20 text-blue-600 text-sm font-medium">
                  Expected Launch: Q2 2026
                </div>
              </div>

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
                  180+ students already registered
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
                The Rocketry & Propulsion Track is an intensive 12-month program that takes you from rocket fundamentals 
                to advanced launch vehicle design. Learn from experts who have worked on actual rocket launches and propulsion systems.
              </p>
              <p>
                You'll get hands-on experience building model rockets, testing propulsion systems, and understanding the 
                complex engineering behind launch vehicles. This track prepares you for careers at ISRO, private space 
                companies, and defense organizations.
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
              Progressive learning from basic principles to advanced rocket systems
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {modules.map((module, index) => (
                <motion.div
                  key={module.level}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="relative bg-card border border-border rounded-xl p-6"
                >
                  <div className="absolute inset-0 bg-background/60 backdrop-blur-[2px] rounded-xl flex items-center justify-center z-10">
                    <div className="inline-block px-4 py-2 rounded-full bg-blue-500/20 text-blue-600 text-sm font-medium">
                      Coming Q2 2026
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
                          <CheckCircle className="h-4 w-4 text-blue-500 mt-0.5 flex-shrink-0" />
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

      {/* Learning Outcomes & Prerequisites */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center space-x-2 mb-4">
                <Target className="h-6 w-6 text-blue-500" />
                <h2 className="text-3xl font-bold text-foreground">Learning Outcomes</h2>
              </div>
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
                    <CheckCircle className="h-5 w-5 text-blue-500 mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">{outcome}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            <div className="space-y-8">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h3 className="text-2xl font-bold text-foreground mb-4">Prerequisites</h3>
                <ul className="space-y-2">
                  {prerequisites.map((item, index) => (
                    <li key={index} className="flex items-start space-x-2 text-sm text-muted-foreground">
                      <ArrowRight className="h-4 w-4 text-blue-500 mt-0.5 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>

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
                      <Users className="h-4 w-4 text-blue-500 mt-0.5 flex-shrink-0" />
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
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-500/5 to-purple-500/5">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <div className="flex items-center justify-center space-x-2 mb-4">
              <Briefcase className="h-6 w-6 text-blue-500" />
              <h2 className="text-3xl font-bold text-foreground">Career Opportunities</h2>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
            {careers.map((career, index) => (
              <motion.div
                key={career}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-4 rounded-lg bg-card border border-border text-center"
              >
                <p className="font-medium text-foreground">{career}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-2xl p-8 md:p-12 text-center border border-blue-500/20"
          >
            <Rocket className="h-16 w-16 text-blue-500 mx-auto mb-6" />
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Ready to Build Your First Rocket?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join our waitlist now and be among the first to enroll. Launch your career in rocketry!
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
