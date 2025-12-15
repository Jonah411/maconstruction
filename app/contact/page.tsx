"use client";
import { motion } from "framer-motion";
import { useState } from "react";
import {
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
  FaPaperPlane,
} from "react-icons/fa";

export default function ContactPage() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      alert("Message Sent Successfully!");
      setSubmitting(false);
      setFormState({ name: "", email: "", phone: "", message: "" });
    }, 1500);
  };

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-black py-20 px-6 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-6xl font-bold text-white mb-4 relative z-10"
        >
          Get In Touch
        </motion.h1>
        <p className="text-gray-400 text-lg relative z-10 max-w-2xl mx-auto">
          We’d love to hear about your project. Our team is ready to answer all
          your questions.
        </p>
      </section>

      {/* Split Layout: Info & Form */}
      <section className="max-w-7xl mx-auto px-6 py-16 -mt-10 relative z-20">
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col lg:flex-row">
          {/* Left: Contact Info (Dark) */}
          <div className="lg:w-2/5 bg-[#1a1a1a] p-10 text-white relative flex flex-col justify-between">
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-600 rounded-bl-full opacity-20"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-gray-700 rounded-tr-full opacity-20"></div>

            <div>
              <h2 className="text-3xl font-bold mb-8">Contact Information</h2>
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gray-800 rounded-lg flex items-center justify-center text-amber-500 shrink-0">
                    <FaPhone size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">Call Us</h3>
                    <p className="text-gray-400 mt-1">+91 9876543210</p>
                    <p className="text-gray-400">+91 9876543211</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gray-800 rounded-lg flex items-center justify-center text-amber-500 shrink-0">
                    <FaEnvelope size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">Email Us</h3>
                    <p className="text-gray-400 mt-1">
                      info@maconstructions.com
                    </p>
                    <p className="text-gray-400">support@maconstructions.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gray-800 rounded-lg flex items-center justify-center text-amber-500 shrink-0">
                    <FaMapMarkerAlt size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">Visit Us</h3>
                    <p className="text-gray-400 mt-1">
                      123 Construction Avenue,
                      <br />
                      Industrial Estate, City - 500001
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12">
              <h3 className="font-bold text-lg mb-4">Follow Us</h3>
              <div className="flex gap-4">
                {/* Social Placeholders */}
                <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-amber-600 transition-colors cursor-pointer">
                  FB
                </div>
                <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-amber-600 transition-colors cursor-pointer">
                  TW
                </div>
                <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-amber-600 transition-colors cursor-pointer">
                  IN
                </div>
              </div>
            </div>
          </div>

          {/* Right: Form (Light) */}
          <div className="lg:w-3/5 p-10 lg:p-16 bg-white">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              Send us a Message
            </h2>
            <p className="text-gray-500 mb-10">
              Feel free to ask for a quote or a consultation.
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="relative">
                  <label className="text-sm font-bold text-gray-700 mb-2 block uppercase tracking-wide">
                    Name
                  </label>
                  <input
                    type="text"
                    className="w-full bg-gray-50 border-b-2 border-gray-200 p-4 focus:outline-none focus:border-amber-600 transition-colors"
                    placeholder="John Doe"
                    value={formState.name}
                    onChange={(e) =>
                      setFormState({ ...formState, name: e.target.value })
                    }
                    required
                  />
                </div>
                <div className="relative">
                  <label className="text-sm font-bold text-gray-700 mb-2 block uppercase tracking-wide">
                    Phone
                  </label>
                  <input
                    type="tel"
                    className="w-full bg-gray-50 border-b-2 border-gray-200 p-4 focus:outline-none focus:border-amber-600 transition-colors"
                    placeholder="+91..."
                    value={formState.phone}
                    onChange={(e) =>
                      setFormState({ ...formState, phone: e.target.value })
                    }
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-bold text-gray-700 mb-2 block uppercase tracking-wide">
                  Email
                </label>
                <input
                  type="email"
                  className="w-full bg-gray-50 border-b-2 border-gray-200 p-4 focus:outline-none focus:border-amber-600 transition-colors"
                  placeholder="john@example.com"
                  value={formState.email}
                  onChange={(e) =>
                    setFormState({ ...formState, email: e.target.value })
                  }
                  required
                />
              </div>

              <div>
                <label className="text-sm font-bold text-gray-700 mb-2 block uppercase tracking-wide">
                  Message
                </label>
                <textarea
                  className="w-full bg-gray-50 border-b-2 border-gray-200 p-4 focus:outline-none focus:border-amber-600 transition-colors h-32 resize-none"
                  placeholder="Tell us about your project..."
                  value={formState.message}
                  onChange={(e) =>
                    setFormState({ ...formState, message: e.target.value })
                  }
                  required
                ></textarea>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                disabled={submitting}
                className="w-full bg-black text-white font-bold py-5 rounded-lg flex items-center justify-center gap-3 hover:bg-gray-900 transition-all shadow-xl"
              >
                {submitting ? "Sending..." : "Send Message"}
                {!submitting && <FaPaperPlane />}
              </motion.button>
            </form>
          </div>
        </div>
      </section>

      {/* Additional Map Section */}
      <section className="h-[400px] w-full mt-10 grayscale hover:grayscale-0 transition-all duration-700">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15551.849319808405!2d80.20155575!3d13.0474665!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5266408253a611%3A0xc3e387c126d40c6c!2sChennai%2C%20Tamil%20Nadu%2C%20India!5e0!3m2!1sen!2sus"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen={true}
          loading="lazy"
        ></iframe>
      </section>
    </main>
  );
}
