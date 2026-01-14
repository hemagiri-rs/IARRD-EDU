"use client";

import { motion } from "framer-motion";
import { BookOpen, Video, FileText, Download, Search, BookMarked } from "lucide-react";
import ComingSoon from "@/components/ComingSoon";

const resourceCategories = [
  {
    title: "Blog Articles",
    description: "In-depth articles on space technology, rocketry, and defense systems",
    icon: BookOpen,
    count: "Coming Soon",
    color: "from-primary to-blue-400",
  },
  {
    title: "Video Tutorials",
    description: "Watch expert demonstrations and lectures on advanced topics",
    icon: Video,
    count: "Coming Soon",
    color: "from-blue-400 to-purple-400",
  },
  {
    title: "Research Papers",
    description: "Access cutting-edge research and technical documentation",
    icon: FileText,
    count: "Coming Soon",
    color: "from-purple-400 to-pink-400",
  },
  {
    title: "Downloads",
    description: "Software tools, templates, and learning materials",
    icon: Download,
    count: "Coming Soon",
    color: "from-pink-400 to-primary",
  },
];

const glossaryTerms = [
  {
    term: "Apogee",
    definition: "The point in an orbit that is farthest from Earth",
    category: "Orbital Mechanics",
  },
  {
    term: "Delta-V",
    definition: "Change in velocity required for a spacecraft maneuver",
    category: "Rocketry",
  },
  {
    term: "Payload",
    definition: "The cargo carried by a spacecraft or launch vehicle",
    category: "Space Systems",
  },
  {
    term: "Thrust-to-Weight Ratio",
    definition: "Ratio of thrust produced by an engine to the weight of the vehicle",
    category: "Propulsion",
  },
  {
    term: "Geostationary Orbit",
    definition: "Orbit where satellite remains fixed over one point on Earth",
    category: "Orbital Mechanics",
  },
  {
    term: "Specific Impulse",
    definition: "Measure of rocket engine efficiency",
    category: "Propulsion",
  },
];

const recommendedReading = [
  {
    title: "Fundamentals of Astrodynamics",
    author: "Roger R. Bate, Donald D. Mueller, Jerry E. White",
    category: "Orbital Mechanics",
  },
  {
    title: "Rocket Propulsion Elements",
    author: "George P. Sutton, Oscar Biblarz",
    category: "Propulsion",
  },
  {
    title: "Space Mission Analysis and Design",
    author: "James R. Wertz, Wiley J. Larson",
    category: "Mission Design",
  },
  {
    title: "Introduction to Space Dynamics",
    author: "William Tyrrell Thomson",
    category: "Dynamics",
  },
];

export default function ResourcesPage() {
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
              Learning
              <span className="block mt-2 bg-gradient-to-r from-primary via-blue-400 to-cyan-400 bg-clip-text text-transparent">
                Resources
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
              Access our comprehensive library of educational content, research papers, 
              and learning materials (launching soon!)
            </p>
          </motion.div>
        </div>
      </section>

      {/* Coming Soon Banner */}
      <section className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <ComingSoon
            variant="banner"
            title="Resource Library Under Development"
            description="We're curating a comprehensive collection of resources for you. Check back soon!"
            timeline="Q2-Q3 2026"
          />
        </div>
      </section>

      {/* Resource Categories */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {resourceCategories.map((category, index) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative group"
              >
                <div className="h-full p-6 rounded-xl border border-border bg-card backdrop-blur-sm overflow-hidden">
                  {/* Coming Soon Overlay */}
                  <div className="absolute inset-0 bg-background/70 backdrop-blur-[2px] flex items-center justify-center z-10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="text-center">
                      <p className="text-sm font-medium text-primary">Coming Q2 2026</p>
                    </div>
                  </div>

                  <div className={`inline-flex p-3 rounded-lg bg-gradient-to-r ${category.color} bg-opacity-10 mb-4`}>
                    <category.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    {category.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    {category.description}
                  </p>
                  <p className="text-xs font-medium text-primary">
                    {category.count}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Search Bar (Disabled) */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 bg-card/30">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-6 w-6 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search resources, articles, videos..."
                disabled
                className="w-full pl-14 pr-4 py-4 rounded-xl bg-background/50 border border-border focus:outline-none focus:ring-2 focus:ring-primary disabled:opacity-50 disabled:cursor-not-allowed text-lg"
              />
            </div>
            <p className="text-sm text-muted-foreground mt-3 text-center">
              Resource search will be available when the library launches
            </p>
          </motion.div>
        </div>
      </section>

      {/* Glossary Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <div className="flex items-center justify-center space-x-2 mb-4">
              <BookMarked className="h-6 w-6 text-primary" />
              <h2 className="text-3xl font-bold text-foreground">Space Tech Glossary</h2>
            </div>
            <p className="text-lg text-muted-foreground">
              Essential terms and definitions for space and defense technology
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {glossaryTerms.map((item, index) => (
              <motion.div
                key={item.term}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-6 rounded-xl border border-border bg-card hover:border-primary/50 transition-all"
              >
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-lg font-semibold text-foreground">{item.term}</h3>
                  <span className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary">
                    {item.category}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">{item.definition}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-8"
          >
            <p className="text-sm text-muted-foreground">
              More terms will be added as we expand our glossary
            </p>
          </motion.div>
        </div>
      </section>

      {/* Recommended Reading */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-card/30">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Recommended Reading
            </h2>
            <p className="text-lg text-muted-foreground">
              Essential books for aspiring space and defense technology professionals
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {recommendedReading.map((book, index) => (
              <motion.div
                key={book.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-start space-x-4 p-6 rounded-xl border border-border bg-card"
              >
                <BookOpen className="h-10 w-10 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-1">
                    {book.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-2">
                    by {book.author}
                  </p>
                  <span className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary">
                    {book.category}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
