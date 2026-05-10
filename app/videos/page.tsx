"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Video,
  Play,
  Clock,
  Eye,
  Search,
  Sparkles,
  Film,
} from "lucide-react";

const videos = [
  {
    id: "1",
    title: "Maluwa Summer Festival 2025 Highlights",
    description: "Relive the best moments from the biggest summer festival.",
    thumbnail: "",
    duration: "12:30",
    views: 45200,
    category: "Music",
    is_free: true,
  },
  {
    id: "2",
    title: "Behind the Scenes: Amapiano Nights",
    description: "Go behind the scenes with DJ Maluwa and the crew.",
    thumbnail: "",
    duration: "8:15",
    views: 32100,
    category: "Behind the Scenes",
    is_free: true,
  },
  {
    id: "3",
    title: "African Sunrise - Official Music Video",
    description: "The official music video for African Sunrise by Maluwa Collective.",
    thumbnail: "",
    duration: "4:10",
    views: 128500,
    category: "Music Video",
    is_free: true,
  },
  {
    id: "4",
    title: "Wedding Photography Masterclass",
    description: "Learn advanced wedding photography techniques from the pros.",
    thumbnail: "",
    duration: "45:00",
    views: 8900,
    category: "Tutorial",
    is_free: false,
    price: 9.99,
  },
  {
    id: "5",
    title: "Creative Portrait Lighting Setup",
    description: "Master creative lighting for stunning portrait photography.",
    thumbnail: "",
    duration: "22:30",
    views: 15600,
    category: "Tutorial",
    is_free: false,
    price: 4.99,
  },
  {
    id: "6",
    title: "Maluwa Documentary: The Journey",
    description: "The story behind Maluwa Multimedia and its artists.",
    thumbnail: "",
    duration: "28:00",
    views: 23400,
    category: "Documentary",
    is_free: true,
  },
  {
    id: "7",
    title: "Event Highlight Reel 2025",
    description: "A compilation of the best events covered by Maluwa in 2025.",
    thumbnail: "",
    duration: "15:45",
    views: 19800,
    category: "Events",
    is_free: true,
  },
  {
    id: "8",
    title: "Color Grading for Cinematic Video",
    description: "Professional color grading techniques for cinematic results.",
    thumbnail: "",
    duration: "35:00",
    views: 11200,
    category: "Tutorial",
    is_free: false,
    price: 7.99,
  },
];

const categories = ["All", "Music Video", "Music", "Behind the Scenes", "Tutorial", "Documentary", "Events"];

export default function VideosPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredVideos = videos.filter((video) => {
    const matchesSearch =
      video.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      video.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "All" || video.category === selectedCategory;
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
              <Video className="w-5 h-5" />
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-bold">Videos</h1>
          </div>
          <p className="text-gray-400 text-lg">
            Watch music videos, behind the scenes, tutorials, and event highlights
          </p>
        </motion.div>

        {/* Search */}
        <div className="relative mb-8">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search videos..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-maluwa-purple/50 transition-all"
          />
        </div>

        {/* Categories */}
        <div className="flex gap-2 overflow-x-auto pb-4 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm whitespace-nowrap transition-all ${
                selectedCategory === cat
                  ? "bg-gradient-to-r from-maluwa-purple to-maluwa-blue text-white"
                  : "bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 border border-white/5"
              }`}
            >
              {cat === "All" && <Sparkles className="w-3.5 h-3.5 inline mr-1" />}
              {cat}
            </button>
          ))}
        </div>

        {/* Video Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredVideos.map((video, index) => (
            <motion.div
              key={video.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="group cursor-pointer"
            >
              {/* Thumbnail */}
              <div className="relative aspect-video rounded-xl bg-gradient-to-br from-maluwa-purple/30 via-maluwa-blue/30 to-maluwa-purple/30 overflow-hidden mb-3">
                {/* Play Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="w-14 h-14 rounded-full bg-maluwa-purple/90 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Play className="w-6 h-6 text-white" fill="white" />
                  </div>
                </div>

                {/* Duration Badge */}
                <div className="absolute bottom-2 right-2 px-2 py-1 rounded-md bg-black/80 text-xs font-medium">
                  {video.duration}
                </div>

                {/* Category Badge */}
                <div className="absolute top-2 left-2 px-2 py-1 rounded-md bg-black/60 text-xs">
                  {video.category}
                </div>

                {/* Price Badge */}
                {!video.is_free && (
                  <div className="absolute top-2 right-2 px-2 py-1 rounded-md bg-maluwa-purple/90 text-xs font-medium">
                    ${video.price}
                  </div>
                )}

                {/* Video Icon */}
                <div className="absolute inset-0 flex items-center justify-center opacity-30 group-hover:opacity-0 transition-opacity">
                  <Film className="w-12 h-12 text-white/40" />
                </div>
              </div>

              {/* Info */}
              <div className="px-1">
                <h3 className="font-medium text-sm mb-1 line-clamp-2 group-hover:text-maluwa-purple transition-colors">
                  {video.title}
                </h3>
                <p className="text-xs text-gray-500 line-clamp-1 mb-2">{video.description}</p>
                <div className="flex items-center space-x-3 text-xs text-gray-500">
                  <span className="flex items-center space-x-1">
                    <Eye className="w-3 h-3" />
                    <span>{video.views.toLocaleString()} views</span>
                  </span>
                  <span className="flex items-center space-x-1">
                    <Clock className="w-3 h-3" />
                    <span>{video.duration}</span>
                  </span>
                </div>
                {video.is_free ? (
                  <span className="inline-block mt-2 text-xs px-2 py-0.5 rounded-full bg-green-500/10 text-green-400 border border-green-500/20">
                    Free
                  </span>
                ) : (
                  <span className="inline-block mt-2 text-xs px-2 py-0.5 rounded-full bg-maluwa-purple/10 text-maluwa-purple border border-maluwa-purple/20">
                    Premium
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {filteredVideos.length === 0 && (
          <div className="text-center py-20">
            <Video className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <h3 className="text-xl font-display font-semibold mb-2">No videos found</h3>
            <p className="text-gray-500">Try adjusting your search or filter settings</p>
          </div>
        )}
      </div>
    </div>
  );
}