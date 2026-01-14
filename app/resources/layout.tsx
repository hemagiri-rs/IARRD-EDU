import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Resources - IARRD EDU",
  description: "Access educational resources, research papers, video tutorials, and learning materials for space technology, rocketry, and defense systems.",
};

export default function ResourcesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
