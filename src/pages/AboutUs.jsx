// src/pages/AboutUs.jsx
import React from "react";
import { motion } from "framer-motion";
import TeamImage from "../assets/team.jpg";

import {
  FaShieldAlt,
  FaStar,
  FaUsers,
  FaHandshake,
} from "react-icons/fa";

export default function AboutUs() {
  const values = [
    {
      icon: <FaShieldAlt className="text-brandPurple w-6 h-6" />,
      text: "Integrity",
    },
    {
      icon: <FaStar className="text-brandBlue w-6 h-6" />,
      text: "Excellence",
    },
    {
      icon: <FaUsers className="text-brandCyan w-6 h-6" />,
      text: "Collaboration",
    },
    {
      icon: <FaHandshake className="text-green-400 w-6 h-6" />,
      text: "Reliability",
    },
  ];

  return (
    <div className="min-h-screen overflow-hidden relative text-gray-100">

      {/* 🌈 Premium Background (Same as Home) */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0f172a] via-[#1e1b4b] to-black opacity-95"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#6366f1,transparent_70%)]"></div>

      {/* Main Content */}
      <div className="relative z-10 px-6 md:px-24 py-20 space-y-20">

        {/* Hero Intro */}
        <section className="text-center max-w-4xl mx-auto space-y-6">
          <motion.h1
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-6xl font-extrabold text-white"
          >
            About OBATECH ARK
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-lg md:text-xl text-gray-200"
          >
            A leader in digital solutions for forward-thinking organizations
            across Nigeria and beyond.
          </motion.p>
        </section>

        {/* Company Overview */}
        <section className="grid md:grid-cols-2 gap-12 items-center">

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="overflow-hidden rounded-2xl shadow-xl border border-white/10"
          >
            <img
              src={TeamImage}
              alt="Team"
              className="w-full h-full object-cover hover:scale-110 transition duration-700"
            />
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6 bg-white/10 backdrop-blur-xl p-10 rounded-2xl shadow-xl border border-white/10"
          >
            <h2 className="text-3xl font-extrabold text-white">
              Company Overview
            </h2>

            <p className="text-indigo-200 leading-relaxed font-medium">
              OBATECH ARK Technologies Limited is a premier digital solutions
              provider specializing in transformative online experiences for
              SMEs, Churches & Ministries, and Real Estate companies.
            </p>

            <p className="text-gray-200 leading-relaxed">
              Founded with a vision to bridge the digital divide, we combine
              technical expertise with strategic insight to help organizations
              establish a powerful online presence that drives growth and
              engagement.
            </p>
          </motion.div>
        </section>

        {/* Vision & Mission */}
        <section className="grid md:grid-cols-2 gap-10">

          {/* Vision */}
          <motion.div
            whileHover={{ scale: 1.03 }}
            className="bg-white/15 backdrop-blur-xl p-10 rounded-2xl shadow-xl border border-white/10 transition"
          >
            <h2 className="text-2xl font-extrabold text-white mb-4">
              Our Vision
            </h2>
            <p className="text-gray-200 leading-relaxed">
              To be Africa's leading digital transformation partner, empowering
              organizations of all sizes to thrive in the digital economy.
            </p>
          </motion.div>

          {/* Mission */}
          <motion.div
            whileHover={{ scale: 1.03 }}
            className="bg-white/15 backdrop-blur-xl p-10 rounded-2xl shadow-xl border border-white/10 transition"
          >
            <h2 className="text-2xl font-extrabold text-white mb-4">
              Our Mission
            </h2>
            <p className="text-gray-200 leading-relaxed">
              To deliver exceptional digital solutions that enhance operational
              efficiency, improve customer engagement, and drive sustainable
              growth for our clients.
            </p>
          </motion.div>
        </section>

        {/* Core Values */}
        <section className="text-center space-y-10">

          <h2 className="text-4xl font-extrabold text-white">
            Core Values
          </h2>

          <p className="text-gray-200 max-w-2xl mx-auto">
            Our principles guide everything we do, ensuring quality delivery and
            strong partnerships.
          </p>

          {/* Values Cards */}
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8">
            {values.map((item) => (
              <motion.div
                key={item.text}
                whileHover={{ scale: 1.08 }}
                className="bg-white/15 backdrop-blur-xl rounded-2xl shadow-xl p-8 flex flex-col items-center space-y-4 border border-white/10 hover:border-brandPurple transition-all"
              >
                <div className="p-4 rounded-full bg-black/30">
                  {item.icon}
                </div>

                <h3 className="text-xl font-bold text-white">
                  {item.text}
                </h3>
              </motion.div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}
