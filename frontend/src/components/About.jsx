/* eslint-disable no-unused-vars -- motion is used in JSX motion.div elements */

import React from "react";
import { motion } from "framer-motion";
import doctor from "../assets/doctor.png";

const About = () => {
  return (
    <section className="bg-softWhite py-20 px-8 flex flex-col md:flex-row items-center gap-10">
      <motion.div
        initial={{ x: -50, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="md:w-1/2"
      >
        <img src={doctor} alt="Doctor" className="w-full max-w-sm mx-auto" />
      </motion.div>

      <motion.div
        initial={{ x: 50, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="md:w-1/2 space-y-6"
      >
        <h2 className="text-3xl font-bold text-healthBlue">About HealthMate</h2>
        <p>
          Har family mein koi na koi patient hota hai jisko reports aur
          prescriptions manage karni hoti hain. HealthMate makes this simple by
          letting you upload, track, and understand your health — all powered by
          Gemini AI.
        </p>
        <ul className="list-disc ml-5 space-y-2">
          <li>Bilingual explanations (English + Roman Urdu)</li>
          <li>Doctor-friendly summaries</li>
          <li>AI-powered insights and lifestyle tips</li>
        </ul>
      </motion.div>
    </section>
  );
};

export default About;
