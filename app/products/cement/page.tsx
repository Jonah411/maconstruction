"use client";
import { motion } from "framer-motion";
import Link from "next/link";

export default function CementPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <section className="bg-gradient-to-br from-gray-600 to-gray-800 py-16">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold text-white mb-4"
          >
            Cement
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-gray-200 text-lg"
          >
            Premium quality cement for all construction needs
          </motion.p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            {["OPC 53 Grade", "OPC 43 Grade", "PPC Cement", "White Cement"].map(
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
                    High-quality cement for durable construction.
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
