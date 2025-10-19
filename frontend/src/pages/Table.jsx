// src/components/Table.jsx
import React, { useState } from "react";

const Table = ({ reports, vitals }) => {
  const [searchTerm, setSearchTerm] = useState("");

  // Filter reports by name or date
  const filteredReports = reports.filter(
    (r) =>
      r.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.date.includes(searchTerm)
  );

  return (
    <div className="space-y-10">
      {/* 🔍 Search + Reports Table */}
      <div className="overflow-x-auto bg-white shadow-md rounded-lg p-4">
        <div className="flex flex-col sm:flex-row justify-between items-center mb-4 gap-3">
          <h4 className="text-lg font-semibold">Reports Overview</h4>
          <input
            type="text"
            placeholder="Search reports..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-400 w-full sm:w-64"
          />
        </div>

        {filteredReports.length > 0 ? (
          <table className="w-full border-collapse border border-gray-200">
            <thead>
              <tr className="bg-gray-100 text-gray-700">
                <th className="border p-2 text-left">ID</th>
                <th className="border p-2 text-left">Report Name</th>
                <th className="border p-2 text-left">Date</th>
              </tr>
            </thead>
            <tbody>
              {filteredReports.map((report) => (
                <tr
                  key={report.id}
                  className="hover:bg-green-50 transition-colors duration-150"
                >
                  <td className="border p-2">{report.id}</td>
                  <td className="border p-2 font-medium text-gray-800">
                    {report.name}
                  </td>
                  <td className="border p-2">{report.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="text-gray-500 text-center py-4">
            No reports found for "{searchTerm}"
          </p>
        )}
      </div>

      {/* 📊 Vitals Table */}
      <div className="overflow-x-auto bg-white shadow-md rounded-lg p-4">
        <h4 className="text-lg font-semibold mb-3">Manual Vitals</h4>
        <table className="w-full border-collapse border border-gray-200">
          <thead>
            <tr className="bg-gray-100 text-gray-700">
              <th className="border p-2 text-left">Date</th>
              <th className="border p-2 text-left">BP</th>
              <th className="border p-2 text-left">Sugar</th>
              <th className="border p-2 text-left">Weight</th>
            </tr>
          </thead>
          <tbody>
            {vitals.map((v) => (
              <tr
                key={v.id}
                className="hover:bg-blue-50 transition-colors duration-150"
              >
                <td className="border p-2">{v.date}</td>
                <td className="border p-2">{v.bp}</td>
                <td className="border p-2">{v.sugar}</td>
                <td className="border p-2">{v.weight}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Table;
