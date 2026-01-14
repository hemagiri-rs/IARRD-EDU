import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Community - IARRD EDU",
  description: "Join the IARRD EDU community. Connect with students, share projects, attend events, and collaborate on space and defense technology innovations.",
};

export default function CommunityLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
