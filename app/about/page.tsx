"use client";

import { motion } from "framer-motion";
import { Rocket, Target, Users, TrendingUp, CheckCircle, Calendar } from "lucide-react";
import Link from "next/link";

const milestones = [
  { quarter: "Q1 2026", event: "Platform Development & Instructor Recruitment", status: "completed" },
  { quarter: "Q2 2026", event: "Space Technology & Rocketry Tracks Launch", status: "upcoming" },
  { quarter: "Q3 2026", event: "Defense & AI, Marine Technology Tracks Launch", status: "upcoming" },
  { quarter: "Q4 2026", event: "Astronomy Track Launch & First Cohort Graduation", status: "upcoming" },
  { quarter: "Q1 2027", event: "Advanced Certifications & Industry Partnerships", status: "future" },
];

const faqData = [
  {
    question: "When will the courses be available?",
    answer: "Our first courses (Space Technology and Rocketry) will launch in Q2 2026. Join the waitlist to be notified when enrollment opens.",
  },
  {
    question: "Do I need prior experience?",
    answer: "No! All our tracks start with beginner modules. You just need curiosity and willingness to learn.",
  },
  {
    question: "Are the certifications recognized?",
    answer: "Yes, our certifications are being developed in partnership with ISRO, DRDO, and leading aerospace companies.",
  },
  {
    question: "What is the cost of courses?",
    answer: "Pricing will be announced closer to launch. Early waitlist subscribers will receive exclusive discounts.",
  },
  {
    question: "Can I take multiple tracks?",
    answer: "Absolutely! Students can enroll in multiple tracks. We offer bundle discounts for those interested in comprehensive learning.",
  },
  {
    question: "How is IARRD EDU different from other programs?",
    answer: "We focus on practical, hands-on learning with instructors from ISRO, defense organizations, and leading space companies. Our curriculum is designed for the Indian space and defense industry.",
  },
];

export default function AboutPage() {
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
              About
              <span className="block mt-2 bg-gradient-to-r from-primary via-blue-400 to-cyan-400 bg-clip-text text-transparent">
                IARRD EDU
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
              Empowering the next generation of space and defense technology innovators through 
              world-class education and hands-on experience.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  IARRD EDU was born from a vision to democratize space and defense education in India. 
                  As the education division of the Indian Astronomy Rocket Research and Development (IARRD) 
                  organization, we recognized a critical gap in specialized technical education for these 
                  rapidly growing sectors.
                </p>
                <p>
                  With India's space economy projected to reach $13 billion by 2025 and the defense sector 
                  undergoing massive technological transformation, there's an urgent need for skilled professionals 
                  who understand both the theoretical foundations and practical applications of these technologies.
                </p>
                <p>
                  We're building India's premier educational platform that bridges this gap, bringing together 
                  experts from ISRO, DRDO, private space companies, and defense organizations to create 
                  comprehensive, hands-on learning experiences.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary/20 to-blue-500/20 border border-primary/30 p-8 flex items-center justify-center">
                <Rocket className="h-48 w-48 text-primary/30" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-card/30">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-card border border-border rounded-xl p-8"
            >
              <Target className="h-12 w-12 text-primary mb-4" />
              <h3 className="text-2xl font-bold text-foreground mb-4">Our Mission</h3>
              <p className="text-muted-foreground">
                To provide accessible, high-quality education in space technology, rocketry, defense systems, 
                marine technology, and astronomy. We aim to create a skilled workforce that will drive India's 
                technological advancement in these critical sectors.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-card border border-border rounded-xl p-8"
            >
              <TrendingUp className="h-12 w-12 text-primary mb-4" />
              <h3 className="text-2xl font-bold text-foreground mb-4">Our Vision</h3>
              <p className="text-muted-foreground">
                To become India's leading educational institution for space and defense technology, 
                producing graduates who will work on India's most ambitious space missions, defense projects, 
                and technological innovations. We envision a future where IARRD EDU alumni are at the forefront 
                of India's emergence as a global space and defense technology leader.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Connection to Main IARRD */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-primary/10 to-blue-500/10 rounded-2xl p-8 md:p-12 border border-primary/20"
          >
            <div className="flex items-center space-x-4 mb-6">
              <Users className="h-10 w-10 text-primary" />
              <h2 className="text-3xl font-bold text-foreground">Part of the IARRD Family</h2>
            </div>
            <p className="text-lg text-muted-foreground mb-6">
              IARRD EDU is the educational arm of the Indian Astronomy Rocket Research and Development organization. 
              We leverage IARRD's extensive network of industry professionals, researchers, and practitioners to 
              deliver authentic, cutting-edge education.
            </p>
            <p className="text-muted-foreground mb-6">
              Students benefit from direct access to IARRD's projects, research initiatives, and industry connections, 
              providing real-world context and opportunities that set our programs apart.
            </p>
            <a
              href="https://iarrd.org"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-6 py-3 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-all"
            >
              Visit IARRD Main Site →
            </a>
          </motion.div>
        </div>
      </section>

      {/* Roadmap */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-card/30">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <div className="flex items-center justify-center space-x-2 mb-4">
              <Calendar className="h-6 w-6 text-primary" />
              <h2 className="text-3xl font-bold text-foreground">Our Roadmap</h2>
            </div>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Track our journey as we launch India's premier space and defense education platform
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto space-y-6">
            {milestones.map((milestone, index) => (
              <motion.div
                key={milestone.quarter}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`flex items-start space-x-4 p-6 rounded-xl border ${
                  milestone.status === 'completed'
                    ? 'bg-green-500/10 border-green-500/30'
                    : milestone.status === 'upcoming'
                    ? 'bg-primary/10 border-primary/30'
                    : 'bg-card border-border'
                }`}
              >
                <div className="flex-shrink-0 mt-1">
                  {milestone.status === 'completed' ? (
                    <CheckCircle className="h-6 w-6 text-green-500" />
                  ) : (
                    <div className="h-6 w-6 rounded-full border-2 border-primary" />
                  )}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-primary">{milestone.quarter}</span>
                    <span className="text-xs px-2 py-1 rounded-full bg-background/50 text-muted-foreground">
                      {milestone.status}
                    </span>
                  </div>
                  <p className="text-foreground font-medium">{milestone.event}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-muted-foreground">
              Everything you need to know about IARRD EDU
            </p>
          </motion.div>

          <div className="space-y-4">
            {faqData.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card border border-border rounded-xl p-6"
              >
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {faq.question}
                </h3>
                <p className="text-muted-foreground">
                  {faq.answer}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Ready to Begin Your Journey?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Explore our courses and join thousands of students preparing for careers in 
              space and defense technology.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/courses"
                className="px-8 py-4 rounded-full bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-all"
              >
                Explore Courses
              </Link>
              <Link
                href="/contact"
                className="px-8 py-4 rounded-full border-2 border-primary text-primary font-semibold hover:bg-primary/10 transition-all"
              >
                Contact Us
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
