// src/components/VitalInput.jsx
import React, { useState } from "react";
/* eslint-disable no-unused-vars */
import { motion } from "framer-motion";
import API from "../api/api"; // <-- import your common axios instance

const VitalInput = () => {
  const [vitals, setVitals] = useState({
    bp: "",
    sugar: "",
    weight: "",
    notes: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setVitals((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!vitals.bp || !vitals.sugar || !vitals.weight) {
      alert("Please fill in all required fields");
      return;
    }

    try {
      setLoading(true);

      // Get the logged-in user's ID from localStorage
      const userId = localStorage.getItem("userId");
      if (!userId) {
        alert("User not logged in!");
        setLoading(false);
        return;
      }

      // Send vitals along with userId to backend
      const payload = { ...vitals, userId };
      const { data } = await API.post("/vitals/addVitals", payload);

      alert(data.message || "Vitals saved successfully!");
      setVitals({ bp: "", sugar: "", weight: "", notes: "" });
    } catch (error) {
      console.error("Error saving vitals:", error);
      alert(
        error.response?.data?.message ||
          "Failed to save vitals. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.form
      className="space-y-3"
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <motion.input
        type="text"
        name="bp"
        placeholder="Blood Pressure (e.g., 120/80)"
        value={vitals.bp}
        onChange={handleChange}
        className="border p-2 rounded w-full focus:ring-2 focus:ring-green-400 outline-none"
      />
      <motion.input
        type="number"
        name="sugar"
        placeholder="Sugar Level (mg/dL)"
        value={vitals.sugar}
        onChange={handleChange}
        className="border p-2 rounded w-full focus:ring-2 focus:ring-green-400 outline-none"
      />
      <motion.input
        type="number"
        name="weight"
        placeholder="Weight (kg)"
        value={vitals.weight}
        onChange={handleChange}
        className="border p-2 rounded w-full focus:ring-2 focus:ring-green-400 outline-none"
      />
      <motion.textarea
        name="notes"
        placeholder="Notes (optional)"
        value={vitals.notes}
        onChange={handleChange}
        className="border p-2 rounded w-full focus:ring-2 focus:ring-green-400 outline-none"
      />
      <motion.button
        type="submit"
        disabled={loading}
        className="px-4 py-2 rounded text-white w-full font-semibold"
        style={{ backgroundColor: "#22c55e" }}
        whileHover={{ scale: 1.05 }}
      >
        {loading ? "Saving..." : "Save Vitals"}
      </motion.button>
    </motion.form>
  );
};

export default VitalInput;
