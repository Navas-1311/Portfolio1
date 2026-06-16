import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "NAVAS AI",
  description:
    "AI Engineer, Computer Vision Developer and Full Stack Engineer.",

  keywords: [
    "AI Engineer",
    "Computer Vision",
    "YOLOv8",
    "React",
    "Node.js",
    "Machine Learning",
  ],

  authors: [
    {
      name: "Mohammed Navas",
    },
  ],

  openGraph: {
    title: "NAVAS AI",
    description:
      "Building intelligent systems that see, understand and react.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}