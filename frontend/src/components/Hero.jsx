/* eslint-disable no-unused-vars -- motion is used in JSX motion.div elements */

import React from "react";
import { motion } from "framer-motion";
import heroImg from "../assets/hero.jpg";

const Hero = () => {
  return (
    <section className="flex flex-col md:flex-row items-center justify-between px-8 py-16 md:py-24">
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="md:w-1/2 space-y-6"
      >
        <h1 className="text-4xl md:text-5xl font-bold text-healthBlue">
          Sehat ka Smart Dost – HealthMate 💚
        </h1>
        <p className="text-gray-700 leading-relaxed">
          Upload medical reports, track vitals, and let AI explain everything in
          simple English + Roman Urdu. Apni sehat ko samajhna ab easy hai!
        </p>
        <button className="bg-healthGreen text-white px-6 py-3 rounded-lg text-lg hover:bg-healthBlue transition">
          Start Your Health Journey
        </button>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="md:w-1/2 mt-10 md:mt-0"
      >
        <img
          src={heroImg}
          alt="HealthMate AI"
          className="w-full max-w-md mx-auto drop-shadow-lg"
        />
      </motion.div>
    </section>
  );
};

export default Hero;
