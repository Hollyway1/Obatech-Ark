// src/pages/Services.jsx
import { motion } from "framer-motion";
import SMEImage from "../assets/sme.jpg";
import ProjectImage from "../assets/project.jpg";
import ITrainingImage from "../assets/itraining.jpg"; // renamed to valid variable name

export default function Services() {
  const services = [
    {
      title: "SME Website Packages",
      description:
        "Professional websites tailored for SMEs to establish online presence.",
      image: SMEImage,
    },
    {
      title: "Project Management Packages",
      description:
        "Websites for efficient project planning, tracking, and team collaboration.",
      image: ProjectImage,
    },
    {
      title: "i-Training Packages",
      description:
        "Interactive online training platforms for skill development and e-learning.",
      image: ITrainingImage,
    },
  ];

  const additionalServices = [
    {
      icon: "📈",
      title: "Digital Marketing",
      description:
        "SEO, social media management, and online advertising campaigns.",
    },
    {
      icon: "🎨",
      title: "Brand Identity",
      description:
        "Logo design, brand guidelines, and visual identity development.",
    },
    {
      icon: "🔧",
      title: "Maintenance & Support",
      description:
        "Regular updates, security monitoring, and technical support.",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-light dark:bg-gradient-dark text-gray-900 dark:text-gray-100 transition-all duration-500 px-8 md:px-24 py-12 space-y-20">

      {/* Main Services */}
      <section>
        <h1 className="text-5xl font-extrabold text-center mb-12">
          Our Services
        </h1>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2, duration: 0.6 }}
              className="bg-white dark:bg-gray-900 rounded-xl shadow-lg overflow-hidden hover:scale-105 transform transition-all duration-300"
            >
              <img
                src={service.image}
                alt={`${service.title} image`}
                className="w-full h-64 object-cover"
              />

              <div className="p-6">
                <h2 className="font-bold text-2xl mb-2">
                  {service.title}
                </h2>
                <p>{service.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Additional Services */}
      <section className="space-y-10">
        <div className="text-center space-y-3">
          <h2 className="text-4xl font-bold">
            Additional Services
          </h2>
          <p className="text-lg text-gray-700 dark:text-gray-300 max-w-2xl mx-auto">
            Comprehensive digital support beyond website development.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {additionalServices.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2, duration: 0.6 }}
              className="bg-white dark:bg-gray-900 rounded-xl shadow-lg p-8 text-center hover:scale-105 transition-transform duration-300"
            >
              <div className="text-5xl mb-4">{item.icon}</div>
              <h3 className="text-2xl font-bold mb-2">{item.title}</h3>
              <p className="text-gray-700 dark:text-gray-300">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Custom Solution CTA */}
      <section className="text-center bg-white dark:bg-gray-900 rounded-xl shadow-lg p-10 space-y-4">
        <h2 className="text-3xl font-bold">
          Need a Custom Solution?
        </h2>
        <p className="text-gray-700 dark:text-gray-300 max-w-2xl mx-auto">
          We specialize in creating bespoke digital solutions tailored to your
          specific requirements.
        </p>

        <a
          href="/contact"
          className="inline-block mt-4 px-8 py-3 bg-brandPurple text-white font-semibold rounded-lg hover:bg-brandBlue transition"
        >
          Discuss Your Project
        </a>
      </section>
    </div>
  );
}
