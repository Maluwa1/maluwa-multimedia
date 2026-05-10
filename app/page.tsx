"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Music,
  Camera,
  Ticket,
  Play,
  Download,
  ArrowRight,
  Sparkles,
} from "lucide-react";

const services = [
  {
    icon: Music,
    title: "Stream & Download",
    description: "Access exclusive tracks and videos from top artists",
    href: "/music",
    color: "from-maluwa-purple to-maluwa-purple-light",
  },
  {
    icon: Camera,
    title: "Book Sessions",
    description: "Photoshoots, video shoots, and wedding coverage",
    href: "/book",
    color: "from-maluwa-blue to-maluwa-blue-light",
  },
  {
    icon: Ticket,
    title: "Event Tickets",
    description: "Grab tickets to the hottest shows and experiences",
    href: "/events",
    color: "from-maluwa-purple to-maluwa-blue",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-72 h-72 bg-maluwa-purple/20 rounded-full blur-3xl animate-float" />
          <div
            className="absolute bottom-20 right-10 w-96 h-96 bg-maluwa-blue/20 rounded-full blur-3xl animate-float"
            style={{ animationDelay: "2s" }}
          />
          <div
            className="absolute top-1/2 left-1/3 w-64 h-64 bg-maluwa-purple/10 rounded-full blur-3xl animate-float"
            style={{ animationDelay: "4s" }}
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-gray-300 mb-6">
                <Sparkles className="w-4 h-4 text-maluwa-purple" />
                <span>South Africa&apos;s Creative Hub</span>
              </div>

              <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight mb-6">
                Create.{" "}
                <span className="bg-gradient-to-r from-maluwa-purple via-maluwa-purple-light to-maluwa-blue bg-clip-text text-transparent">
                  Stream.
                </span>{" "}
                Celebrate.
              </h1>

              <p className="text-lg text-gray-400 max-w-lg mb-10">
                Stream exclusive music & videos, book professional photoshoots
                and video shoots, and grab tickets to unforgettable events — all
                in one place.
              </p>

              <div className="flex flex-wrap gap-4">
                <Link
                  href="/music"
                  className="flex items-center space-x-2 px-7 py-4 bg-gradient-to-r from-maluwa-purple to-maluwa-blue rounded-full font-medium hover:opacity-90 transition-all shadow-lg shadow-maluwa-purple/25"
                >
                  <Play className="w-5 h-5" fill="white" />
                  <span>Start Streaming</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/book"
                  className="flex items-center space-x-2 px-7 py-4 rounded-full border border-white/10 text-gray-300 hover:text-white hover:border-white/20 transition-all"
                >
                  <Camera className="w-5 h-5" />
                  <span>Book a Session</span>
                </Link>
              </div>

              <div className="flex gap-10 mt-12 pt-10 border-t border-white/5">
                {[
                  { value: "50K+", label: "Streams" },
                  { value: "500+", label: "Sessions Booked" },
                  { value: "100+", label: "Events" },
                ].map((stat) => (
                  <div key={stat.label}>
                    <div className="font-display font-bold text-2xl bg-gradient-to-r from-maluwa-purple to-maluwa-blue bg-clip-text text-transparent">
                      {stat.value}
                    </div>
                    <div className="text-sm text-gray-500">{stat.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="hidden lg:block"
            >
              <div className="relative p-6 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl">
                <div className="relative aspect-square rounded-xl bg-gradient-to-br from-maluwa-purple via-maluwa-purple-light to-maluwa-blue overflow-hidden mb-6">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-20 h-20 rounded-full bg-white/20 backdrop-blur flex items-center justify-center">
                      <Play className="w-8 h-8 text-white" fill="white" />
                    </div>
                  </div>
                </div>
                <div>
                  <h3 className="font-display font-bold text-xl">Summer Vibes 2026</h3>
                  <p className="text-gray-400">Maluwa Collective</p>
                  <div className="flex items-center justify-between mt-3 text-sm text-gray-500">
                    <span>3:45</span>
                    <span>12.4K plays</span>
                  </div>
                </div>
                <div className="flex gap-3 mt-4">
                  <button className="flex-1 flex items-center justify-center space-x-2 py-2.5 bg-gradient-to-r from-maluwa-purple to-maluwa-blue rounded-lg text-sm font-medium">
                    <Play className="w-4 h-4" fill="white" />
                    <span>Stream</span>
                  </button>
                  <button className="flex items-center justify-center space-x-2 px-4 py-2.5 border border-white/10 rounded-lg text-sm text-gray-300 hover:text-white hover:border-white/20">
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-maluwa-darker">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-4xl sm:text-5xl font-bold mb-4">
              Everything You Need
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              From streaming the latest hits to capturing your special moments —
              Maluwa Multimedia has you covered.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Link
                  href={service.href}
                  className="block p-8 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-white/10 hover:bg-white/[0.04] transition-all group"
                >
                  <div
                    className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}
                  >
                    <service.icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-display font-bold text-xl mb-2">
                    {service.title}
                  </h3>
                  <p className="text-gray-400 text-sm">{service.description}</p>
                  <div className="flex items-center space-x-1 mt-4 text-maluwa-purple text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                    <span>Explore</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}