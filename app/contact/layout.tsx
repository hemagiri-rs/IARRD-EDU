import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us - IARRD EDU",
  description: "Get in touch with IARRD EDU for inquiries about courses, partnerships, or becoming an instructor. We'd love to hear from you!",
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
