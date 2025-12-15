"use client";
import { motion } from "framer-motion";
import Link from "next/link";

export default function SandAggregatesPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <section className="bg-gradient-to-br from-amber-600 to-amber-800 py-16">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold text-white mb-4"
          >
            Sand & Aggregates
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-gray-200 text-lg"
          >
            Quality sand and aggregates for concrete and masonry
          </motion.p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            {["River Sand", "M-Sand", "Crushed Stone", "Gravel"].map(
              (item, index) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white p-6 rounded-xl shadow-lg"
                >
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {item}
                  </h3>
                  <p className="text-gray-600">
                    Premium quality for construction needs.
                  </p>
                </motion.div>
              )
            )}
          </div>
          <div className="mt-8 text-center">
            <Link href="/products" className="text-gray-600 hover:text-black">
              ← Back to Products
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
