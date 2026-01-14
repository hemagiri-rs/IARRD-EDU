import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Courses - IARRD EDU",
  description: "Explore comprehensive learning tracks in Space Technology, Rocketry, Defense & AI, Marine Technology, and Astronomy. Industry-certified programs launching Q2 2026.",
};

export default function CoursesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
