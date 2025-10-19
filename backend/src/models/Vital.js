import mongoose from "mongoose";

const vitalSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", // linked to logged-in user
      required: true,
    },
    bloodPressure: { type: String },
    sugar: { type: String },
    weight: { type: String },
    notes: { type: String },
  },
  { timestamps: true }
);

const Vital = mongoose.model("Vital", vitalSchema);
export default Vital;
