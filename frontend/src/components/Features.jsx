/* eslint-disable no-unused-vars -- motion is used in JSX motion.div elements */

import React from "react";
import { motion } from "framer-motion";
import aiImg from "../assets/ai-health.png";

const features = [
  {
    title: "AI-Powered Report Analysis",
    desc: "Gemini reads and explains your reports – simple, bilingual summaries!",
  },
  {
    title: "Vitals Tracker",
    desc: "Track BP, sugar, and weight — all in one timeline.",
  },
  {
    title: "Secure Cloud Storage",
    desc: "All reports are stored safely with encryption & JWT auth.",
  },
];

const Features = () => {
  return (
    <section className="bg-white py-20 px-8">
      <h2 className="text-3xl font-bold text-center mb-12 text-healthBlue">
        Key Features
      </h2>
      <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
        {features.map((f, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            className="p-6 rounded-xl shadow-lg bg-softWhite hover:shadow-2xl hover:-translate-y-2 transition"
          >
            <h3 className="text-xl font-semibold text-healthGreen mb-2">
              {f.title}
            </h3>
            <p className="text-gray-700">{f.desc}</p>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="mt-16 text-center"
      >
        <img
          src={aiImg}
          alt="AI Health"
          className="w-64 mx-auto drop-shadow-lg"
        />
      </motion.div>
    </section>
  );
};

export default Features;
