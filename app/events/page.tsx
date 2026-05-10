"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  Ticket,
  Sparkles,
  Search,
  Calendar,
  Clock,
  MapPin,
  Users,
  Star,
  ArrowRight,
  Music,
  Camera,
  Heart,
  GlassWater,
} from "lucide-react";

const events = [
  {
    id: "evt-001",
    title: "Maluwa Summer Music Festival 2026",
    description: "The biggest summer music festival featuring top African artists, live performances, and DJ sets.",
    date: "2026-12-15",
    time: "12:00 - 23:00",
    venue: "Sun Arena",
    location: "Pretoria, South Africa",
    category: "festival",
    price: 250,
    spotsLeft: 54,
    isFeatured: true,
  },
  {
    id: "evt-002",
    title: "Amapiano Nights with DJ Maluwa",
    description: "An exclusive Amapiano experience with DJ Maluwa and special guest DJs.",
    date: "2026-07-20",
    time: "20:00 - 02:00",
    venue: "The Warehouse",
    location: "Johannesburg, South Africa",
    category: "concert",
    price: 150,
    spotsLeft: 211,
    isFeatured: false,
  },
  {
    id: "evt-003",
    title: "Creative Photography Workshop",
    description: "Learn professional photography techniques from Maluwa's lead photographers.",
    date: "2026-08-05",
    time: "09:00 - 15:00",
    venue: "Maluwa Studios",
    location: "Cape Town, South Africa",
    category: "workshop",
    price: 800,
    spotsLeft: 12,
    isFeatured: true,
  },
  {
    id: "evt-004",
    title: "Maluwa Wedding Expo 2026",
    description: "Discover everything you need for your dream wedding. Meet top vendors.",
    date: "2026-09-12",
    time: "10:00 - 17:00",
    venue: "The Grand Ballroom",
    location: "Durban, South Africa",
    category: "wedding",
    price: 120,
    spotsLeft: 187,
    isFeatured: false,
  },
  {
    id: "evt-005",
    title: "New Year's Eve Gala 2027",
    description: "Ring in the new year in style! Black-tie event with live music and fireworks.",
    date: "2026-12-31",
    time: "19:00 - 02:00",
    venue: "Skyline Rooftop",
    location: "Sandton, Johannesburg",
    category: "party",
    price: 1500,
    spotsLeft: 135,
    isFeatured: true,
  },
];

const categories = [
  { id: "all", label: "All Events", icon: Sparkles },
  { id: "concert", label: "Concerts", icon: Music },
  { id: "festival", label: "Festivals", icon: Star },
  { id: "workshop", label: "Workshops", icon: Camera },
  { id: "wedding", label: "Weddings", icon: Heart },
  { id: "party", label: "Parties", icon: GlassWater },
];

const categoryIcons: Record<string, any> = {
  concert: Music,
  festival: Sparkles,
  workshop: Camera,
  wedding: Heart,
  party: GlassWater,
};

export default function EventsPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredEvents = events.filter((event) => {
    const matchesSearch =
      event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.venue.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === "all" || event.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-maluwa-purple to-maluwa-blue flex items-center justify-center">
              <Ticket className="w-5 h-5" />
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-bold">Events</h1>
          </div>
          <p className="text-gray-400 text-lg">
            Discover and book tickets for the hottest events from Maluwa Multimedia
          </p>
        </motion.div>

        {/* Search */}
        <div className="relative mb-8">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search events, venues..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-maluwa-purple/50 transition-all"
          />
        </div>

        {/* Categories */}
        <div className="flex gap-2 overflow-x-auto pb-4 mb-8">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`flex items-center space-x-2 px-5 py-2.5 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                activeCategory === cat.id
                  ? "bg-gradient-to-r from-maluwa-purple to-maluwa-blue text-white"
                  : "bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:bg-white/10"
              }`}
            >
              <cat.icon className="w-4 h-4" />
              <span>{cat.label}</span>
            </button>
          ))}
        </div>

        {/* Event Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEvents.map((event, index) => {
            const IconComponent = categoryIcons[event.category] || Star;
            const isLowSpots = event.spotsLeft <= 20;

            return (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="group relative bg-white/[0.02] border border-white/5 rounded-2xl overflow-hidden hover:border-white/10 hover:bg-white/[0.04] transition-all"
              >
                {event.isFeatured && (
                  <div className="absolute top-4 left-4 z-10 flex items-center space-x-1 px-3 py-1.5 rounded-full bg-amber-500/20 border border-amber-500/30 text-amber-400 text-xs font-medium">
                    <Star className="w-3 h-3" fill="currentColor" />
                    <span>Featured</span>
                  </div>
                )}

                {isLowSpots && (
                  <div className="absolute top-4 right-4 z-10 px-3 py-1.5 rounded-full bg-orange-500/20 border border-orange-500/30 text-orange-400 text-xs font-medium animate-pulse">
                    {event.spotsLeft} spots left!
                  </div>
                )}

                <div className="relative h-48 bg-gradient-to-br from-maluwa-purple/20 via-maluwa-blue/20 to-maluwa-purple/20 overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <IconComponent className="w-16 h-16 text-white/10" />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-maluwa-dark via-transparent to-transparent" />
                </div>

                <div className="p-6">
                  <span className="text-xs px-3 py-1 rounded-full bg-maluwa-purple/10 text-maluwa-purple border border-maluwa-purple/20">
                    {event.category}
                  </span>

                  <h3 className="font-display font-bold text-lg mt-3 mb-2 group-hover:text-maluwa-purple transition-colors">
                    {event.title}
                  </h3>
                  <p className="text-gray-400 text-sm mb-4 line-clamp-2">{event.description}</p>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center space-x-2 text-sm text-gray-400">
                      <Calendar className="w-4 h-4 text-maluwa-purple" />
                      <span>{new Date(event.date).toLocaleDateString("en-ZA", { weekday: "short", year: "numeric", month: "short", day: "numeric" })}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-gray-400">
                      <Clock className="w-4 h-4 text-maluwa-purple" />
                      <span>{event.time}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-gray-400">
                      <MapPin className="w-4 h-4 text-maluwa-purple" />
                      <span className="truncate">{event.venue}, {event.location}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-white/5">
                    <div>
                      <p className="text-xs text-gray-500">From</p>
                      <p className="font-display font-bold text-xl">R {event.price.toLocaleString()}</p>
                    </div>
                    <Link
                      href={`/events/${event.id}`}
                      className="flex items-center space-x-1 text-sm text-maluwa-purple opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <span>Get Tickets</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {filteredEvents.length === 0 && (
          <div className="text-center py-20">
            <Ticket className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <h3 className="text-xl font-display font-semibold mb-2">No events found</h3>
            <p className="text-gray-500">Try adjusting your filters</p>
          </div>
        )}
      </div>
    </div>
  );
}