import React, { useState } from "react";

const AddVitals = () => {
  const [bp, setBP] = useState("");
  const [sugar, setSugar] = useState("");
  const [weight, setWeight] = useState("");
  const [notes, setNotes] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ bp, sugar, weight, notes });
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold text-gray-700 mb-6">Add Manual Vitals</h2>
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-md flex flex-col gap-4 max-w-md">
        <input type="text" placeholder="BP (mmHg)" value={bp} onChange={(e) => setBP(e.target.value)} className="border border-gray-300 rounded-lg p-2" />
        <input type="text" placeholder="Sugar (mg/dL)" value={sugar} onChange={(e) => setSugar(e.target.value)} className="border border-gray-300 rounded-lg p-2" />
        <input type="text" placeholder="Weight (kg)" value={weight} onChange={(e) => setWeight(e.target.value)} className="border border-gray-300 rounded-lg p-2" />
        <textarea placeholder="Notes" value={notes} onChange={(e) => setNotes(e.target.value)} className="border border-gray-300 rounded-lg p-2" />
        <button className="bg-healthGreen text-white py-2 rounded-lg hover:bg-healthBlue transition">Add Vitals</button>
      </form>
    </div>
  );
};

export default AddVitals;
