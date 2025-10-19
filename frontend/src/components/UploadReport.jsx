import React, { useState } from "react";

const UploadReport = ({ onUpload }) => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  const handleFileChange = (e) => {
    setSelectedFile(e.target.files[0]);
  };

  const handleUpload = () => {
    if (!selectedFile) {
      alert("Please select a file first!");
      return;
    }
    setUploading(true);

    // Simulate backend upload (replace this with API call)
    setTimeout(() => {
      setUploading(false);
      onUpload({
        id: Date.now(),
        name: selectedFile.name,
        date: new Date().toLocaleDateString(),
        summary: "AI summary will appear after analysis.",
      });
      setSelectedFile(null);
    }, 1000);
  };

  return (
    <div className="bg-white shadow-md rounded-lg p-6">
      <h3 className="text-lg font-semibold mb-3">Upload Report</h3>

      <div className="flex flex-col sm:flex-row items-center gap-4">
        <input
          type="file"
          accept=".pdf,.png,.jpg,.jpeg"
          onChange={handleFileChange}
          className="border border-gray-300 p-2 rounded-md w-full sm:w-auto"
        />
        <button
          onClick={handleUpload}
          disabled={uploading}
          className={`px-4 py-2 rounded-md text-white ${
            uploading
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-green-500 hover:bg-green-600"
          }`}
        >
          {uploading ? "Uploading..." : "Upload"}
        </button>
      </div>

      {selectedFile && (
        <div className="mt-3 text-sm text-gray-600">
          Selected: <strong>{selectedFile.name}</strong>
        </div>
      )}
    </div>
  );
};

export default UploadReport;
