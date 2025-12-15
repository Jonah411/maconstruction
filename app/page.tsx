"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope,
  FaClock,
  FaCubes,
  FaHardHat,
  FaBuilding,
  FaMountain,
  FaTh,
  FaCheckCircle,
} from "react-icons/fa";

export default function Home() {
  const [carouselIndex, setCarouselIndex] = useState(0);

  const projects = [
    {
      title: "Residential Luxury",
      img: "/images/gallery/luxury-villa.png",
      sub: "Chennai, TN",
      tag: "Villa",
    },
    {
      title: "Sky-City Towers",
      img: "/images/gallery/office-building.png",
      sub: "Bangalore, KA",
      tag: "Commercial",
    },
    {
      title: "Urban Master",
      img: "/images/gallery/apartment-building.png",
      sub: "Hyderabad, TS",
      tag: "Apartment",
    },
    {
      title: "Tech Park One",
      img: "/images/gallery/office-building.png",
      sub: "Pune, MH",
      tag: "Corporate",
    },
    {
      title: "Green Valley",
      img: "/images/gallery/luxury-villa.png",
      sub: "Coimbatore, TN",
      tag: "Gated Community",
    },
    {
      title: "Ocean View",
      img: "/images/gallery/apartment-building.png",
      sub: "Vizag, AP",
      tag: "Resort",
    },
  ];

  return (
    <main>
      {/* Hero Section - Full Width */}
      <section className="relative h-[80vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('/images/hero-bg.png')",
          }}
        >
          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-black/40"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 text-center px-6 md:px-12 w-full max-w-none">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl md:text-5xl lg:text-7xl font-bold text-white mb-6 tracking-wide"
            style={{ textShadow: "2px 2px 8px rgba(0,0,0,0.5)" }}
          >
            BUILDING TOMORROW, TODAY
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-2xl text-gray-200 mb-8 max-w-4xl mx-auto"
            style={{ textShadow: "1px 1px 4px rgba(0,0,0,0.5)" }}
          >
            Experience excellence in construction. Quality materials, expert
            craftsmanship, and sustainable solutions for your dream projects.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <Link
              href="/products"
              className="inline-block bg-amber-700 hover:bg-amber-800 text-white font-semibold 
                px-10 py-4 rounded-md transition-all duration-300 transform hover:scale-105
                shadow-lg hover:shadow-xl text-lg"
            >
              View Services
            </Link>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, delay: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center pt-2">
            <div className="w-1 h-3 bg-white/70 rounded-full"></div>
          </div>
        </motion.div>
      </section>

      {/* About Us Section - Constrained Width */}
      <section className="py-24 bg-white relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gray-50 skew-x-12 transform origin-top translate-x-32 z-0"></div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            {/* Image Side */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="lg:w-1/2 relative"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="/images/about-planning.png"
                  alt="Construction Planning"
                  className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
              </div>
              {/* Floating Stat Card */}
              <div className="absolute -bottom-8 -right-8 bg-black text-white p-8 rounded-xl shadow-xl hidden md:block">
                <p className="text-4xl font-bold text-amber-500 mb-1">15+</p>
                <p className="text-sm font-medium tracking-wider">
                  YEARS OF
                  <br />
                  EXCELLENCE
                </p>
              </div>
            </motion.div>

            {/* Content Side */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="lg:w-1/2"
            >
              <h4 className="text-amber-600 font-bold tracking-widest uppercase mb-4 text-sm">
                About Us
              </h4>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                Building Your Visions <br />
                <span className="text-gray-400">Creating Reality</span>
              </h2>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                At MA Constructions, we don't just build structures; we build
                legacies. With a fusion of innovative design and robust
                engineering, we turn your blueprints into breathtaking realities
                using sustainable practices and top-tier materials.
              </p>

              <div className="grid grid-cols-2 gap-8 mb-10">
                <div>
                  <h3 className="text-3xl font-bold text-gray-900 mb-1">
                    500+
                  </h3>
                  <p className="text-gray-500 text-sm">Projects Completed</p>
                </div>
                <div>
                  <h3 className="text-3xl font-bold text-gray-900 mb-1">
                    100%
                  </h3>
                  <p className="text-gray-500 text-sm">Client Satisfaction</p>
                </div>
              </div>

              <Link
                href="/about"
                className="group inline-flex items-center gap-2 border-b-2 border-black pb-1 text-black font-semibold hover:text-amber-600 hover:border-amber-600 transition-all duration-300"
              >
                Learn More About Us
                <span className="transform group-hover:translate-x-2 transition-transform">
                  →
                </span>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Products Module - Constrained Width */}
      <section className="py-24 bg-[#1a1a1a] text-white">
        <div className="max-w-7xl mx-auto px-6 w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h4 className="text-amber-500 font-bold tracking-widest uppercase mb-3 text-sm">
              What We Offer
            </h4>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Premium Construction Materials
            </h2>
            <div className="w-20 h-1 bg-amber-600 mx-auto rounded-full"></div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {[
              {
                name: "Cement",
                desc: "High-grade OPC & PPC cement.",
                icon: FaCubes,
                href: "/products/cement",
                color: "bg-gray-800",
              },
              {
                name: "Steel",
                desc: "Premium TMT bars.",
                icon: FaHardHat,
                href: "/products/steel",
                color: "bg-gray-800",
              },
              {
                name: "Bricks",
                desc: "Durable red & fly ash bricks.",
                icon: FaBuilding,
                href: "/products/bricks",
                color: "bg-gray-800",
              },
              {
                name: "Sand",
                desc: "River sand & quality aggregates.",
                icon: FaMountain,
                href: "/products/sand-aggregates",
                color: "bg-gray-800",
              },
              {
                name: "Tiles",
                desc: "Flooring & wall cladding.",
                icon: FaTh,
                href: "/products/tiles-flooring",
                color: "bg-gray-800",
              },
            ].map((product, index) => (
              <motion.div
                key={product.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="h-full"
              >
                <Link href={product.href} className="group block h-full">
                  <div
                    className={`
                    h-full relative overflow-hidden rounded-xl p-6 
                    ${product.color} 
                    border border-gray-700 hover:border-amber-500/50
                    flex flex-col items-center text-center
                    transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-amber-900/10
                  `}
                  >
                    {/* Icon Box */}
                    <div className="w-16 h-16 rounded-full bg-black/50 flex items-center justify-center mb-6 group-hover:bg-amber-600 transition-colors duration-300 group-hover:scale-110 transform">
                      <product.icon className="text-2xl text-amber-500 group-hover:text-white transition-colors duration-300" />
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-white mb-3 group-hover:text-amber-500 transition-colors">
                        {product.name}
                      </h3>
                      <p className="text-gray-400 text-sm group-hover:text-gray-300 transition-colors leading-relaxed">
                        {product.desc}
                      </p>
                    </div>

                    {/* Hover Indicator */}
                    <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0">
                      <span className="text-amber-500 font-semibold text-sm">
                        View Details →
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <Link
              href="/products"
              className="inline-block px-8 py-3 border border-amber-600 text-amber-500 font-semibold rounded hover:bg-amber-600 hover:text-white transition-all duration-300"
            >
              View Full Product Catalog
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section - Constrained Width */}
      <section className="min-h-[80vh] flex items-center justify-center py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-6xl font-extrabold text-[#1a1a1a] mb-6 tracking-tight font-serif">
              Why Choose Us?
            </h2>
            <div className="w-24 h-1.5 bg-amber-600 mx-auto rounded-full"></div>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-10">
            {[
              {
                title: "Quality Materials",
                description:
                  "We source only the finest construction materials to ensure durability and excellence.",
                icon: "🏗️",
              },
              {
                title: "Expert Team",
                description:
                  "Our skilled professionals bring years of experience to every project.",
                icon: "👷",
              },
              {
                title: "Timely Delivery",
                description:
                  "We respect your time and ensure projects are completed on schedule.",
                icon: "⏰",
              },
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="bg-white p-10 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
              >
                <div className="text-6xl mb-6 bg-gray-50 w-24 h-24 rounded-full flex items-center justify-center mx-auto">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center font-serif">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-lg leading-relaxed text-center font-light">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* NEW: Construction Packages Module - Updated Premium Background */}
      <section className="py-24 bg-[#FAF9F6] relative overflow-hidden">
        {/* Advanced Geometric Background - Better than About Us */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 opacity-40">
          {/* Dynamic Circles/Shapes */}
          <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-amber-100 rounded-full blur-[100px] opacity-60"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[60%] bg-slate-100 rounded-full blur-[80px] opacity-70"></div>
          {/* Subtle Grid line pattern */}
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/graphy.png')] opacity-5"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-left mb-12"
          >
            <h4 className="text-amber-600 font-bold tracking-widest uppercase mb-2 text-sm">
              Our Pricing
            </h4>
            <h2 className="text-4xl font-bold text-gray-900 mb-2">
              Construction Packages
            </h2>
            <div className="w-16 h-1 bg-amber-600 rounded-full"></div>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Basic Card */}
            <motion.div
              whileHover={{ y: -10 }}
              className="bg-white rounded-lg overflow-hidden shadow-xl border border-gray-100 flex flex-col group"
            >
              <div className="bg-gray-900 p-4 transition-colors group-hover:bg-[#D2691E]">
                <h3 className="text-white font-bold text-xl">Basic</h3>
              </div>
              <div className="flex-1 p-0 relative min-h-[250px] bg-gray-50">
                {/* Placeholder Map Image Effect */}
                <div className="absolute inset-0 grayscale opacity-40 bg-[url('https://maps.googleapis.com/maps/api/staticmap?center=13.0827,80.2707&zoom=13&size=400x400&sensor=false')] bg-cover bg-center"></div>
                <div className="absolute inset-0 p-6 flex flex-col justify-center items-center text-center z-10 bg-white/70 backdrop-blur-sm">
                  <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-md mb-4 text-[#D2691E]">
                    <FaMapMarkerAlt className="text-2xl" />
                  </div>
                  <p className="text-gray-900 font-bold mb-1 text-lg">
                    Site Visit & Consultation
                  </p>
                  <p className="text-sm text-gray-600">
                    Expert analysis of your plot potential.
                  </p>
                </div>
              </div>
              <div className="p-6 bg-white border-t border-gray-50">
                <button className="w-full py-3 bg-gray-900 text-white font-bold rounded uppercase tracking-wider hover:bg-[#D2691E] transition-colors shadow-lg">
                  Send Message
                </button>
              </div>
            </motion.div>

            {/* Standard Card */}
            <motion.div
              whileHover={{ y: -10 }}
              className="bg-white rounded-lg overflow-hidden shadow-2xl flex flex-col transform md:scale-105 z-10 border-t-4 border-[#D2691E]"
            >
              <div className="bg-[#D2691E] p-4 text-center">
                <h3 className="text-white font-bold text-xl uppercase tracking-widest">
                  Standard
                </h3>
                <span className="text-xs text-white/80 font-medium">
                  MOST POPULAR
                </span>
              </div>
              <div className="flex-1 p-8">
                <div className="flex items-baseline gap-1 mb-6">
                  <h2 className="text-4xl font-bold text-gray-900">$500K</h2>
                  <span className="text-gray-400 font-medium">+</span>
                </div>

                <ul className="space-y-4 mb-8">
                  <li className="flex items-start gap-3 text-gray-600">
                    <FaCheckCircle className="text-[#D2691E] mt-1 shrink-0" />
                    <span>Full Project Management & Supervision</span>
                  </li>
                  <li className="flex items-start gap-3 text-gray-600">
                    <FaCheckCircle className="text-[#D2691E] mt-1 shrink-0" />
                    <span>Quality Material Sourcing</span>
                  </li>
                  <li className="flex items-start gap-3 text-gray-600">
                    <FaCheckCircle className="text-[#D2691E] mt-1 shrink-0" />
                    <span>Standard Finishings included</span>
                  </li>
                </ul>
                <div className="text-sm text-gray-400 font-medium line-through mb-1">
                  Was $1M+
                </div>
              </div>
              <div className="p-6 bg-gray-50">
                <button className="w-full py-4 bg-[#D2691E] text-white font-bold rounded uppercase tracking-wider hover:bg-[#A0522D] transition-colors shadow-lg">
                  Get Started
                </button>
              </div>
            </motion.div>

            {/* Premium Card */}
            <motion.div
              whileHover={{ y: -10 }}
              className="bg-white rounded-lg overflow-hidden shadow-xl border border-gray-100 flex flex-col group"
            >
              <div className="bg-gray-900 p-4 transition-colors group-hover:bg-[#457B9D]">
                <h3 className="text-white font-bold text-xl">Premium</h3>
              </div>
              <div className="flex-1 p-8">
                <div className="flex items-baseline gap-1 mb-6">
                  <h2 className="text-4xl font-bold text-gray-900">$1M</h2>
                  <span className="text-gray-400 font-medium">+</span>
                </div>
                <ul className="space-y-4 mb-8">
                  <li className="flex items-start gap-3 text-gray-600">
                    <FaCheckCircle className="text-[#457B9D] mt-1 shrink-0" />
                    <span>Custom Architectural Design</span>
                  </li>
                  <li className="flex items-start gap-3 text-gray-600">
                    <FaCheckCircle className="text-[#457B9D] mt-1 shrink-0" />
                    <span>Premium Imported Materials</span>
                  </li>
                  <li className="flex items-start gap-3 text-gray-600">
                    <FaCheckCircle className="text-[#457B9D] mt-1 shrink-0" />
                    <span>Smart Home Integration</span>
                  </li>
                </ul>
                <div className="text-sm text-gray-400 font-medium line-through mb-1">
                  Was $2M+
                </div>
              </div>
              <div className="p-6 bg-white border-t border-gray-50">
                <button className="w-full py-3 bg-[#457B9D] text-white font-bold rounded uppercase tracking-wider hover:bg-[#1D3557] transition-colors shadow-lg">
                  Get Started
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Journey & Projects Gallery Section - Full Width */}
      <section className="py-20 bg-white overflow-hidden">
        <div className="w-full px-6 md:px-12 lg:px-16">
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            {/* Left Side: Our Journey */}
            <div className="lg:w-1/3 w-full relative">
              <div className="flex items-center gap-6">
                {/* Image Composition */}
                <div className="relative w-48 h-64 md:w-56 md:h-72 flex-shrink-0">
                  {/* Geometric Shape Mask Effect */}
                  <div className="absolute inset-0 bg-amber-600 transform -rotate-6 rounded-lg"></div>
                  <div className="absolute inset-0 bg-slate-800 transform rotate-3 rounded-lg overflow-hidden border-4 border-white shadow-xl z-10">
                    <img
                      src="/images/journey-team.png"
                      alt="Construction Team"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1">
                  <h2 className="text-3xl font-bold text-gray-900 mb-3">
                    Our Journey
                  </h2>
                  <p className="text-gray-500 text-sm mb-6 leading-relaxed">
                    With over a decade of excellence, we have transformed
                    skylines and built dreams. From humble beginnings to
                    industry leaders, our commitment to quality remains
                    unchanged.
                  </p>
                  <Link
                    href="/about"
                    className="inline-block bg-[#C25934] text-white text-sm font-semibold px-6 py-3 rounded
                      hover:bg-[#A64522] transition-colors shadow-md"
                  >
                    View Services
                  </Link>
                </div>
              </div>
            </div>

            {/* Right Side: Projects Gallery Carousel (Interactive) */}
            <div className="lg:w-2/3 w-full overflow-hidden">
              <div className="flex justify-between items-end mb-8">
                <div>
                  <h2 className="text-4xl font-bold text-gray-900 mb-2">
                    Featured Projects
                  </h2>
                  <div className="w-12 h-1 bg-amber-600 rounded-full"></div>
                </div>
                <div className="flex gap-4">
                  <button
                    onClick={() =>
                      setCarouselIndex((prev) => Math.max(0, prev - 1))
                    }
                    disabled={carouselIndex === 0}
                    className="w-12 h-12 rounded-full border-2 border-slate-200 flex items-center justify-center text-slate-400 hover:border-amber-600 hover:bg-amber-600 hover:text-white transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                  >
                    &lt;
                  </button>
                  <button
                    onClick={() =>
                      setCarouselIndex((prev) =>
                        Math.min(projects.length - 2, prev + 1)
                      )
                    }
                    disabled={carouselIndex >= projects.length - 2}
                    className="w-12 h-12 rounded-full border-2 border-slate-200 flex items-center justify-center text-slate-400 hover:border-amber-600 hover:bg-amber-600 hover:text-white transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                  >
                    &gt;
                  </button>
                </div>
              </div>

              <div className="w-full overflow-hidden">
                <motion.div
                  className="flex gap-6 w-full"
                  animate={{ x: `-${carouselIndex * 340}px` }}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                >
                  {projects.map((item, idx) => (
                    <motion.div
                      key={idx}
                      className="min-w-[320px] h-[400px] relative rounded-2xl overflow-hidden group shadow-lg cursor-pointer"
                      whileHover={{ scale: 1.02 }}
                      transition={{ duration: 0.3 }}
                    >
                      <img
                        src={item.img}
                        alt={item.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity"></div>

                      {/* Floating Tag */}
                      <div className="absolute top-4 left-4 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full border border-white/20">
                        <span className="text-xs font-bold text-white tracking-wider uppercase">
                          {item.tag}
                        </span>
                      </div>

                      {/* Bottom Content */}
                      <div className="absolute bottom-0 left-0 p-6 w-full transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                        <div className="w-8 h-1 bg-amber-500 mb-3 opacity-0 group-hover:opacity-100 transition-opacity delay-100"></div>
                        <h3 className="text-2xl font-bold text-white mb-1">
                          {item.title}
                        </h3>
                        <p className="text-gray-300 text-sm flex items-center gap-2">
                          <FaMapMarkerAlt className="text-amber-500 text-xs" />{" "}
                          {item.sub}
                        </p>

                        <div className="mt-4 pt-4 border-t border-white/10 flex justify-between items-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-200">
                          <span className="text-amber-400 text-sm font-semibold">
                            View Project
                          </span>
                          <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-white">
                            →
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact & Map Section - Constrained Width */}
      <section className="py-20 bg-gray-50 relative">
        <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Get In Touch
            </h2>
            <div className="w-16 h-1 bg-amber-600 mx-auto"></div>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8 items-stretch">
            {/* Contact Info Card */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-white p-10 rounded-2xl shadow-xl flex flex-col justify-center"
            >
              <h3 className="text-2xl font-bold text-gray-900 mb-8">
                Contact Information
              </h3>
              <div className="space-y-8">
                <div className="flex items-start gap-4 transition-transform hover:translate-x-2 duration-300">
                  <div className="w-12 h-12 bg-amber-50 rounded-full flex items-center justify-center flex-shrink-0 text-amber-600">
                    <FaMapMarkerAlt size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-lg">
                      Our Location
                    </h4>
                    <p className="text-gray-500 mt-1">
                      123 Construction Street
                      <br />
                      Industrial Area, City - 123456
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 transition-transform hover:translate-x-2 duration-300">
                  <div className="w-12 h-12 bg-amber-50 rounded-full flex items-center justify-center flex-shrink-0 text-amber-600">
                    <FaPhone size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-lg">
                      Phone Number
                    </h4>
                    <p className="text-gray-500 mt-1">+91 9876543210</p>
                    <p className="text-gray-400 text-sm">+91 9876543211</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 transition-transform hover:translate-x-2 duration-300">
                  <div className="w-12 h-12 bg-amber-50 rounded-full flex items-center justify-center flex-shrink-0 text-amber-600">
                    <FaEnvelope size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-lg">
                      Email Address
                    </h4>
                    <p className="text-gray-500 mt-1">
                      maconstructions@gmail.com
                    </p>
                    <p className="text-gray-400 text-sm">
                      info@maconstructions.com
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 transition-transform hover:translate-x-2 duration-300">
                  <div className="w-12 h-12 bg-amber-50 rounded-full flex items-center justify-center flex-shrink-0 text-amber-600">
                    <FaClock size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-lg">
                      Working Hours
                    </h4>
                    <p className="text-gray-500 mt-1">
                      Mon - Sat: 9:00 AM - 6:00 PM
                    </p>
                    <p className="text-gray-400 text-sm">Sunday: Closed</p>
                  </div>
                </div>
              </div>

              <div className="mt-10">
                <Link
                  href="/contact"
                  className="w-full block text-center bg-black text-white py-4 rounded-xl font-bold hover:bg-gray-800 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1"
                >
                  Send Us a Message
                </Link>
              </div>
            </motion.div>

            {/* Map Module */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-gray-200 rounded-2xl overflow-hidden shadow-xl min-h-[500px] relative"
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15551.849319808405!2d80.20155575!3d13.0474665!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5266408253a611%3A0xc3e387c126d40c6c!2sChennai%2C%20Tamil%20Nadu%2C%20India!5e0!3m2!1sen!2sus!4v1645432123456!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                className="absolute inset-0 w-full h-full grayscale hover:grayscale-0 transition-all duration-700"
              ></iframe>
              <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm p-3 rounded-lg text-xs font-semibold shadow-sm">
                📍 Locate Us on Map
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
}
