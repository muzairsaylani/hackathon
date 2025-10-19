import Vital from "../models/Vital.js";

// Add a new vital for logged-in user
export const addVital = async (req, res) => {
  console.log("red", req.body);
  
  try {
    const { bloodPressure, sugar, weight, notes } = req.body;
    const userId = req.user._id; // coming from auth middleware

    console.log(userId);
    

    const vital = new Vital({
      user: userId,
      bloodPressure,
      sugar,
      weight,
      notes,
    });

    console.log("vital", vital);
    

    await vital.save();
    res.status(201).json(vital);
  } catch (error) {
    res.status(500).json({ message: "Error saving vital", error });
  }
};

// Get all vitals of logged-in user
export const getVitals = async (req, res) => {
  try {
    const userId = req.user._id;
    const vitals = await Vital.find({ user: userId }).sort({ createdAt: -1 });
    res.status(200).json(vitals);
  } catch (error) {
    res.status(500).json({ message: "Error fetching vitals", error });
  }
};
