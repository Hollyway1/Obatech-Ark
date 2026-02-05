// src/pages/Home.jsx
import React from "react";
import { motion } from "framer-motion";

// Images
import SMEImage from "../assets/sme.jpg";
import MinistryImage from "../assets/ministry.jpg";
import RealEstateImage from "../assets/realestate.jpg";

// Social Icons
import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaInstagram,
} from "react-icons/fa";

export default function Home() {
  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: (i = 1) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.2, duration: 0.6 },
    }),
  };

  // ✅ SERVICES DATA
  const services = [
    {
      title: "SME Website Packages",
      description:
        "Professional websites tailored for small & medium enterprises.",
      image: SMEImage,
    },
    {
      title: "Church & Ministry Packages",
      description:
        "Spiritual websites designed to engage congregations and members.",
      image: MinistryImage,
    },
    {
      title: "Real Estate Packages",
      description:
        "Dynamic property websites with listings and virtual tour capabilities.",
      image: RealEstateImage,
    },
  ];

  // ✅ INDUSTRIES DATA
  const industries = [
    { icon: "🏢", title: "SMEs", projects: "500+ Projects Delivered" },
    {
      icon: "⛪",
      title: "Churches & Ministries",
      projects: "200+ Projects Delivered",
    },
    { icon: "🏠", title: "Real Estate", projects: "150+ Projects Delivered" },
  ];

  return (
    <div className="min-h-screen overflow-hidden">

      {/* 🌈 Premium Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0f172a] via-[#1e1b4b] to-black opacity-95"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#6366f1,transparent_70%)]"></div>

      {/* Main Wrapper */}
      <div className="relative z-10 text-gray-100">

        {/* Hero */}
        <section className="relative flex flex-col items-center justify-center text-center min-h-screen px-6 md:px-24">

          {/* Overlay */}
          <div className="absolute inset-0 bg-black/50"></div>

          {/* Content */}
          <div className="relative z-10">
            <motion.h1
              initial={{ opacity: 0, y: -50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-5xl md:text-7xl font-extrabold mb-6 text-white leading-tight"
            >
              Empowering Businesses, <br />
              Churches & Real Estate
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="text-lg md:text-2xl max-w-3xl mx-auto text-gray-200"
            >
              OBATECH ARK Technologies Limited delivers cutting-edge digital
              solutions to help your organization thrive online.
            </motion.p>

            <motion.a
              href="/services"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.6 }}
              className="mt-10 inline-block px-10 py-4 bg-brandPurple rounded-xl hover:bg-brandBlue transition text-white font-bold shadow-lg hover:scale-105"
            >
              Explore Services
            </motion.a>
          </div>
        </section>

        {/* ✅ Services Section */}
        <section className="grid md:grid-cols-3 gap-10 px-6 md:px-24 py-20">
          {services.map((service, idx) => (
            <motion.div
              key={service.title}
              className="group bg-white/25 backdrop-blur-xl rounded-2xl shadow-xl overflow-hidden border border-white/10 hover:border-brandPurple hover:scale-105 transition-all duration-300"
              variants={cardVariants}
              custom={idx}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {/* Image */}
              <div className="overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-64 object-cover group-hover:scale-110 transition duration-500"
                />
              </div>

              {/* Text */}
              <div className="p-6">
                <h2 className="font-extrabold text-2xl mb-3 text-white group-hover:text-brandPurple transition">
                  {service.title}
                </h2>

                {/* ✅ FIXED COLOR (NOT WHITE) */}
                <p className="text-indigo-200 font-semibold text-base leading-relaxed">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </section>

        {/* Industries */}
        <section className="px-6 md:px-24 py-20 text-center">
          <h2 className="text-4xl font-extrabold text-white mb-4">
            Industries We Serve
          </h2>

          <p className="text-gray-200 mb-14 text-lg">
            Specialized solutions tailored for industry needs
          </p>

          <div className="grid md:grid-cols-3 gap-10">
            {industries.map((ind) => (
              <div
                key={ind.title}
                className="group bg-white/25 backdrop-blur-xl rounded-2xl shadow-xl p-10 border border-white/10 hover:border-brandPurple hover:scale-105 transition-all duration-300"
              >
                <span className="text-6xl mb-4 block group-hover:scale-110 transition">
                  {ind.icon}
                </span>

                <h3 className="text-2xl font-extrabold text-white mb-3">
                  {ind.title}
                </h3>

                <p className="text-lg font-extrabold text-white bg-brandPurple/80 px-5 py-2 rounded-xl shadow-md inline-block">
                  {ind.projects}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-black/60 backdrop-blur-xl text-gray-200 px-6 md:px-24 py-16">
          <div className="grid md:grid-cols-4 gap-10">

            <div>
              <h3 className="font-extrabold text-xl mb-4 text-white">
                OBATECH ARK
              </h3>
              <p className="text-gray-300 leading-relaxed">
                Empowering businesses, churches, and real estate companies with
                cutting-edge digital solutions.
              </p>
            </div>

            <div>
              <h3 className="font-bold text-lg mb-4 text-white">
                Quick Links
              </h3>
              <ul className="space-y-2 text-gray-300">
                <li><a href="/" className="hover:text-brandPurple">Home</a></li>
                <li><a href="/about" className="hover:text-brandPurple">About</a></li>
                <li><a href="/services" className="hover:text-brandPurple">Services</a></li>
                <li><a href="/contact" className="hover:text-brandPurple">Contact</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-lg mb-4 text-white">
                Our Services
              </h3>
              <ul className="space-y-2 text-gray-300">
                <li>SME Websites</li>
                <li>Church & Ministry</li>
                <li>Real Estate</li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-lg mb-4 text-white">
                Contact Us
              </h3>
              <p className="font-bold text-brandPurple">
                📞 +234 916 021 4824
              </p>
            </div>

          </div>
        </footer>
      </div>
    </div>
  );
}
