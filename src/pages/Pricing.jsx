// src/pages/Pricing.jsx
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
    <div className="min-h-screen bg-gradient-light dark:bg-gradient-dark text-gray-900 dark:text-gray-100 px-8 md:px-24 py-12 space-y-16">

      {/* Page Title */}
      <motion.h1
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-5xl font-extrabold text-center mb-4"
      >
        Transparent Pricing
      </motion.h1>
      <p className="text-center text-xl max-w-3xl mx-auto mb-12">
        Clear, upfront pricing with no hidden costs. Choose the package that fits your needs.
      </p>

      {/* Website Packages */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {websitePackages.map((pkg, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.2, duration: 0.6 }}
            className="bg-white dark:bg-gray-900 rounded-xl shadow-lg p-6 hover:scale-105 transform transition-all duration-300"
          >
            <h2 className="font-bold text-2xl mb-2">{pkg.type}</h2>
            <p className="font-semibold text-xl mb-4">{pkg.price}</p>
            <ul className="mb-4 space-y-2">
              {pkg.features.map((feature, i) => (
                <li key={i} className="flex items-center gap-2">
                  <FaCheckCircle className="text-green-500 w-5 h-5" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <button className="w-full bg-gradient-to-r from-purple-700 via-blue-500 to-cyan-400 dark:from-purple-900 dark:via-blue-700 dark:to-cyan-700 text-white font-bold py-2 rounded hover:scale-105 transition-transform">
              Get Started
            </button>
          </motion.div>
        ))}
      </div>

      {/* Support Plans */}
      <div className="grid md:grid-cols-2 gap-8 mt-16">
        {supportPlans.map((plan, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.2, duration: 0.6 }}
            className="bg-white dark:bg-gray-900 rounded-xl shadow-lg p-6 hover:scale-105 transform transition-all duration-300"
          >
            <h2 className="font-bold text-2xl mb-2">{plan.type}</h2>
            <p className="font-semibold text-xl mb-4">{plan.price}</p>
            <ul className="mb-4 space-y-2">
              {plan.features.map((feature, i) => (
                <li key={i} className="flex items-center gap-2">
                  <FaCheckCircle className="text-green-500 w-5 h-5" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <button className="w-full bg-gradient-to-r from-purple-700 via-blue-500 to-cyan-400 dark:from-purple-900 dark:via-blue-700 dark:to-cyan-700 text-white font-bold py-2 rounded hover:scale-105 transition-transform">
              Get Started
            </button>
          </motion.div>
        ))}
      </div>

      {/* Why Choose Pricing */}
      <section className="space-y-6 text-center max-w-3xl mx-auto mt-16">
        <h2 className="text-3xl font-bold">Why Choose Our Pricing?</h2>
        <p>We believe in value, not just price.</p>
        <ul className="space-y-2">
          {[
            "No Hidden Costs - Complete transparency in pricing",
            "Flexible Terms - Payment plans available",
            "Dedicated Support - Priority assistance included",
            "Quality Guarantee - 100% satisfaction guarantee"
          ].map((item, idx) => (
            <li key={idx} className="flex items-center justify-center gap-2">
              <FaCheckCircle className="text-green-500 w-5 h-5" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 font-semibold text-lg">
          Need a Custom Quote? Every business is unique. Contact us for a personalized quote tailored to your specific requirements.
        </p>
        <a
          href="/contact"
          className="inline-block mt-4 px-6 py-3 bg-brandPurple rounded-lg text-white font-semibold hover:bg-brandBlue transition"
        >
          Request Custom Quote
        </a>
      </section>
    </div>
  );
}
