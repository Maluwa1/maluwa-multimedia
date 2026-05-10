"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Camera,
  Video,
  Heart,
  Check,
  ArrowRight,
  ChevronLeft,
  Clock,
  Star,
  Sparkles,
} from "lucide-react";
import Link from "next/link";

const services = [
  {
    id: "photo-basic",
    name: "Basic Photoshoot",
    description: "Personal portraits, headshots, or small family sessions.",
    duration: 60,
    price: 1500,
    deposit: 30,
    category: "photography",
    includes: ["1-hour session", "10 edited photos", "Online gallery", "Print release"],
  },
  {
    id: "photo-premium",
    name: "Premium Photoshoot",
    description: "Extended session with multiple outfits and locations.",
    duration: 120,
    price: 3500,
    deposit: 30,
    category: "photography",
    includes: ["2-hour session", "30 edited photos", "Premium retouching", "5 prints included"],
  },
  {
    id: "video-music",
    name: "Music Video Shoot",
    description: "Professional music video production with creative direction.",
    duration: 240,
    price: 8500,
    deposit: 40,
    category: "videography",
    includes: ["4-hour shoot", "Creative direction", "4K footage", "Color grading"],
  },
  {
    id: "video-event",
    name: "Event Videography",
    description: "Cinematic quality for birthdays, anniversaries, and corporate events.",
    duration: 300,
    price: 6000,
    deposit: 35,
    category: "videography",
    includes: ["Up to 5-hour coverage", "2 videographers", "Highlight reel", "Full event video"],
  },
  {
    id: "wedding-essential",
    name: "Wedding Essential",
    description: "Complete wedding day coverage with photo and video.",
    duration: 480,
    price: 15000,
    deposit: 50,
    category: "wedding",
    includes: ["8-hour coverage", "2 photographers", "1 videographer", "500+ edited photos"],
  },
  {
    id: "wedding-premium",
    name: "Wedding Premium",
    description: "The ultimate wedding package with full-day coverage.",
    duration: 720,
    price: 28000,
    deposit: 50,
    category: "wedding",
    includes: ["12-hour coverage", "4-person crew", "Drone footage", "Album design"],
  },
];

const categories = [
  { id: "all", label: "All Services", icon: Sparkles },
  { id: "photography", label: "Photography", icon: Camera },
  { id: "videography", label: "Videography", icon: Video },
  { id: "wedding", label: "Wedding", icon: Heart },
];

const steps = [
  { number: 1, label: "Select Service" },
  { number: 2, label: "Date & Time" },
  { number: 3, label: "Your Details" },
  { number: 4, label: "Confirmation" },
];

export default function BookPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState("");

  const filteredServices =
    activeCategory === "all"
      ? services
      : services.filter((s) => s.category === activeCategory);

  const service = services.find((s) => s.id === selectedService);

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
              <Camera className="w-5 h-5" />
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-bold">Book a Session</h1>
          </div>
          <p className="text-gray-400 text-lg">
            Reserve your photoshoot, video shoot, or wedding coverage
          </p>
        </motion.div>

        {/* Progress Steps */}
        <div className="flex items-center justify-center mb-12">
          {steps.map((s, index) => (
            <div key={s.number} className="flex items-center">
              <div
                className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-all ${
                  step >= s.number
                    ? "bg-maluwa-purple/20 border border-maluwa-purple/50"
                    : "bg-white/[0.02] border border-white/5"
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                    step > s.number
                      ? "bg-gradient-to-r from-maluwa-purple to-maluwa-blue"
                      : step === s.number
                      ? "bg-maluwa-purple"
                      : "bg-white/10 text-gray-500"
                  }`}
                >
                  {step > s.number ? <Check className="w-4 h-4" /> : s.number}
                </div>
                <span className="hidden sm:block text-sm font-medium">
                  {s.label}
                </span>
              </div>
              {index < steps.length - 1 && (
                <div
                  className={`w-8 sm:w-16 h-0.5 mx-2 ${
                    step > s.number ? "bg-maluwa-purple" : "bg-white/10"
                  }`}
                />
              )}
            </div>
          ))}
        </div>

        {/* Step 1: Select Service */}
        {step === 1 && (
          <div>
            {/* Category Filters */}
            <div className="flex gap-2 overflow-x-auto pb-4 mb-8">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`flex items-center space-x-2 px-5 py-3 rounded-xl text-sm font-medium transition-all whitespace-nowrap ${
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

            {/* Service Cards */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredServices.map((svc) => (
                <div
                  key={svc.id}
                  onClick={() => setSelectedService(svc.id)}
                  className={`p-6 rounded-2xl border-2 cursor-pointer transition-all ${
                    selectedService === svc.id
                      ? "border-maluwa-purple bg-maluwa-purple/5"
                      : "border-white/5 bg-white/[0.02] hover:border-white/10"
                  }`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs px-3 py-1 rounded-full bg-maluwa-purple/10 text-maluwa-purple border border-maluwa-purple/20">
                      {svc.category}
                    </span>
                    {selectedService === svc.id && (
                      <div className="w-6 h-6 rounded-full bg-maluwa-purple flex items-center justify-center">
                        <Check className="w-4 h-4" />
                      </div>
                    )}
                  </div>
                  <h3 className="font-display font-bold text-xl mb-2">{svc.name}</h3>
                  <p className="text-gray-400 text-sm mb-4">{svc.description}</p>
                  <div className="space-y-2 mb-6">
                    {svc.includes.map((item) => (
                      <div key={item} className="flex items-center space-x-2 text-sm text-gray-400">
                        <Star className="w-3.5 h-3.5 text-maluwa-purple" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-white/5">
                    <div>
                      <p className="font-display font-bold text-2xl">R {svc.price.toLocaleString()}</p>
                      <p className="text-xs text-gray-500">{svc.deposit}% deposit</p>
                    </div>
                    <div className="flex items-center space-x-1 text-sm text-gray-400">
                      <Clock className="w-4 h-4" />
                      <span>{svc.duration} mins</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {selectedService && (
              <div className="mt-10 flex justify-end">
                <button
                  onClick={() => setStep(2)}
                  className="flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-maluwa-purple to-maluwa-blue rounded-xl font-medium hover:opacity-90 transition-all"
                >
                  <span>Next: Select Date & Time</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            )}
          </div>
        )}

        {/* Step 2: Date & Time (simplified) */}
        {step === 2 && (
          <div className="max-w-md mx-auto">
            <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 mb-6">
              <h3 className="font-display font-semibold text-lg mb-4">Selected Service</h3>
              {service && (
                <div className="space-y-2 text-sm">
                  <p className="font-medium">{service.name}</p>
                  <p className="text-gray-400">R {service.price.toLocaleString()} • {service.duration} mins</p>
                </div>
              )}
            </div>

            <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 mb-6">
              <h3 className="font-display font-semibold text-lg mb-4">Select Date</h3>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full px-4 py-3.5 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-maluwa-purple/50 transition-all"
                min={new Date().toISOString().split("T")[0]}
              />
            </div>

            <div className="flex justify-between">
              <button
                onClick={() => setStep(1)}
                className="flex items-center space-x-2 px-6 py-4 rounded-xl border border-white/10 text-gray-400 hover:text-white transition-all"
              >
                <ChevronLeft className="w-5 h-5" />
                <span>Back</span>
              </button>
              <button
                onClick={() => setStep(3)}
                disabled={!selectedDate}
                className="flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-maluwa-purple to-maluwa-blue rounded-xl font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:opacity-90 transition-all"
              >
                <span>Next: Your Details</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}

        {/* Step 3 & 4 simplified for now */}
        {(step === 3 || step === 4) && (
          <div className="text-center py-12">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-maluwa-purple to-maluwa-blue flex items-center justify-center mx-auto mb-6">
              <Check className="w-10 h-10" />
            </div>
            <h2 className="font-display text-3xl font-bold mb-4">Booking Confirmed!</h2>
            <p className="text-gray-400 mb-8">
              We&apos;ll contact you to finalize your {service?.name} session.
            </p>
            <Link
              href="/"
              className="inline-flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-maluwa-purple to-maluwa-blue rounded-xl font-medium hover:opacity-90 transition-all"
            >
              <span>Back to Home</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}