"use client";

import { motion } from "framer-motion";
import { Clock, Rocket } from "lucide-react";
import { ReactNode } from "react";

interface ComingSoonProps {
  title?: string;
  description?: string;
  timeline?: string;
  icon?: ReactNode;
  variant?: "overlay" | "card" | "banner";
}

export default function ComingSoon({
  title = "Coming Soon",
  description = "We're working hard to bring you this content. Stay tuned!",
  timeline,
  icon,
  variant = "overlay",
}: ComingSoonProps) {
  if (variant === "banner") {
    return (
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-primary/20 to-blue-500/20 border border-primary/30 rounded-lg p-6 mb-8"
      >
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center space-x-3">
            <Clock className="h-6 w-6 text-primary" />
            <div>
              <h3 className="text-lg font-semibold text-foreground">{title}</h3>
              <p className="text-sm text-muted-foreground">{description}</p>
            </div>
          </div>
          {timeline && (
            <div className="text-sm font-medium text-primary">
              Expected: {timeline}
            </div>
          )}
        </div>
      </motion.div>
    );
  }

  if (variant === "card") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-card border border-border rounded-lg p-8 text-center"
      >
        <motion.div
          animate={{
            rotate: [0, 10, -10, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            repeatDelay: 1,
          }}
          className="inline-block mb-4"
        >
          {icon || <Rocket className="h-16 w-16 text-primary mx-auto" />}
        </motion.div>
        <h3 className="text-2xl font-bold text-foreground mb-2">{title}</h3>
        <p className="text-muted-foreground mb-4">{description}</p>
        {timeline && (
          <div className="inline-flex items-center space-x-2 px-4 py-2 bg-primary/10 rounded-full text-sm font-medium text-primary">
            <Clock className="h-4 w-4" />
            <span>Launch: {timeline}</span>
          </div>
        )}
      </motion.div>
    );
  }

  // Default: overlay variant
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="absolute inset-0 bg-background/80 backdrop-blur-sm flex items-center justify-center z-10 rounded-lg"
    >
      <div className="text-center p-8">
        <motion.div
          animate={{
            rotate: [0, 360],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "linear",
          }}
          className="mb-4"
        >
          {icon || <Rocket className="h-12 w-12 text-primary mx-auto" />}
        </motion.div>
        <h3 className="text-xl font-semibold text-foreground mb-2">{title}</h3>
        <p className="text-sm text-muted-foreground">{description}</p>
        {timeline && (
          <p className="text-xs text-primary mt-2 font-medium">Expected: {timeline}</p>
        )}
      </div>
    </motion.div>
  );
}
