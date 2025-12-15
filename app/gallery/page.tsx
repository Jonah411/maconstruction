"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import Image from "next/image";
import { FaPlay, FaYoutube, FaExpand, FaTimes } from "react-icons/fa";

// Define the Project Interface
interface Project {
  id: number;
  title: string;
  category: string;
  type: "image" | "video" | "youtube";
  src: string; // Image path or Video URL
  thumbnail?: string; // For videos
}

const galleryData: Project[] = [
  {
    id: 1,
    title: "Modern Office Complex",
    category: "Commercial",
    type: "image",
    src: "/images/gallery/office-building.png",
  },
  {
    id: 2,
    title: "Site Progress Walkthrough",
    category: "Construction",
    type: "youtube",
    src: "https://www.youtube.com/embed/LXb3EKWsInQ", // Example Construction Video
    thumbnail: "/images/gallery/luxury-villa.png",
  },
  {
    id: 3,
    title: "Luxury Villa Design",
    category: "Residential",
    type: "image",
    src: "/images/gallery/luxury-villa.png",
  },
  {
    id: 4,
    title: "Aerial Drone View",
    category: "Infrastructure",
    type: "video",
    src: "https://assets.mixkit.co/videos/preview/mixkit-top-aerial-shot-of-city-traffic-at-night-11-large.mp4", // Free Stock Video
    thumbnail: "/images/gallery/office-building.png",
  },
  {
    id: 5,
    title: "High-Rise Apartments",
    category: "Residential",
    type: "image",
    src: "/images/gallery/apartment-building.png",
  },
  {
    id: 6,
    title: "Foundation Work",
    category: "Construction",
    type: "youtube",
    src: "https://www.youtube.com/embed/tgbNymZ7vqY", // Example
  },
  {
    id: 7,
    title: "Corporate HQ Interiors",
    category: "Commercial",
    type: "image",
    src: "/images/gallery/office-building.png",
  },
  {
    id: 8,
    title: "Bridge Engineering",
    category: "Infrastructure",
    type: "video",
    src: "https://assets.mixkit.co/videos/preview/mixkit-large-mining-excavator-at-a-construction-site-4494-large.mp4", // Stock Video
  },
];

const categories = [
  "All",
  "Commercial",
  "Residential",
  "Infrastructure",
  "Construction",
];

export default function GalleryPage() {
  const [filter, setFilter] = useState("All");
  const [selectedVideo, setSelectedVideo] = useState<Project | null>(null);

  const filteredItems =
    filter === "All"
      ? galleryData
      : galleryData.filter((item) => item.category === filter);

  return (
    <main className="min-h-screen bg-[#F5F5F7]">
      {/* Header */}
      <section className="bg-[#1a1a1a] py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="max-w-6xl mx-auto px-6 text-center relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-bold text-white mb-4 tracking-tight"
          >
            Our Gallery
          </motion.h1>
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="w-24 h-1 bg-amber-600 mx-auto rounded-full mb-6"
          />
          <p className="text-gray-400 text-lg max-w-2xl mx-auto font-light">
            Explore our portfolio of images and videos showcasing construction
            excellence.
          </p>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-gray-200 py-4 shadow-sm">
        <div className="max-w-6xl mx-auto px-6 overflow-x-auto no-scrollbar">
          <div className="flex justify-center min-w-max gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2 rounded-full text-sm font-bold tracking-wide transition-all duration-300
                  ${
                    filter === cat
                      ? "bg-amber-600 text-white shadow-lg shadow-amber-600/30 scale-105"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200 hover:text-gray-900"
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredItems.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                key={item.id}
                className="group relative bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300"
              >
                <div className="aspect-[4/3] relative overflow-hidden bg-gray-900">
                  {/* Render Content Based on Type */}
                  {item.type === "image" ? (
                    <Image
                      src={item.src}
                      alt={item.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  ) : item.type === "youtube" ? (
                    <div className="w-full h-full relative">
                      {/* If we had a thumbnail, show it, otherwise standard iframe */}
                      <iframe
                        src={`${item.src}?autoplay=0&controls=0`}
                        title={item.title}
                        className="w-full h-full pointer-events-none group-hover:scale-105 transition-transform duration-700"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      />
                      {/* Overlay to prevent interaction in grid view (click to open modal ideally, but here we link/play) */}
                      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors"></div>
                    </div>
                  ) : (
                    // HTML Video
                    <video
                      src={item.src}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      muted
                      loop
                      playsInline
                      // onMouseOver={(e) => e.currentTarget.play()}
                      // onMouseOut={(e) => e.currentTarget.pause()}
                      ref={(v) => {
                        if (v) v.pause();
                      }} // Start paused
                    />
                  )}

                  {/* Icons / Overlays */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                    {item.type === "image" && (
                      <div className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center text-gray-900 shadow-xl">
                        <FaExpand className="text-xl" />
                      </div>
                    )}
                    {(item.type === "video" || item.type === "youtube") && (
                      <button
                        onClick={() => setSelectedVideo(item)}
                        className="w-16 h-16 bg-amber-600 rounded-full flex items-center justify-center text-white shadow-xl hover:scale-110 transition-transform"
                      >
                        <FaPlay className="ml-1 text-2xl" />
                      </button>
                    )}
                  </div>

                  {/* Type Badge */}
                  <div className="absolute top-4 right-4 z-20">
                    {item.type === "video" && (
                      <span className="bg-black/50 backdrop-blur-md text-white px-3 py-1 rounded text-xs font-bold flex items-center gap-2">
                        <FaPlay size={10} /> VIDEO
                      </span>
                    )}
                    {item.type === "youtube" && (
                      <span className="bg-red-600 text-white px-3 py-1 rounded text-xs font-bold flex items-center gap-2">
                        <FaYoutube size={14} /> YOUTUBE
                      </span>
                    )}
                  </div>
                </div>

                {/* Content Card */}
                <div className="p-6 relative bg-white">
                  <div className="absolute -top-6 left-6">
                    <span className="bg-amber-600 text-white text-xs font-bold px-3 py-1 rounded uppercase tracking-wider shadow-lg">
                      {item.category}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mt-2 group-hover:text-amber-600 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-gray-400 text-sm mt-1">MA Constructions</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {filteredItems.length === 0 && (
            <div className="text-center py-20">
              <p className="text-gray-400 text-lg">
                No items found in this category.
              </p>
              <button
                onClick={() => setFilter("All")}
                className="text-amber-600 font-bold mt-2 hover:underline"
              >
                View All
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Video Modal */}
      <AnimatePresence>
        {selectedVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 backdrop-blur-sm"
          >
            <button
              onClick={() => setSelectedVideo(null)}
              className="absolute top-6 right-6 text-white/50 hover:text-white transition-colors"
            >
              <FaTimes size={40} />
            </button>

            <div className="w-full max-w-5xl aspect-video bg-black rounded-xl overflow-hidden shadow-2xl relative border border-gray-800">
              {selectedVideo.type === "youtube" ? (
                <iframe
                  src={`${selectedVideo.src}?autoplay=1`}
                  title={selectedVideo.title}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <video
                  src={selectedVideo.src}
                  className="w-full h-full"
                  controls
                  autoPlay
                />
              )}
            </div>
            <div className="absolute bottom-10 left-0 w-full text-center pointer-events-none">
              <h3 className="text-2xl font-bold text-white mb-2">
                {selectedVideo.title}
              </h3>
              <span className="text-amber-500 font-semibold">
                {selectedVideo.category}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
