"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  FaCubes,
  FaHardHat,
  FaBuilding,
  FaMountain,
  FaTh,
  FaArrowRight,
} from "react-icons/fa";

const products = [
  {
    id: "cement",
    name: "Cement",
    href: "/products/cement",
    icon: FaCubes,
    desc: "Premium grade OPC & PPC cement for enduring strength.",
    features: ["High Strength", "Fast Setting", "Weather Resistant"],
    bg: "bg-gray-800",
  },
  {
    id: "steel",
    name: "Steel",
    href: "/products/steel",
    icon: FaHardHat,
    desc: "TMT bars and structural steel engineered for safety.",
    features: ["Corrosion Resistant", "High Ductility", "Earthquake Safe"],
    bg: "bg-slate-800",
  },
  {
    id: "bricks",
    name: "Bricks & Blocks",
    href: "/products/bricks",
    icon: FaBuilding,
    desc: "Red bricks, fly ash bricks, and AAC blocks.",
    features: ["Uniform Size", "Eco-Friendly", "Thermal Insulation"],
    bg: "bg-red-900",
  },
  {
    id: "sand",
    name: "Sand & Aggregates",
    href: "/products/sand-aggregates",
    icon: FaMountain,
    desc: "River sand and M-sand ensuring perfect concrete mix.",
    features: ["Washed", "Graded", "Silt Free"],
    bg: "bg-amber-800",
  },
  {
    id: "tiles",
    name: "Tiles & Flooring",
    href: "/products/tiles-flooring",
    icon: FaTh,
    desc: "Exquisite collection of floor and wall tiles.",
    features: ["Vitrified", "Anti-Skid", "Premium Finish"],
    bg: "bg-blue-900",
  },
];

export default function ProductsPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      {/* Hero Header */}
      <section className="bg-[#1a1a1a] py-24 px-6 relative overflow-hidden">
        {/* Abstract Background */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-gray-800 to-transparent opacity-50"></div>
        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-amber-600 rounded-full blur-[120px] opacity-20"></div>

        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-amber-500 font-bold tracking-widest uppercase mb-4 block">
              Our Catalog
            </span>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
              Specifically Engineered <br />{" "}
              <span className="text-gray-500">For Excellence.</span>
            </h1>
            <p className="text-gray-400 text-xl max-w-2xl">
              Discover our range of premium construction materials, sourced and
              refined to meet the highest global standards.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Product Showcase */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, idx) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className="group relative h-full"
              >
                <Link href={product.href} className="flex flex-col h-full">
                  <div
                    className={`relative overflow-hidden rounded-2xl p-8 h-full flex flex-col justify-between ${product.bg} shadow-2xl transition-all`}
                  >
                    {/* Decorative Circle */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-150 duration-500"></div>

                    <div>
                      <div className="w-16 h-16 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center text-white text-3xl mb-6 shadow-inner border border-white/10 group-hover:bg-amber-500 group-hover:text-white transition-colors duration-300">
                        <product.icon />
                      </div>

                      <h2 className="text-3xl font-bold text-white mb-3">
                        {product.name}
                      </h2>
                      <p className="text-gray-300 mb-6 line-clamp-2">
                        {product.desc}
                      </p>

                      <div className="space-y-2 mb-8">
                        {product.features.map((feat, i) => (
                          <div
                            key={i}
                            className="flex items-center gap-2 text-sm text-gray-400"
                          >
                            <div className="w-1.5 h-1.5 bg-amber-500 rounded-full"></div>
                            {feat}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center gap-3 text-white font-bold group-hover:text-amber-400 transition-colors">
                      View Details{" "}
                      <FaArrowRight className="transform group-hover:translate-x-2 transition-transform" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
