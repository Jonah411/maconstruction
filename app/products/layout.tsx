import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Products",
  description:
    "Explore our premium range of construction materials including Cement, Steel, Bricks, and more.",
};

export default function ProductsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
