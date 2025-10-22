"use client";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50 border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-6 py-3 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-indigo-600 flex items-center gap-2">
          🎬 <span className="hidden sm:inline">CineStar</span>
        </h1>
        <div className="flex gap-6 text-sm font-medium">
          <Link href="/" className="text-gray-600 hover:text-indigo-600 transition">
            Beranda
          </Link>
          <Link href="/top-rated" className="text-gray-600 hover:text-indigo-600 transition">
            Top Rated
          </Link>
          <Link href="/add" className="text-gray-600 hover:text-indigo-600 transition">
            Tambah Film
          </Link>
        </div>
      </div>
    </nav>
  );
}
