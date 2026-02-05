// src/pages/Contact.jsx
import React from "react";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaClock, FaHeadset } from "react-icons/fa";

export default function Contact() {
  return (
    <div className="min-h-screen bg-gradient-light dark:bg-gradient-dark text-gray-900 dark:text-gray-100 px-8 md:px-24 py-12 space-y-16">

      {/* Page Title */}
      <section className="text-center space-y-4">
        <h1 className="text-5xl font-extrabold">Get In Touch</h1>
        <p className="text-xl max-w-3xl mx-auto">
          Ready to start your digital transformation journey? We're here to help.
        </p>
      </section>

      {/* Contact Info & Working Hours */}
      <section className="grid md:grid-cols-2 gap-12">
        <div className="space-y-6 bg-white dark:bg-gray-900 rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold">Contact Information</h2>
          <div className="space-y-2">
            <p className="flex items-center gap-2"><FaPhoneAlt className="text-brandPurple w-5 h-5" /> +234 916 021 4824</p>
            <p className="flex items-center gap-2"><FaEnvelope className="text-brandBlue w-5 h-5" /> info@obatechark.com</p>
            <p className="flex items-center gap-2"><FaMapMarkerAlt className="text-green-500 w-5 h-5" /> Lagos, Nigeria</p>
          </div>

          <h3 className="text-xl font-semibold mt-4">Working Hours</h3>
          <p className="flex items-center gap-2"><FaClock className="text-yellow-500 w-5 h-5" /> Mon - Fri: 9am - 6pm</p>
          <p className="flex items-center gap-2"><FaClock className="text-yellow-500 w-5 h-5" /> Sat: 10am - 4pm</p>

          <div className="mt-6">
            <a
              href="https://wa.me/2349160214824"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-6 py-3 bg-green-500 hover:bg-green-600 text-white font-bold rounded transition"
            >
              Quick Chat on WhatsApp
            </a>
          </div>
        </div>

        {/* Contact Form */}
        <form
          className="bg-white dark:bg-gray-900 rounded-xl shadow-lg p-8 space-y-4"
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
          <h2 className="text-2xl font-bold mb-4">Send Us a Message</h2>

          <input
            name="name"
            placeholder="Full Name *"
            className="w-full p-3 rounded shadow focus:outline-none"
            required
          />
          <input
            name="email"
            type="email"
            placeholder="Email Address *"
            className="w-full p-3 rounded shadow focus:outline-none"
            required
          />
          <input
            name="phone"
            placeholder="Phone Number *"
            className="w-full p-3 rounded shadow focus:outline-none"
            required
          />
          <select
            name="service"
            className="w-full p-3 rounded shadow focus:outline-none"
            required
          >
            <option value="">Service Interested In *</option>
            <option value="SME Website">SME Website</option>
            <option value="Church & Ministry Website">Church & Ministry Website</option>
            <option value="Real Estate Website">Real Estate Website</option>
            <option value="Digital Marketing">Digital Marketing</option>
            <option value="Custom Solution">Custom Solution</option>
          </select>
          <textarea
            name="message"
            placeholder="Your Message *"
            className="w-full p-3 rounded shadow focus:outline-none"
            required
          />
          <button
            type="submit"
            className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3 rounded transition"
          >
            Send Message via WhatsApp
          </button>
          <p className="text-sm mt-2">
            By submitting this form, you'll be redirected to WhatsApp to continue the conversation.
          </p>
        </form>
      </section>

      {/* Location & Quick Response */}
      <section className="space-y-6 text-center">
        <h2 className="text-2xl font-bold flex items-center justify-center gap-2">
          <FaMapMarkerAlt className="text-green-500 w-5 h-5" /> Our Location
        </h2>
        <p>Based in Lagos, Nigeria • Serving clients nationwide</p>

        <h3 className="text-xl font-semibold flex items-center justify-center gap-2">
          <FaHeadset className="text-purple-600 w-5 h-5" /> Quick Response Guarantee
        </h3>
        <p>We pride ourselves on responding to all inquiries within 24 hours. For urgent matters, use our WhatsApp number for instant responses.</p>

        <p className="text-lg font-semibold flex items-center justify-center gap-2">
          <FaPhoneAlt className="text-brandPurple w-5 h-5" /> Call Now: +234 916 021 4824
        </p>
      </section>
    </div>
  );
}
