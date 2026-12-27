
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shivam Sharma | Software Engineer",
  description:
    "Portfolio of Shivam Sharma, Software Engineer specializing in full-stack development, enterprise applications, and software engineering.",
  keywords: [
    "Shivam Sharma",
    "Software Engineer",
    "Full Stack Developer",
    "React",
    "TypeScript",
    "Python",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
