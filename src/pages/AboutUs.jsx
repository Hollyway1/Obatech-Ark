import React from "react";
import TeamImage from "../assets/team.jpg";
import { FaShieldAlt, FaStar, FaUsers, FaHandshake } from "react-icons/fa";

export default function AboutUs() {
  const values = [
    { icon: <FaShieldAlt className="text-brandPurple w-5 h-5 mr-2" />, text: "Integrity" },
    { icon: <FaStar className="text-brandBlue w-5 h-5 mr-2" />, text: "Excellence" },
    { icon: <FaUsers className="text-brandCyan w-5 h-5 mr-2" />, text: "Collaboration" },
    { icon: <FaHandshake className="text-green-500 w-5 h-5 mr-2" />, text: "Reliability" },
  ];

  return (
    <div className="min-h-screen px-8 md:px-24 py-12 space-y-16 bg-gradient-to-br from-purple-50 to-purple-100 dark:from-gray-900 dark:to-gray-800 text-gray-900 dark:text-gray-100">
      
      {/* About Company */}
      <section className="space-y-6">
        <h1 className="text-4xl font-bold">About OBATECH ARK</h1>
        <p>A leader in digital solutions for forward-thinking organizations across Nigeria.</p>
      </section>

      {/* Company Overview */}
      <section className="flex flex-col md:flex-row items-center space-y-6 md:space-y-0 md:space-x-12">
        <img src={TeamImage} alt="Team" className="w-full md:w-1/2 rounded-lg shadow-lg" />
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold">Company Overview</h2>
          <p>
            OBATECH ARK Technologies Limited is a premier digital solutions provider specializing in creating transformative online experiences for SMEs, Churches & Ministries, and Real Estate companies.
          </p>
          <p>
            Founded with a vision to bridge the digital divide, we combine technical expertise with strategic insight to help organizations establish a powerful online presence that drives growth and engagement.
          </p>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Our Vision</h2>
        <p>To be Africa's leading digital transformation partner, empowering organizations of all sizes to thrive in the digital economy.</p>

        <h2 className="text-2xl font-semibold">Our Mission</h2>
        <p>To deliver exceptional digital solutions that enhance operational efficiency, improve customer engagement, and drive sustainable growth for our clients.</p>
      </section>

      {/* Core Values with Icons */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Core Values</h2>
        <ul className="space-y-2">
          {values.map((item) => (
            <li key={item.text} className="flex items-center">
              {item.icon} <span className="text-gray-900 dark:text-gray-100">{item.text}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
