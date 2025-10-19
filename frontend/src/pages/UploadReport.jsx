import React, { useState } from "react";

const UploadReport = () => {
  const [file, setFile] = useState(null);
  const [reportType, setReportType] = useState("");
  const [date, setDate] = useState("");

  const handleUpload = (e) => {
    e.preventDefault();
    console.log({ file, reportType, date });
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold text-gray-700 mb-6">Upload Report</h2>
      <form onSubmit={handleUpload} className="bg-white p-6 rounded-xl shadow-md flex flex-col gap-4 max-w-md">
        <input 
          type="file" 
          onChange={(e) => setFile(e.target.files[0])} 
          className="border border-gray-300 rounded-lg p-2"
          required
        />
        <input 
          type="text" 
          placeholder="Report Type" 
          value={reportType} 
          onChange={(e) => setReportType(e.target.value)} 
          className="border border-gray-300 rounded-lg p-2"
          required
        />
        <input 
          type="date" 
          value={date} 
          onChange={(e) => setDate(e.target.value)} 
          className="border border-gray-300 rounded-lg p-2"
          required
        />
        <button className="bg-healthGreen text-white py-2 rounded-lg hover:bg-healthBlue transition">
          Upload
        </button>
      </form>
    </div>
  );
};

export default UploadReport;
