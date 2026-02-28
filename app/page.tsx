"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import AuthControls from "../components/AuthControls";

export default function PichaLinkLanding() {
  const router = useRouter();
  const [query, setQuery] = React.useState("");

  const handleSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const normalized = query.trim();
    if (!normalized) {
      router.push("/explore");
      return;
    }
    router.push(`/explore?q=${encodeURIComponent(normalized)}`);
  };

  return (
    <div className="min-h-screen bg-white text-[#1A1A1A]">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <h1 className="text-xl font-bold">PichaLink</h1>
          <AuthControls />
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-5xl text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-4">
            Life through the lens, <br /> booked in minutes.
          </h2>
          <p className="text-gray-600 mb-8 mx-auto max-w-3xl">
            Discover trusted local photographers, videographers, and editors. Clients search and message providers, while creators manage inquiries in their dashboard.
          </p>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="bg-white border rounded-2xl p-2 flex items-center gap-2 mb-10 shadow-sm max-w-4xl mx-auto">
            <input
              type="text"
              placeholder="Search creators by location or role"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="flex-1 px-4 py-3 text-sm outline-none"
            />
            <button type="submit" className="bg-[#FFD700] px-6 py-3 rounded-xl font-medium">
              Search
            </button>
          </form>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10 max-w-4xl mx-auto text-left">
            {[{
              value: "1.2k+",
              label: "Bookings completed",
            }, {
              value: "4.8 / 5",
              label: "Client rating",
            }, {
              value: "50+",
              label: "Areas served",
            }].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="rounded-2xl border p-5"
              >
                <p className="text-2xl font-semibold">{stat.value}</p>
                <p className="text-sm text-gray-500">{stat.label}</p>
              </motion.div>
            ))}
          </div>

          {/* CTA */}
          <div className="flex gap-4 justify-center flex-wrap">
            <button className="bg-[#FFD700] text-black font-medium px-6 py-3 rounded-2xl hover:opacity-90 transition">
              Start Booking
            </button>
            {/* allow creators of various types to join */}
            <div className="flex flex-col sm:flex-row gap-2">
              <Link href="/signup?type=photographer" className="border border-gray-300 px-6 py-3 rounded-2xl font-medium text-center">
                Join as a Photographer
              </Link>
              <Link href="/signup?type=videographer" className="border border-gray-300 px-6 py-3 rounded-2xl font-medium text-center">
                Join as a Videographer
              </Link>
              <Link href="/signup?type=editor" className="border border-gray-300 px-6 py-3 rounded-2xl font-medium text-center">
                Join as a Video Editor
              </Link>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Featured Photographers */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold">Featured Services</h3>
          <a href="#" className="text-sm font-medium text-[#FFD700]">View all profiles</a>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {[{
            name: "Alex Mwangi",
            location: "Westlands",
            role: "Photographer",
            rating: "4.8",
            price: "KES 3,000/hr",
            avatarUrl: "https://via.placeholder.com/150",
          }, {
            name: "Sarah Kimani",
            location: "Kileleshwa",
            role: "Videographer",
            rating: "4.7",
            price: "KES 2,500/hr",
            avatarUrl: "https://via.placeholder.com/150",
          }, {
            name: "John Kamau",
            location: "CBD",
            role: "Video Editor",
            rating: "4.9",
            price: "KES 4,000/hr",
            avatarUrl: "https://via.placeholder.com/150",
          }].map((p, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -4 }}
              className="rounded-2xl border p-4 hover:shadow-sm transition"
            >
              {p.avatarUrl && (
                <Image
                  className="w-full h-40 object-cover rounded-xl mb-4"
                  src={p.avatarUrl}
                  alt={p.name}
                  width={400}
                  height={240}
                />
              )}
              {!p.avatarUrl && <div className="h-40 bg-gray-200 rounded-xl mb-4" />}
              <div className="flex items-start justify-between">
                <div>
                  <h4 className="font-semibold">{p.name}</h4>
                  <p className="text-sm text-gray-500">{p.location}</p>
                </div>
                <span className="text-sm font-medium">{p.price}</span>
              </div>
              <p className="mt-1 text-sm">{p.role}</p>
              <p className="mt-2 text-sm">⭐ {p.rating}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
