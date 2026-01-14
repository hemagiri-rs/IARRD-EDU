import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us - IARRD EDU",
  description: "Learn about IARRD EDU's mission to empower the next generation of space and defense technology innovators. Part of the Indian Astronomy Rocket Research and Development organization.",
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
