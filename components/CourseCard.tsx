"use client";

import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";
import Link from "next/link";

interface CourseCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  href: string;
  timeline?: string;
  gradient: string;
  isComingSoon?: boolean;
}

export default function CourseCard({
  title,
  description,
  icon: Icon,
  href,
  timeline,
  gradient,
  isComingSoon = true,
}: CourseCardProps) {
  return (
    <Link href={href}>
      <motion.div
        whileHover={{ scale: 1.02, y: -5 }}
        whileTap={{ scale: 0.98 }}
        className={`relative group h-full p-6 rounded-xl border border-border bg-card backdrop-blur-sm overflow-hidden transition-all ${
          isComingSoon ? "cursor-default" : "cursor-pointer"
        }`}
      >
        {/* Gradient Background */}
        <div
          className={`absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity ${gradient}`}
        />

        {/* Coming Soon Badge */}
        {isComingSoon && (
          <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-primary/20 text-primary text-xs font-medium">
            Coming Soon
          </div>
        )}

        {/* Icon */}
        <motion.div
          whileHover={{ rotate: 10 }}
          transition={{ duration: 0.3 }}
          className="inline-flex p-3 rounded-lg bg-primary/10 mb-4"
        >
          <Icon className="h-8 w-8 text-primary" />
        </motion.div>

        {/* Content */}
        <h3 className="text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
          {title}
        </h3>
        <p className="text-sm text-muted-foreground mb-4 line-clamp-3">{description}</p>

        {/* Timeline */}
        {timeline && (
          <div className="flex items-center text-xs text-primary font-medium">
            <span>Expected: {timeline}</span>
          </div>
        )}

        {/* Hover Indicator */}
        <div className="absolute bottom-0 left-0 w-0 h-1 bg-gradient-to-r from-primary to-blue-400 group-hover:w-full transition-all duration-300" />
      </motion.div>
    </Link>
  );
}
