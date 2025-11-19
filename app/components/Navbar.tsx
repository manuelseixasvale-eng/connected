"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="w-full bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <div className="bg-blue-600 text-white p-2 rounded-lg">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.8}
              stroke="currentColor"
              className="w-6 h-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 14.25L3.75 9.75 12 5.25l8.25 4.5-8.25 4.5z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6.75 10.5v3.75c0 .621.504 1.125 1.125 1.125h8.25c.621 0 1.125-.504 1.125-1.125V10.5"
              />
            </svg>
          </div>
          <Link
            href="/"
            className="text-xl font-semibold text-gray-800 hover:text-gray-900"
          >
            Connected
          </Link>
        </div>

        {/* Center links */}
        <div className="hidden md:flex items-center space-x-8 text-gray-600 font-medium">
          <Link href="/" className="hover:text-gray-900 transition">
            Home
          </Link>
          <Link href="/find-tutors" className="hover:text-gray-900 transition">
            Find Tutors
          </Link>
          <Link
            href="/find-counselors"
            className="hover:text-gray-900 transition"
          >
            Find Counselors
          </Link>
          <Link href="/study-buddies" className="hover:text-gray-900 transition">
            Study Buddies
          </Link>
        </div>

        {/* Auth buttons */}
        <div className="flex items-center space-x-4">
          <Link
            href="/login"
            className="text-gray-700 hover:text-gray-900 font-medium transition"
          >
            Log In
          </Link>

          <Link
            href="/signup"
            className="bg-blue-600 text-white px-5 py-2 rounded-md font-medium hover:bg-blue-700 transition"
          >
            Sign Up
          </Link>
        </div>
      </div>
    </nav>
  );
}
