import "./globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Navbar from "./components/Navbar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Connected | IB Tutors & Counselors",
  description:
    "Platform for IB students to find verified tutors, IB graduates and university counselors, book sessions and study together.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${inter.className} bg-white text-slate-900 bg-gradient-to-t from-[#0281C5]/40 via-white to-white bg-fixed`}
      >
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  );
}
