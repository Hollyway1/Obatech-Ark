// src/pages/Services.jsx
import React from "react";
import { motion } from "framer-motion";

import SMEImage from "../assets/sme.jpg";
import ProjectImage from "../assets/project.jpg";
import ITrainingImage from "../assets/itraining.jpg";

export default function Services() {
  const services = [
    {
      title: "SME Website Packages",
      description:
        "Professional websites tailored for SMEs to establish a strong online presence and attract customers.",
      image: SMEImage,
    },
    {
      title: "Project Management Packages",
      description:
        "Web solutions designed for efficient project planning, tracking, and team collaboration.",
      image: ProjectImage,
    },
    {
      title: "i-Training Packages",
      description:
        "Interactive online training platforms for skill development, e-learning, and digital education.",
      image: ITrainingImage,
    },
  ];

  const additionalServices = [
    {
      icon: "📈",
      title: "Digital Marketing",
      description:
        "SEO optimization, social media management, and high-converting advertising campaigns.",
    },
    {
      icon: "🎨",
      title: "Brand Identity",
      description:
        "Professional logo design, brand guidelines, and complete visual identity development.",
    },
    {
      icon: "🔧",
      title: "Maintenance & Support",
      description:
        "Ongoing updates, performance monitoring, security protection, and technical support.",
    },
  ];

  return (
    <div className="min-h-screen relative overflow-hidden text-gray-100">

      {/* 🌈 Premium Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0f172a] via-[#1e1b4b] to-black opacity-95"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#6366f1,transparent_70%)]"></div>

      {/* Main Content */}
      <div className="relative z-10 px-6 md:px-24 py-20 space-y-24">

        {/* Hero Title */}
        <section className="text-center max-w-4xl mx-auto space-y-6">
          <motion.h1
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-6xl font-extrabold text-white"
          >
            Our Services
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-lg md:text-xl text-gray-200"
          >
            We deliver premium digital solutions designed to help businesses,
            organizations, and institutions grow with confidence.
          </motion.p>
        </section>

        {/* Main Services Cards */}
        <section className="grid md:grid-cols-3 gap-10">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2, duration: 0.7 }}
              whileHover={{ scale: 1.05 }}
              className="bg-white/10 backdrop-blur-xl rounded-2xl shadow-xl overflow-hidden border border-white/10 hover:border-brandPurple transition-all"
            >
              {/* Image */}
              <div className="overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-60 object-cover hover:scale-110 transition duration-700"
                />
              </div>

              {/* Text */}
              <div className="p-8 space-y-4">
                <h2 className="text-2xl font-extrabold text-white">
                  {service.title}
                </h2>

                <p className="text-gray-200 leading-relaxed">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </section>

        {/* Additional Services */}
        <section className="space-y-14">

          {/* Section Header */}
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <h2 className="text-4xl font-extrabold text-white">
              Additional Services
            </h2>

            <p className="text-lg text-gray-200">
              Beyond websites, we provide full digital support services to
              strengthen your brand and ensure long-term success.
            </p>
          </div>

          {/* Additional Services Cards */}
          <div className="grid md:grid-cols-3 gap-10">
            {additionalServices.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2, duration: 0.7 }}
                whileHover={{ scale: 1.08 }}
                className="bg-white/10 backdrop-blur-xl rounded-2xl shadow-xl p-10 text-center border border-white/10 hover:border-brandBlue transition-all"
              >
                <div className="text-6xl mb-6">{item.icon}</div>

                <h3 className="text-2xl font-bold text-white mb-3">
                  {item.title}
                </h3>

                <p className="text-gray-200 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="text-center bg-gradient-to-r from-brandPurple/40 to-brandBlue/30 backdrop-blur-xl border border-white/10 rounded-2xl shadow-xl p-14 space-y-6">
          <h2 className="text-4xl font-extrabold text-white">
            Need a Custom Solution?
          </h2>

          <p className="text-gray-200 max-w-2xl mx-auto text-lg leading-relaxed">
            We specialize in creating bespoke digital solutions tailored to your
            unique business requirements. Let’s build something powerful
            together.
          </p>

          <a
            href="/contact"
            className="inline-block px-10 py-4 bg-brandPurple text-white font-semibold rounded-xl shadow-lg hover:bg-brandBlue transition-all duration-300"
          >
            Discuss Your Project
          </a>
        </section>
      </div>
    </div>
  );
}
