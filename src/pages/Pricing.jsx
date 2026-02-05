// src/pages/Pricing.jsx
import React from "react";
import { motion } from "framer-motion";
import { FaCheckCircle } from "react-icons/fa";

const websitePackages = [
  {
    type: "SME Starter",
    price: "₦150,000",
    features: [
      "5 Pages Website",
      "Mobile Responsive",
      "Contact Form",
      "Basic SEO",
      "WhatsApp Integration",
      "3 Months Free Maintenance",
    ],
  },
  {
    type: "SME Professional",
    price: "₦250,000",
    popular: true,
    features: [
      "10 Pages Website",
      "Advanced SEO",
      "Blog Integration",
      "Social Media Integration",
      "Analytics Dashboard",
      "6 Months Free Maintenance",
    ],
  },
  {
    type: "Church Premium",
    price: "₦300,000",
    features: [
      "Unlimited Pages",
      "Event Calendar",
      "Online Giving System",
      "Sermon Library",
      "Member Directory",
      "1 Year Maintenance",
    ],
  },
  {
    type: "Real Estate Enterprise",
    price: "₦450,000",
    features: [
      "Property Management System",
      "Virtual Tours",
      "CRM Integration",
      "Advanced Analytics",
      "Mobile App Ready",
      "Priority Support",
    ],
  },
];

const supportPlans = [
  {
    type: "Basic Maintenance",
    price: "₦20,000/month",
    features: [
      "Regular Updates",
      "Security Monitoring",
      "Backup Services",
      "Email Support",
      "Uptime Monitoring",
    ],
  },
  {
    type: "Premium Support",
    price: "₦50,000/month",
    features: [
      "Everything in Basic",
      "24/7 Support",
      "Priority Updates",
      "Performance Optimization",
      "Monthly Reports",
      "Unlimited Edits",
    ],
  },
];

export default function Pricing() {
  return (
    <div className="min-h-screen relative overflow-hidden text-gray-100">

      {/* 🌈 Premium Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0f172a] via-[#1e1b4b] to-black opacity-95"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#6366f1,transparent_70%)]"></div>

      {/* Main Content */}
      <div className="relative z-10 px-6 md:px-24 py-20 space-y-24">

        {/* Page Title */}
        <section className="text-center max-w-4xl mx-auto space-y-6">
          <motion.h1
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-6xl font-extrabold text-white"
          >
            Transparent Pricing
          </motion.h1>

          <p className="text-lg md:text-xl text-gray-200">
            Clear, upfront pricing with no hidden costs. Choose the package that
            fits your needs and scale with confidence.
          </p>
        </section>

        {/* Website Packages */}
        <section className="space-y-12">
          <h2 className="text-4xl font-extrabold text-center text-white">
            Website Packages
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
            {websitePackages.map((pkg, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2, duration: 0.7 }}
                whileHover={{ scale: 1.06 }}
                className={`relative bg-white/10 backdrop-blur-xl rounded-2xl shadow-xl p-8 border transition-all
                  ${
                    pkg.popular
                      ? "border-brandPurple scale-105"
                      : "border-white/10 hover:border-brandBlue"
                  }`}
              >
                {/* Popular Badge */}
                {pkg.popular && (
                  <div className="absolute top-4 right-4 bg-brandPurple text-white text-xs px-3 py-1 rounded-full shadow-md">
                    Most Popular
                  </div>
                )}

                <h3 className="text-2xl font-extrabold text-white mb-2">
                  {pkg.type}
                </h3>

                <p className="text-3xl font-bold text-indigo-200 mb-6">
                  {pkg.price}
                </p>

                <ul className="space-y-3 mb-8">
                  {pkg.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-gray-200">
                      <FaCheckCircle className="text-green-400 w-5 h-5" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <button className="w-full py-3 rounded-xl font-semibold text-white bg-brandPurple hover:bg-brandBlue transition-all shadow-lg">
                  Get Started
                </button>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Support Plans */}
        <section className="space-y-12">
          <h2 className="text-4xl font-extrabold text-center text-white">
            Support Plans
          </h2>

          <div className="grid md:grid-cols-2 gap-10">
            {supportPlans.map((plan, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2, duration: 0.7 }}
                whileHover={{ scale: 1.05 }}
                className="bg-white/10 backdrop-blur-xl rounded-2xl shadow-xl p-10 border border-white/10 hover:border-brandPurple transition-all"
              >
                <h3 className="text-3xl font-extrabold text-white mb-2">
                  {plan.type}
                </h3>

                <p className="text-2xl font-bold text-indigo-200 mb-6">
                  {plan.price}
                </p>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-gray-200">
                      <FaCheckCircle className="text-green-400 w-5 h-5" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <button className="w-full py-3 rounded-xl font-semibold text-white bg-brandPurple hover:bg-brandBlue transition-all shadow-lg">
                  Get Started
                </button>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Why Choose Pricing */}
        <section className="text-center max-w-4xl mx-auto space-y-8 bg-white/10 backdrop-blur-xl border border-white/10 rounded-2xl shadow-xl p-14">
          <h2 className="text-4xl font-extrabold text-white">
            Why Choose Our Pricing?
          </h2>

          <p className="text-gray-200 text-lg">
            We believe in delivering real value, not just a low price.
          </p>

          <ul className="space-y-3 text-gray-200">
            {[
              "No Hidden Costs — Complete transparency in pricing",
              "Flexible Terms — Payment plans available",
              "Dedicated Support — Priority assistance included",
              "Quality Guarantee — 100% satisfaction guarantee",
            ].map((item, idx) => (
              <li key={idx} className="flex items-center justify-center gap-2">
                <FaCheckCircle className="text-green-400 w-5 h-5" />
                {item}
              </li>
            ))}
          </ul>

          <p className="text-lg font-semibold text-indigo-200">
            Need a Custom Quote? Contact us for a personalized solution tailored
            to your business requirements.
          </p>

          <a
            href="/contact"
            className="inline-block px-10 py-4 bg-brandPurple text-white font-semibold rounded-xl shadow-lg hover:bg-brandBlue transition-all"
          >
            Request Custom Quote
          </a>
        </section>
      </div>
    </div>
  );
}
