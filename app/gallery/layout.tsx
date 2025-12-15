import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Gallery",
  description:
    "View our portfolio of completed projects, construction videos, and architectural designs.",
};

export default function GalleryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
