"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Search,
  Play,
  Pause,
  Heart,
  Download,
  Share2,
  Music,
  Sparkles,
  TrendingUp,
  Disc3,
} from "lucide-react";

const tracks = [
  {
    id: "1",
    title: "African Sunrise",
    artist: "Maluwa Collective",
    genre: "Afrobeat",
    duration: "3:45",
    is_free: true,
    plays: 15234,
    downloads: 892,
  },
  {
    id: "2",
    title: "Summer Nights",
    artist: "DJ Maluwa",
    genre: "Amapiano",
    duration: "4:20",
    is_free: true,
    plays: 28765,
    downloads: 4521,
  },
  {
    id: "3",
    title: "Rhythm of the Soul",
    artist: "Maluwa & The Tribe",
    genre: "Soul",
    duration: "5:10",
    is_free: false,
    price: 2.49,
    plays: 8932,
    downloads: 456,
  },
  {
    id: "4",
    title: "Electric Dreams",
    artist: "Maluwa Electronic",
    genre: "Electronic",
    duration: "3:55",
    is_free: true,
    plays: 45210,
    downloads: 12340,
  },
  {
    id: "5",
    title: "Rainy Jazz",
    artist: "Maluwa Quartet",
    genre: "Jazz",
    duration: "6:30",
    is_free: false,
    price: 1.49,
    plays: 6543,
    downloads: 234,
  },
  {
    id: "6",
    title: "Gospel Praise",
    artist: "Maluwa Worship",
    genre: "Gospel",
    duration: "4:55",
    is_free: true,
    plays: 18976,
    downloads: 5678,
  },
];

const genres = ["All", "Afrobeat", "Amapiano", "Soul", "Electronic", "Jazz", "Gospel"];

export default function MusicPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("All");

  const filteredTracks = tracks.filter((track) => {
    const matchesSearch =
      track.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      track.artist.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesGenre = selectedGenre === "All" || track.genre === selectedGenre;
    return matchesSearch && matchesGenre;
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
              <Music className="w-5 h-5" />
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-bold">Music</h1>
          </div>
          <p className="text-gray-400 text-lg">
            Stream and download the latest tracks from Maluwa artists
          </p>
        </motion.div>

        {/* Search */}
        <div className="relative mb-8">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search tracks or artists..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-maluwa-purple/50 transition-all"
          />
        </div>

        {/* Genre Filters */}
        <div className="flex gap-2 overflow-x-auto pb-4 mb-8">
          {genres.map((genre) => (
            <button
              key={genre}
              onClick={() => setSelectedGenre(genre)}
              className={`px-5 py-2 rounded-full text-sm whitespace-nowrap transition-all ${
                selectedGenre === genre
                  ? "bg-gradient-to-r from-maluwa-purple to-maluwa-blue text-white"
                  : "bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 border border-white/5"
              }`}
            >
              {genre === "All" && <Sparkles className="w-3.5 h-3.5 inline mr-1" />}
              {genre}
            </button>
          ))}
        </div>

        {/* Stats */}
        <div className="flex items-center justify-between mb-6 text-sm text-gray-400">
          <p>
            Showing <span className="text-white font-medium">{filteredTracks.length}</span> tracks
          </p>
          <div className="flex items-center space-x-1">
            <TrendingUp className="w-4 h-4" />
            <span>Trending this week</span>
          </div>
        </div>

        {/* Track List */}
        <div className="space-y-1">
          {filteredTracks.map((track, index) => (
            <motion.div
              key={track.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.03 }}
              className="flex items-center gap-4 p-3 sm:p-4 rounded-xl hover:bg-white/[0.03] border border-transparent hover:border-white/5 transition-all group"
            >
              {/* Play Button */}
              <button className="w-10 h-10 rounded-lg flex items-center justify-center bg-white/5 group-hover:bg-white/10 transition-all flex-shrink-0">
                <Play className="w-5 h-5" fill="white" />
              </button>

              {/* Track Info */}
              <div className="flex-1 min-w-0">
                <p className="font-medium truncate">{track.title}</p>
                <p className="text-sm text-gray-400 truncate">{track.artist}</p>
              </div>

              {/* Genre */}
              <span className="hidden sm:block text-sm text-gray-400">{track.genre}</span>

              {/* Duration */}
              <span className="hidden sm:block text-sm text-gray-500 tabular-nums">{track.duration}</span>

              {/* Price/Actions */}
              <div className="flex items-center space-x-1">
                {track.is_free ? (
                  <span className="text-xs px-2 py-1 rounded-full bg-green-500/10 text-green-400 border border-green-500/20">
                    Free
                  </span>
                ) : (
                  <span className="text-xs px-2 py-1 rounded-full bg-maluwa-purple/10 text-maluwa-purple border border-maluwa-purple/20">
                    ${track.price}
                  </span>
                )}
                <button className="p-2 text-gray-400 hover:text-white opacity-0 group-hover:opacity-100 transition-all">
                  <Heart className="w-4 h-4" />
                </button>
                <button className="p-2 text-gray-400 hover:text-white opacity-0 group-hover:opacity-100 transition-all">
                  <Download className="w-4 h-4" />
                </button>
                <button className="p-2 text-gray-400 hover:text-white opacity-0 group-hover:opacity-100 transition-all">
                  <Share2 className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}

          {filteredTracks.length === 0 && (
            <div className="text-center py-20">
              <Disc3 className="w-16 h-16 text-gray-600 mx-auto mb-4" />
              <h3 className="text-xl font-display font-semibold mb-2">No tracks found</h3>
              <p className="text-gray-500">Try adjusting your search or filter settings</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}