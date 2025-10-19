import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // ✅ For navigation
/* eslint-disable no-unused-vars */
import { motion, AnimatePresence } from "framer-motion";
import {
  HomeIcon,
  ArrowUpTrayIcon,
  PencilIcon,
  DocumentTextIcon,
  ClockIcon,
  PowerIcon,
  UserCircleIcon,
} from "@heroicons/react/24/solid";

import Table from "./Table";
import UploadReport from "./UploadReport";
import VitalInput from "./VitalInput";

const Dashboard = () => {
  const navigate = useNavigate(); // ✅ React Router navigation hook

  const colors = {
    healthGreen: "#22c55e",
    healthBlue: "#38bdf8",
    softWhite: "#f8fafc",
  };

  const [activeSection, setActiveSection] = useState("overview");

  const menu = [
    { id: "overview", label: "Dashboard", icon: <HomeIcon className="w-5 h-5" /> },
    { id: "upload", label: "Upload Report", icon: <ArrowUpTrayIcon className="w-5 h-5" /> },
    { id: "vitals", label: "Add Manual Vitals", icon: <PencilIcon className="w-5 h-5" /> },
    { id: "view", label: "View Report", icon: <DocumentTextIcon className="w-5 h-5" /> },
    { id: "timeline", label: "Timeline", icon: <ClockIcon className="w-5 h-5" /> },
  ];

  // Dummy data
  const reports = [
    { id: 1, name: "Blood Test", date: "2025-10-10" },
    { id: 2, name: "X-Ray", date: "2025-10-12" },
    { id: 3, name: "MRI", date: "2025-10-13" },
  ];

  const vitals = [
    { id: 1, bp: "120/80", sugar: "95", weight: "70kg", date: "2025-10-10" },
    { id: 2, bp: "130/85", sugar: "100", weight: "71kg", date: "2025-10-12" },
  ];

  // ✅ Handle Logout
  const handleLogout = () => {
    localStorage.removeItem("token"); // Clear token
    navigate("/"); // Redirect to main/landing page
  };

  // Animations
  const sectionVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
  };

  const listVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -10 },
    visible: { opacity: 1, x: 0 },
  };

  return (
    <div className="flex min-h-screen bg-[#f8fafc]">
      {/* ---------------- Sidebar ---------------- */}
      <aside
        className="hidden md:flex flex-col justify-between p-6 w-64"
        style={{ backgroundColor: colors.healthGreen, color: "white" }}
      >
        <div>
          <h1 className="text-2xl font-bold mb-8">HealthMate</h1>
          <nav className="flex flex-col gap-3">
            {menu.map((item) => (
              <motion.button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                className="flex items-center gap-2 rounded-md px-3 py-2 text-left w-full transition"
                style={{
                  backgroundColor: activeSection === item.id ? colors.healthBlue : "transparent",
                }}
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 200 }}
              >
                {item.icon} {item.label}
              </motion.button>
            ))}
          </nav>
        </div>

        {/* ✅ Logout Button */}
        <motion.button
          onClick={handleLogout}
          className="flex items-center gap-2 mt-8 bg-red-600 px-3 py-2 rounded-md hover:bg-red-700 transition"
          whileHover={{ scale: 1.05 }}
        >
          <PowerIcon className="w-5 h-5" />
          Logout
        </motion.button>
      </aside>

      {/* ---------------- Main Content ---------------- */}
      <main className="flex-1 p-6 relative overflow-hidden min-h-[500px]">
        {/* Navbar Header */}
        <header className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-semibold text-gray-700">
            {menu.find((m) => m.id === activeSection)?.label}
          </h2>

          {/* ✅ Profile Button */}
          <div className="flex items-center gap-4">
            <div className="text-gray-600 hidden sm:block">
              Today: {new Date().toLocaleDateString()}
            </div>
            <motion.button
              whileHover={{ scale: 1.1 }}
              className="flex items-center gap-2 border border-gray-300 rounded-full px-3 py-1 hover:bg-gray-100 transition"
              onClick={() => alert("Profile Section Coming Soon")}
            >
              <UserCircleIcon className="w-6 h-6 text-green-600" />
              <span className="hidden sm:inline font-medium text-gray-700">Profile</span>
            </motion.button>
          </div>
        </header>

        {/* Animated Sections */}
        <div className="relative min-h-[400px]">
          <AnimatePresence mode="wait">
            {/* ---------------- Overview ---------------- */}
            {activeSection === "overview" && (
              <motion.section
                key="overview"
                className="rounded-xl p-6 shadow-md bg-white absolute top-0 left-0 w-full"
                variants={sectionVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                transition={{ duration: 0.4 }}
              >
                <motion.h3 variants={itemVariants} className="text-lg font-semibold mb-4">
                  Reports & Stats Overview
                </motion.h3>

                {/* Summary Cards */}
                <motion.div variants={listVariants} className="flex gap-4 mb-6 flex-wrap">
                  <motion.div
                    variants={itemVariants}
                    className="bg-green-100 p-4 rounded shadow flex-1 min-w-[120px]"
                  >
                    <p className="text-gray-600 text-sm">Total Reports</p>
                    <p className="text-xl font-bold">{reports.length}</p>
                  </motion.div>
                  <motion.div
                    variants={itemVariants}
                    className="bg-blue-100 p-4 rounded shadow flex-1 min-w-[120px]"
                  >
                    <p className="text-gray-600 text-sm">Total Vitals</p>
                    <p className="text-xl font-bold">{vitals.length}</p>
                  </motion.div>
                </motion.div>

                {/* Reports Table */}
                <motion.div variants={itemVariants}>
                  <Table reports={reports} vitals={vitals} />
                </motion.div>
              </motion.section>
            )}

            {/* ---------------- Upload Report ---------------- */}
            {activeSection === "upload" && (
              <motion.section
                key="upload"
                className="rounded-xl p-6 shadow-md bg-white absolute top-0 left-0 w-full"
                variants={sectionVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
              >
                <UploadReport />
              </motion.section>
            )}

            {/* ---------------- Vitals ---------------- */}
            {activeSection === "vitals" && (
              <motion.section
                key="vitals"
                className="rounded-xl p-6 shadow-md bg-white absolute top-0 left-0 w-full"
                variants={sectionVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
              >
                <VitalInput />
              </motion.section>
            )}

            {/* ---------------- View Report ---------------- */}
            {activeSection === "view" && (
              <motion.section
                key="view"
                className="rounded-xl p-6 shadow-md bg-white absolute top-0 left-0 w-full"
                variants={sectionVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
              >
                <motion.h3 variants={itemVariants} className="text-lg font-semibold mb-4">
                  View Report
                </motion.h3>
                <motion.p variants={itemVariants}>
                  Preview your reports and AI-generated summary here...
                </motion.p>
              </motion.section>
            )}

            {/* ---------------- Timeline ---------------- */}
            {activeSection === "timeline" && (
              <motion.section
                key="timeline"
                className="rounded-xl p-6 shadow-md bg-white absolute top-0 left-0 w-full"
                variants={sectionVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
              >
                <motion.h3 variants={itemVariants} className="text-lg font-semibold mb-4">
                  Timeline
                </motion.h3>
                <motion.ul variants={listVariants} className="space-y-2">
                  {[
                    "10 Oct - Report uploaded",
                    "11 Oct - BP added",
                    "12 Oct - Sugar level updated",
                    "13 Oct - AI summary generated",
                  ].map((activity, i) => (
                    <motion.li
                      key={i}
                      variants={itemVariants}
                      className="p-2 border-b border-gray-200"
                    >
                      {activity}
                    </motion.li>
                  ))}
                </motion.ul>
              </motion.section>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
