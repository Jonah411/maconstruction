"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { FaHardHat, FaHandshake, FaLightbulb, FaAward } from "react-icons/fa";

export default function AboutPage() {
  const stats = [
    { label: "Years Experience", value: "15+" },
    { label: "Projects Completed", value: "500+" },
    { label: "Happy Clients", value: "1000+" },
    { label: "Team Members", value: "50+" },
  ];

  const values = [
    {
      icon: FaHardHat,
      title: "Safety First",
      desc: "We prioritize the safety of our team and clients above all else, adhering to strict protocols.",
    },
    {
      icon: FaHandshake,
      title: "Integrity",
      desc: "Transparent dealings and honest communication form the bedrock of our client relationships.",
    },
    {
      icon: FaLightbulb,
      title: "Innovation",
      desc: "Adopting the latest construction technologies to deliver smarter, faster, and better results.",
    },
    {
      icon: FaAward,
      title: "Quality",
      desc: "We never compromise on materials or craftsmanship. Excellence is our standard.",
    },
  ];

  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/hero-bg.png" // Using existing asset or generic
            alt="Construction Site"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/70" />
        </div>

        <div className="relative z-10 text-center max-w-4xl px-6">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="block text-amber-500 font-bold tracking-widest uppercase mb-4"
          >
            Who We Are
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold text-white mb-6"
          >
            Building Legacies, <br /> Not Just Structures.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto"
          >
            MA Constructions has been at the forefront of the industry for over
            a decade, transforming visions into concrete reality with precision
            and passion.
          </motion.p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-amber-600 relative z-20 -mt-16 mx-4 md:mx-12 rounded-xl shadow-2xl">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
          {stats.map((stat, idx) => (
            <div key={idx} className="border-r last:border-0 border-white/20">
              <div className="text-4xl md:text-5xl font-bold mb-2">
                {stat.value}
              </div>
              <div className="text-white/80 text-sm font-medium uppercase tracking-wider">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 px-6 md:px-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-16 items-center">
          <div className="md:w-1/2">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Story</h2>
            <div className="w-20 h-1.5 bg-amber-600 mb-8 rounded-full" />
            <div className="space-y-6 text-gray-600 leading-relaxed text-lg">
              <p>
                Founded in 2010, MA Constructions began as a humble supplier of
                raw materials. Driven by a vision to revolutionize the local
                construction landscape, we quickly expanded into project
                management and full-scale development.
              </p>
              <p>
                Today, we stand as a pillar of trust in the community, known for
                completing complex engineering challenges and delivering luxury
                spaces that stand the test of time.
              </p>
            </div>
          </div>
          <div className="md:w-1/2 relative">
            <div className="absolute top-4 left-4 w-full h-full border-2 border-amber-600 rounded-lg -z-10 transform translate-x-4 translate-y-4"></div>
            <div className="relative rounded-lg overflow-hidden shadow-2xl">
              <Image
                src="/images/journey-team.png"
                alt="Our Team"
                width={600}
                height={400}
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900">
              Our Core Values
            </h2>
            <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
              The principles that guide every brick we lay and every decision we
              make.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((val, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -10 }}
                className="bg-white p-8 rounded-xl shadow-lg border border-gray-100 hover:border-amber-500/50 transition-all"
              >
                <div className="w-14 h-14 bg-amber-100 rounded-full flex items-center justify-center text-amber-600 mb-6 text-2xl">
                  <val.icon />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {val.title}
                </h3>
                <p className="text-gray-600 text-sm">{val.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
