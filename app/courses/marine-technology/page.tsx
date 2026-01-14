"use client";

import { motion } from "framer-motion";
import { Ship, Clock, Users, Award } from "lucide-react";
import NewsletterForm from "@/components/NewsletterForm";
import Link from "next/link";

export default function MarineTechnologyPage() {
  return (
    <div className="relative min-h-screen">
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-teal-500/5 to-cyan-500/5">
        <div className="max-w-7xl mx-auto">
          <Link href="/courses" className="inline-flex items-center text-sm text-muted-foreground hover:text-primary mb-6 transition-colors">
            ← Back to All Courses
          </Link>

          <div className="flex flex-col md:flex-row items-start gap-8">
            <div className="flex-1">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="inline-flex p-4 rounded-xl bg-gradient-to-br from-teal-500/10 to-cyan-500/10 mb-6"
              >
                <Ship className="h-12 w-12 text-teal-500" />
              </motion.div>

              <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
                Marine Technology Track
              </h1>

              <p className="text-lg text-muted-foreground mb-6">
                Master naval systems, underwater robotics, and marine exploration. Discover the intersection 
                of defense and ocean technology.
              </p>

              <div className="flex flex-wrap gap-4 mb-6">
                <div className="flex items-center space-x-2 text-sm">
                  <Clock className="h-5 w-5 text-teal-500" />
                  <span className="text-muted-foreground">10 months</span>
                </div>
                <div className="flex items-center space-x-2 text-sm">
                  <Users className="h-5 w-5 text-teal-500" />
                  <span className="text-muted-foreground">All levels</span>
                </div>
                <div className="flex items-center space-x-2 text-sm">
                  <Award className="h-5 w-5 text-teal-500" />
                  <span className="text-muted-foreground">Industry certified</span>
                </div>
              </div>

              <div className="inline-flex px-4 py-2 rounded-full bg-teal-500/20 text-teal-600 text-sm font-medium">
                Expected Launch: Q3 2026
              </div>
            </div>

            <motion.div className="w-full md:w-96 bg-card border border-border rounded-xl p-6">
              <h3 className="text-xl font-semibold text-foreground mb-4">Join the Waitlist</h3>
              <NewsletterForm />
              <p className="text-xs text-muted-foreground mt-4 text-center">120+ students already registered</p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-foreground mb-8">Track Overview</h2>
          <div className="prose prose-lg max-w-none text-muted-foreground">
            <p>The Marine Technology Track explores the fascinating world of naval systems, underwater robotics, and oceanographic technology. Learn from experts in marine engineering and naval defense.</p>
            <p>This 10-month program covers submarine systems, autonomous underwater vehicles (AUVs), sonar technology, and marine exploration. Perfect for those passionate about ocean technology and naval innovation.</p>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div className="bg-gradient-to-br from-teal-500/10 to-cyan-500/10 rounded-2xl p-8 md:p-12 text-center border border-teal-500/20">
            <Ship className="h-16 w-16 text-teal-500 mx-auto mb-6" />
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Ready to Explore Ocean Technology?</h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">Join our waitlist now and dive into marine technology!</p>
            <div className="flex justify-center">
              <NewsletterForm />
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
