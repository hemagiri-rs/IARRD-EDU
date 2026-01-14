"use client";

import { motion } from "framer-motion";
import { MessageSquare, Calendar, Image, Users } from "lucide-react";
import ComingSoon from "@/components/ComingSoon";
import NewsletterForm from "@/components/NewsletterForm";

export default function CommunityPage() {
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
              Join Our
              <span className="block mt-2 bg-gradient-to-r from-primary via-blue-400 to-cyan-400 bg-clip-text text-transparent">
                Community
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
              Connect with fellow students, share projects, and collaborate on 
              space and defense technology innovations
            </p>
          </motion.div>
        </div>
      </section>

      {/* Coming Soon Banner */}
      <section className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <ComingSoon
            variant="banner"
            title="Community Platform Launching Soon"
            description="We're building an amazing space for students to connect, share, and learn together!"
            timeline="Q2 2026"
          />
        </div>
      </section>

      {/* Community Features */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Forums */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative p-8 rounded-xl border border-border bg-card"
            >
              <ComingSoon variant="overlay" title="Forums Coming Soon" timeline="Q2 2026" />
              <MessageSquare className="h-12 w-12 text-primary mb-4" />
              <h3 className="text-2xl font-bold text-foreground mb-3">Discussion Forums</h3>
              <p className="text-muted-foreground mb-4">
                Engage in technical discussions, ask questions, and get help from instructors 
                and fellow students across all course tracks.
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Course-specific discussion boards</li>
                <li>• Q&A with instructors and experts</li>
                <li>• Study groups and peer learning</li>
                <li>• Career advice and mentorship</li>
              </ul>
            </motion.div>

            {/* Events Calendar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="relative p-8 rounded-xl border border-border bg-card"
            >
              <ComingSoon variant="overlay" title="Events Coming Soon" timeline="Q2 2026" />
              <Calendar className="h-12 w-12 text-primary mb-4" />
              <h3 className="text-2xl font-bold text-foreground mb-3">Events Calendar</h3>
              <p className="text-muted-foreground mb-4">
                Join webinars, workshops, and virtual meetups with industry experts, 
                alumni, and guest speakers from ISRO and defense organizations.
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Weekly technical webinars</li>
                <li>• Industry expert guest lectures</li>
                <li>• Student project showcases</li>
                <li>• Career fairs and networking events</li>
              </ul>
            </motion.div>

            {/* Project Gallery */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="relative p-8 rounded-xl border border-border bg-card"
            >
              <ComingSoon variant="overlay" title="Gallery Coming Soon" timeline="Q3 2026" />
              <Image className="h-12 w-12 text-primary mb-4" />
              <h3 className="text-2xl font-bold text-foreground mb-3">Student Project Gallery</h3>
              <p className="text-muted-foreground mb-4">
                Showcase your projects, get feedback, and discover incredible work from 
                fellow students building rockets, satellites, and defense systems.
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Share your project documentation</li>
                <li>• Upload photos and videos</li>
                <li>• Get feedback from peers and instructors</li>
                <li>• Collaborate on open projects</li>
              </ul>
            </motion.div>

            {/* Member Directory */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="relative p-8 rounded-xl border border-border bg-card"
            >
              <ComingSoon variant="overlay" title="Directory Coming Soon" timeline="Q3 2026" />
              <Users className="h-12 w-12 text-primary mb-4" />
              <h3 className="text-2xl font-bold text-foreground mb-3">Member Directory</h3>
              <p className="text-muted-foreground mb-4">
                Connect with students, alumni, and professionals in the IARRD EDU network. 
                Build relationships that advance your career.
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Find study partners and team members</li>
                <li>• Connect with alumni at top companies</li>
                <li>• Network with industry professionals</li>
                <li>• Find mentors in your field of interest</li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Community Stats (Placeholder) */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-card/30">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Growing Community
            </h2>
            <p className="text-lg text-muted-foreground">
              Be part of India's premier space and defense technology education community
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: "Students Waiting", value: "500+" },
              { label: "Industry Partners", value: "Coming Soon" },
              { label: "Projects Planned", value: "100+" },
              { label: "Events Planned", value: "50+" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent mb-2">
                  {stat.value}
                </div>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </motion.div>
            ))}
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
            <Users className="h-16 w-16 text-primary mx-auto mb-6" />
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Stay Connected
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Subscribe to get updates on community launches, events, and opportunities to 
              connect with fellow space and defense technology enthusiasts!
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
