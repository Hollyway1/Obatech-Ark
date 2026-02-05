// src/pages/CEOProfile.jsx
import { motion } from "framer-motion";
import CEOImage from "../assets/ceo.jpg";

export default function CEOProfile() {
  return (
    <div className="min-h-screen bg-gradient-light dark:bg-gradient-dark text-gray-900 dark:text-gray-100 px-8 md:px-24 py-12">
      
      <motion.section
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center space-y-6 max-w-4xl mx-auto"
      >
        {/* CEO Image */}
        <img
          src={CEOImage}
          alt="Obanijesu John"
          className="mx-auto w-48 h-48 rounded-full shadow-lg"
        />

        {/* CEO Name and Title */}
        <h1 className="text-4xl font-bold">Obanijesu John</h1>
        <h2 className="text-xl font-semibold text-purple-600 dark:text-purple-400">
          Founder & CEO
        </h2>

        {/* CEO Biography */}
        <p className="text-left text-gray-900 dark:text-gray-100 leading-relaxed">
          Obanijesu John, known professionally as <strong>OBATECH</strong>, is a visionary entrepreneur and technology expert with over 8 years of experience in digital solutions development. His journey began with a passion for solving complex business challenges through technology.
        </p>

        <p className="text-left text-gray-900 dark:text-gray-100 leading-relaxed">
          Under his leadership, <strong>OBATECH ARK Technologies Limited</strong> has grown from a small startup to a recognized leader in providing digital solutions for SMEs, churches, and real estate companies across Nigeria.
        </p>

        <p className="text-left text-gray-900 dark:text-gray-100 leading-relaxed">
          His unique approach combines technical expertise with deep industry understanding, allowing him to create solutions that not only meet technical requirements but also drive real business results.
        </p>

        <p className="text-left text-gray-900 dark:text-gray-100 leading-relaxed">
          As CEO, Obanijesu is directly involved in every major project, ensuring that each client receives the highest level of attention and quality that has become synonymous with the <strong>OBATECH ARK</strong> brand.
        </p>
      </motion.section>
    </div>
  );
}
