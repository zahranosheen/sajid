"use client";

import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-blue-800 text-white px-6 py-4 shadow">
      <nav className="max-w-7xl mx-auto flex justify-between items-center">
        <h1 className="text-2xl font-bold">Global University</h1>
        <ul className="flex gap-6">
          <li>
            <Link href="/" className="hover:text-yellow-300">
              Home
            </Link>
          </li>
          <li>
            <Link href="/about" className="hover:text-yellow-300">
              About
            </Link>
          </li>
          <li>
            <Link href="/contact" className="hover:text-yellow-300">
              Contact
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
