// src/pages/Contact.jsx
import React from "react";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
  FaHeadset,
} from "react-icons/fa";

export default function Contact() {
  return (
    <div className="min-h-screen relative overflow-hidden text-gray-100">

      {/* 🌈 Premium Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0f172a] via-[#1e1b4b] to-black opacity-95"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#6366f1,transparent_70%)]"></div>

      {/* Main Content */}
      <div className="relative z-10 px-6 md:px-24 py-20 space-y-20">

        {/* Page Title */}
        <section className="text-center max-w-4xl mx-auto space-y-5">
          <h1 className="text-5xl md:text-6xl font-extrabold text-white">
            Get In Touch
          </h1>
          <p className="text-lg md:text-xl text-gray-200">
            Ready to start your digital transformation journey? We’re here to
            help you build something powerful.
          </p>
        </section>

        {/* Contact Info + Form */}
        <section className="grid md:grid-cols-2 gap-12">

          {/* Contact Info Card */}
          <div className="space-y-8 bg-white/10 backdrop-blur-xl border border-white/10 rounded-2xl shadow-xl p-10 hover:border-brandPurple transition-all">

            <h2 className="text-3xl font-extrabold text-white">
              Contact Information
            </h2>

            <div className="space-y-4 text-gray-200 text-lg">
              <p className="flex items-center gap-3">
                <FaPhoneAlt className="text-brandPurple w-5 h-5" />
                +234 916 021 4824
              </p>

              <p className="flex items-center gap-3">
                <FaEnvelope className="text-brandBlue w-5 h-5" />
                info@obatechark.com
              </p>

              <p className="flex items-center gap-3">
                <FaMapMarkerAlt className="text-green-400 w-5 h-5" />
                Abeokuta, Nigeria
              </p>
            </div>

            {/* Working Hours */}
            <div className="space-y-3 pt-6 border-t border-white/10">
              <h3 className="text-2xl font-bold text-white">
                Working Hours
              </h3>

              <p className="flex items-center gap-3 text-gray-200">
                <FaClock className="text-yellow-400 w-5 h-5" />
                Mon - Fri: 9am - 6pm
              </p>

              <p className="flex items-center gap-3 text-gray-200">
                <FaClock className="text-yellow-400 w-5 h-5" />
                Sat: 10am - 4pm
              </p>
            </div>

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/2349160214824"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block w-full text-center px-8 py-4 bg-green-500 hover:bg-green-600 text-white font-bold rounded-xl shadow-lg transition-all hover:scale-105"
            >
              Quick Chat on WhatsApp
            </a>
          </div>

          {/* Contact Form */}
          <form
            className="bg-white/10 backdrop-blur-xl border border-white/10 rounded-2xl shadow-xl p-10 space-y-5 hover:border-brandBlue transition-all"
            onSubmit={(e) => {
              e.preventDefault();

              const name = e.target.name.value;
              const email = e.target.email.value;
              const phone = e.target.phone.value;
              const service = e.target.service.value;
              const message = e.target.message.value;

              window.open(
                `https://wa.me/2349160214824?text=Hi, I'm ${name}. Email: ${email}, Phone: ${phone}. Service: ${service}. Message: ${message}`,
                "_blank"
              );
            }}
          >
            <h2 className="text-3xl font-extrabold text-white">
              Send Us a Message
            </h2>

            {/* Inputs */}
            <input
              name="name"
              placeholder="Full Name *"
              className="w-full p-4 rounded-xl bg-black/30 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:border-brandPurple"
              required
            />

            <input
              name="email"
              type="email"
              placeholder="Email Address *"
              className="w-full p-4 rounded-xl bg-black/30 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:border-brandPurple"
              required
            />

            <input
              name="phone"
              placeholder="Phone Number *"
              className="w-full p-4 rounded-xl bg-black/30 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:border-brandPurple"
              required
            />

            <select
              name="service"
              className="w-full p-4 rounded-xl bg-black/30 border border-white/10 text-gray-200 focus:outline-none focus:border-brandPurple"
              required
            >
              <option value="">Service Interested In *</option>
              <option value="SME Website">SME Website</option>
              <option value="Church & Ministry Website">
                Church & Ministry Website
              </option>
              <option value="Real Estate Website">Real Estate Website</option>
              <option value="Digital Marketing">Digital Marketing</option>
              <option value="Custom Solution">Custom Solution</option>
            </select>

            <textarea
              name="message"
              placeholder="Your Message *"
              rows="5"
              className="w-full p-4 rounded-xl bg-black/30 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:border-brandPurple"
              required
            />

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-4 bg-brandPurple hover:bg-brandBlue text-white font-bold rounded-xl shadow-lg transition-all hover:scale-105"
            >
              Send Message via WhatsApp
            </button>

            <p className="text-sm text-gray-400 text-center">
              After submitting, you’ll be redirected to WhatsApp instantly.
            </p>
          </form>
        </section>

        {/* Location + Quick Response */}
        <section className="text-center max-w-4xl mx-auto space-y-10 bg-white/10 backdrop-blur-xl border border-white/10 rounded-2xl shadow-xl p-12">

          <h2 className="text-3xl font-extrabold flex items-center justify-center gap-3 text-white">
            <FaMapMarkerAlt className="text-green-400 w-6 h-6" />
            Our Location
          </h2>

          <p className="text-gray-200 text-lg">
            Based in Abeokuta, Nigeria • Serving clients nationwide and beyond.
          </p>

          <h3 className="text-2xl font-bold flex items-center justify-center gap-3 text-white">
            <FaHeadset className="text-brandPurple w-6 h-6" />
            Quick Response Guarantee
          </h3>

          <p className="text-gray-200">
            We respond to all inquiries within 24 hours. For urgent matters,
            WhatsApp gives you the fastest reply.
          </p>

          <p className="text-xl font-bold flex items-center justify-center gap-3 text-indigo-200">
            <FaPhoneAlt className="text-brandBlue w-6 h-6" />
            Call Now: +234 916 021 4824
          </p>
        </section>
      </div>
    </div>
  );
}
