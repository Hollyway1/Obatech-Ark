// src/pages/Home.jsx
import React from "react";
import { motion } from "framer-motion";

// Images
import SMEImage from "../assets/sme.jpg";
import MinistryImage from "../assets/ministry.jpg";
import RealEstateImage from "../assets/realestate.jpg";

// Social Icons
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram } from "react-icons/fa";

export default function Home() {
  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: (i = 1) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.2, duration: 0.6 },
    }),
  };

  const services = [
    {
      title: "SME Website Packages",
      description: "Professional websites tailored for small & medium enterprises.",
      image: SMEImage,
    },
    {
      title: "Church & Ministry Packages",
      description: "Spiritual websites designed to engage congregations and members.",
      image: MinistryImage,
    },
    {
      title: "Real Estate Packages",
      description: "Dynamic property websites with listings and virtual tour capabilities.",
      image: RealEstateImage,
    },
  ];

  const industries = [
    { icon: "🏢", title: "SMEs", projects: "500+ Projects Delivered" },
    { icon: "⛪", title: "Churches & Ministries", projects: "200+ Projects Delivered" },
    { icon: "🏠", title: "Real Estate", projects: "150+ Projects Delivered" },
  ];

  return (
    <div className="min-h-screen bg-gradient-light dark:bg-gradient-dark text-gray-900 dark:text-gray-100 transition-all duration-500">

      {/* Hero */}
      <section className="flex flex-col items-center justify-center text-center min-h-screen px-4 md:px-24">
        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-6xl font-extrabold mb-6 text-white"
        >
          Empowering Businesses, Churches & Real Estate
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-xl md:text-2xl max-w-3xl mx-auto text-white"
        >
          OBATECH ARK Technologies Limited delivers cutting-edge digital solutions to help your organization thrive online.
        </motion.p>

        <motion.a
          href="/services"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="mt-8 px-8 py-3 bg-brandPurple rounded-lg hover:bg-brandBlue transition text-white font-semibold"
        >
          Explore Services
        </motion.a>
      </section>

      {/* Services */}
      <section className="grid md:grid-cols-3 gap-8 px-4 md:px-24 py-16">
        {services.map((service, idx) => (
          <motion.div
            key={service.title}
            className="bg-white dark:bg-gray-900 rounded-lg shadow-lg overflow-hidden hover:scale-105 transform transition-all duration-300"
            variants={cardVariants}
            custom={idx}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <img
              src={service.image}
              alt={service.title}
              className="w-full h-64 object-cover"
            />
            <div className="p-6">
              <h2 className="font-bold text-2xl mb-2">{service.title}</h2>
              <p>{service.description}</p>
            </div>
          </motion.div>
        ))}
      </section>

      {/* Industries / Stats */}
      <section className="px-4 md:px-24 py-16 space-y-12 text-center">
        <h2 className="text-3xl font-bold mb-6">Industries We Serve</h2>
        <p className="mb-12">Specialized solutions tailored for specific industry needs</p>

        <div className="grid md:grid-cols-3 gap-8">
          {industries.map((ind) => (
            <div key={ind.title} className="bg-white dark:bg-gray-900 rounded-lg shadow-lg p-6 flex flex-col items-center hover:scale-105 transform transition-all duration-300">
              <span className="text-5xl mb-4">{ind.icon}</span>
              <h3 className="text-xl font-bold mb-2">{ind.title}</h3>
              <p>{ind.projects}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose OBATECH ARK */}
      <section className="px-4 md:px-24 py-16 space-y-12 text-center">
        <h2 className="text-3xl font-bold mb-6">Why Choose OBATECH ARK</h2>
        <p className="mb-12">We combine technical expertise with strategic insight to deliver exceptional results</p>

        <div className="grid md:grid-cols-3 gap-8 text-left">
          <div className="bg-white dark:bg-gray-900 rounded-lg shadow-lg p-6 hover:scale-105 transform transition-all duration-300">
            <h3 className="font-bold text-xl mb-2">Client-Centric Approach</h3>
            <p>We prioritize your business goals and work collaboratively to achieve them.</p>
          </div>
          <div className="bg-white dark:bg-gray-900 rounded-lg shadow-lg p-6 hover:scale-105 transform transition-all duration-300">
            <h3 className="font-bold text-xl mb-2">Reliable Support</h3>
            <p>Round-the-clock maintenance and support to ensure your website always performs optimally.</p>
          </div>
          <div className="bg-white dark:bg-gray-900 rounded-lg shadow-lg p-6 hover:scale-105 transform transition-all duration-300">
            <h3 className="font-bold text-xl mb-2">Fast Delivery</h3>
            <p>Efficient development process without compromising on quality or functionality.</p>
          </div>
        </div>

        <motion.a
          href="/contact"
          className="inline-block mt-12 px-8 py-3 bg-brandPurple rounded-lg hover:bg-brandBlue transition text-white font-semibold"
        >
          Start Conversation on WhatsApp
        </motion.a>
      </section>

      {/* Additional Services */}
      <section className="px-4 md:px-24 py-16 space-y-8 text-center">
        <h2 className="text-3xl font-bold">Additional Services</h2>
        <p>Comprehensive digital support beyond website development</p>

        <div className="grid md:grid-cols-3 gap-8 text-left">
          <div className="bg-white dark:bg-gray-900 rounded-lg shadow-lg p-6 hover:scale-105 transform transition-all duration-300 flex items-start gap-4">
            <span className="text-3xl">📈</span>
            <div>
              <h3 className="font-bold text-xl mb-2">Digital Marketing</h3>
              <p>SEO, social media management, and online advertising campaigns</p>
            </div>
          </div>
          <div className="bg-white dark:bg-gray-900 rounded-lg shadow-lg p-6 hover:scale-105 transform transition-all duration-300 flex items-start gap-4">
            <span className="text-3xl">🎨</span>
            <div>
              <h3 className="font-bold text-xl mb-2">Brand Identity</h3>
              <p>Logo design, brand guidelines, and visual identity development</p>
            </div>
          </div>
          <div className="bg-white dark:bg-gray-900 rounded-lg shadow-lg p-6 hover:scale-105 transform transition-all duration-300 flex items-start gap-4">
            <span className="text-3xl">🔧</span>
            <div>
              <h3 className="font-bold text-xl mb-2">Maintenance & Support</h3>
              <p>Regular updates, security monitoring, and technical support</p>
            </div>
          </div>
        </div>

        <p className="mt-8">Need a Custom Solution? We specialize in creating bespoke digital solutions tailored to your specific requirements.</p>
        <motion.a
          href="/contact"
          className="inline-block mt-4 px-8 py-3 bg-brandPurple rounded-lg hover:bg-brandBlue transition text-white font-semibold"
        >
          Discuss Your Project
        </motion.a>
      </section>

      {/* Footer */}
      <footer className="bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100 px-6 md:px-24 py-12 space-y-8">
        <div className="grid md:grid-cols-4 gap-8">

          {/* About */}
          <div>
            <h3 className="font-bold text-lg mb-4">OBATECH ARK</h3>
            <p className="text-gray-700 dark:text-gray-300">
              Empowering businesses, churches, and real estate companies with cutting-edge digital solutions.
            </p>
            <div className="flex gap-4 mt-4">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 transition transform hover:scale-110">
                <FaFacebookF size={20} />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition transform hover:scale-110">
                <FaTwitter size={20} />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-blue-700 transition transform hover:scale-110">
                <FaLinkedinIn size={20} />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-pink-500 transition transform hover:scale-110">
                <FaInstagram size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="/" className="hover:text-purple-600 transition">Home</a></li>
              <li><a href="/about" className="hover:text-purple-600 transition">About Us</a></li>
              <li><a href="/services" className="hover:text-purple-600 transition">Services</a></li>
              <li><a href="/pricing" className="hover:text-purple-600 transition">Pricing</a></li>
              <li><a href="/ceo-profile" className="hover:text-purple-600 transition">CEO Profile</a></li>
              <li><a href="/contact" className="hover:text-purple-600 transition">Contact</a></li>
            </ul>
          </div>

          {/* Our Services */}
          <div>
            <h3 className="font-bold text-lg mb-4">Our Services</h3>
            <ul className="space-y-2">
              <li>SME Websites</li>
              <li>Church & Ministry</li>
              <li>Real Estate</li>
              <li>E-commerce</li>
              <li>Digital Marketing</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-bold text-lg mb-4">Contact Us</h3>
            <p>📞 +234 916 021 4824</p>
            <p>Monday - Friday: 9am - 6pm</p>
            <p>Saturday: 10am - 4pm</p>
          </div>
        </div>

        <div className="text-center pt-8 text-gray-600 dark:text-gray-400 border-t border-gray-300 dark:border-gray-700">
          &copy; 2026 OBATECH ARK Technologies Limited. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
