"use client";
import React from "react";
import {
  FaPhone,
  FaEnvelope,
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";
import { motion } from "framer-motion";

const MainHeader = () => {
  return (
    <div className="bg-[#1a1a1a] text-white py-2 text-sm border-b border-gray-800 hidden md:block">
      <div className="w-full px-6 md:px-12 lg:px-16">
        <div className="flex justify-between items-center">
          {/* Left: Contact Info */}
          <div className="flex items-center gap-6">
            <a
              href="tel:+919876543210"
              className="flex items-center gap-2 hover:text-amber-500 transition-colors duration-300"
            >
              <FaPhone className="text-amber-600 text-xs" />
              <span className="font-medium tracking-wide font-sans">
                +91 98765 43210
              </span>
            </a>
            <div className="w-px h-3 bg-gray-700"></div>
            <a
              href="mailto:info@maconstructions.com"
              className="flex items-center gap-2 hover:text-amber-500 transition-colors duration-300"
            >
              <FaEnvelope className="text-amber-600 text-xs" />
              <span className="font-medium tracking-wide font-sans">
                info@maconstructions.com
              </span>
            </a>
          </div>

          {/* Right: Socials & Extras */}
          <div className="flex items-center gap-4">
            <span className="text-gray-500 text-xs font-medium uppercase tracking-wider">
              Follow Us
            </span>
            <div className="flex gap-3">
              {[
                { icon: FaFacebookF, href: "#" },
                { icon: FaTwitter, href: "#" },
                { icon: FaInstagram, href: "#" },
                { icon: FaLinkedinIn, href: "#" },
              ].map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  whileHover={{ y: -2 }}
                  className="w-6 h-6 rounded bg-gray-800 flex items-center justify-center hover:bg-amber-600 hover:text-white transition-all duration-300 text-xs text-gray-400 border border-gray-700 hover:border-amber-500"
                >
                  <social.icon />
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MainHeader;
