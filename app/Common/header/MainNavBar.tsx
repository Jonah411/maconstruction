"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { FaBars, FaTimes, FaChevronDown } from "react-icons/fa";
import Image from "next/image";

const MainNavBar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isProductsOpen, setIsProductsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "Home", href: "/" },
    { name: "Products", href: "/products", hasSubmenu: true },
    { name: "About", href: "/about" },
    { name: "Gallery", href: "/gallery" },
    { name: "Contact", href: "/contact" },
  ];

  const productSubItems = [
    { name: "Cement", href: "/products/cement" },
    { name: "Steel", href: "/products/steel" },
    { name: "Bricks", href: "/products/bricks" },
    { name: "Sand & Aggregates", href: "/products/sand-aggregates" },
    { name: "Tiles & Flooring", href: "/products/tiles-flooring" },
  ];

  return (
    <nav
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-white shadow-md py-2" : "bg-white py-4"
      }`}
    >
      <div className="w-full px-6 md:px-12 lg:px-16">
        <div className="flex justify-between items-center">
          {/* Logo Brand */}
          <Link href="/" className="flex items-center gap-2 group">
            {/* Using the logo icon we cropped earlier */}
            <div className="relative w-10 h-10 overflow-hidden rounded bg-black">
              <Image
                src="/images/logo.jpg"
                alt="MA Logo"
                fill
                className="object-cover object-top scale-150 mt-1"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold text-black leading-none tracking-tight group-hover:text-amber-600 transition-colors">
                MA <span className="font-light">Constructions</span>
              </span>
              <span className="text-[10px] text-gray-500 tracking-[0.2em] font-medium uppercase">
                Build Your Dream
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <div
                key={item.name}
                className="relative"
                onMouseEnter={() => item.hasSubmenu && setIsProductsOpen(true)}
                onMouseLeave={() => item.hasSubmenu && setIsProductsOpen(false)}
              >
                <Link
                  href={item.href}
                  className={`relative text-sm font-bold uppercase tracking-wide py-2 transition-colors duration-300 flex items-center gap-1 ${
                    pathname === item.href
                      ? "text-amber-600"
                      : "text-gray-800 hover:text-amber-600"
                  }`}
                >
                  {item.name}
                  {item.hasSubmenu && (
                    <FaChevronDown
                      size={10}
                      className={`transition-transform duration-300 ${
                        isProductsOpen ? "rotate-180" : ""
                      }`}
                    />
                  )}
                  {/* Underline Effect */}
                  {pathname === item.href && (
                    <motion.div
                      layoutId="underline"
                      className="absolute left-0 right-0 bottom-0 h-0.5 bg-amber-600"
                    />
                  )}
                </Link>

                {/* Desktop Dropdown */}
                {item.hasSubmenu && (
                  <AnimatePresence>
                    {isProductsOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 20 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full left-0 mt-2 w-56 bg-white rounded-lg shadow-xl border-t-2 border-amber-600 overflow-hidden py-2"
                      >
                        {productSubItems.map((subItem) => (
                          <Link
                            key={subItem.name}
                            href={subItem.href}
                            className="block px-6 py-3 text-sm text-gray-700 hover:bg-amber-50 hover:text-amber-600 transition-colors font-medium border-l-2 border-transparent hover:border-amber-600"
                          >
                            {subItem.name}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}
              </div>
            ))}

            {/* Quote Button */}
            <Link
              href="/contact"
              className="ml-4 bg-black text-white px-5 py-2.5 rounded font-bold text-xs uppercase tracking-wider hover:bg-amber-600 transition-colors shadow-lg hover:shadow-xl"
            >
              Get Quote
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-gray-800 focus:outline-none p-2 border border-gray-200 rounded hover:bg-gray-50"
          >
            {isOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-white border-t border-gray-100 overflow-hidden"
          >
            <div className="flex flex-col p-6 space-y-4">
              {navItems.map((item) => (
                <div key={item.name}>
                  {/* Normal Link or Submenu Toggle */}
                  {item.hasSubmenu ? (
                    <div>
                      <button
                        onClick={() => setIsProductsOpen(!isProductsOpen)}
                        className="flex justify-between items-center w-full text-left font-bold text-gray-800 py-2"
                      >
                        {item.name}
                        <FaChevronDown
                          className={`transition-transform ${
                            isProductsOpen ? "rotate-180 text-amber-600" : ""
                          }`}
                          size={12}
                        />
                      </button>
                      <AnimatePresence>
                        {isProductsOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="pl-4 border-l-2 border-amber-100 mt-2 space-y-2 overflow-hidden"
                          >
                            {productSubItems.map((subItem) => (
                              <Link
                                key={subItem.name}
                                href={subItem.href}
                                onClick={() => setIsOpen(false)}
                                className="block text-sm text-gray-500 hover:text-amber-600 py-1"
                              >
                                {subItem.name}
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : (
                    <Link
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className={`block font-bold py-2 ${
                        pathname === item.href
                          ? "text-amber-600"
                          : "text-gray-800"
                      }`}
                    >
                      {item.name}
                    </Link>
                  )}
                </div>
              ))}
              <Link
                href="/contact"
                onClick={() => setIsOpen(false)}
                className="block text-center bg-amber-600 text-white font-bold py-3 rounded mt-4"
              >
                GET A QUOTE
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default MainNavBar;
