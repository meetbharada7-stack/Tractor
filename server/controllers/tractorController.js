import mongoose from "mongoose";
import Tractor from "../models/Tractor.js";

// Return every tractor, with optional search filters.
export async function listTractors(req, res) {
  try {
    const filter = {};
    if (req.query.brand) filter.brand = new RegExp(req.query.brand, "i");
    if (req.query.condition) filter.condition = req.query.condition;
    const tractors = await Tractor.find(filter).sort({ createdAt: -1 });
    res.json(tractors);
  } catch (error) {
    res.status(500).json({ message: "Could not load tractors." });
  }
}

// Return one tractor by its MongoDB id.
export async function getTractor(req, res) {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ message: "Invalid tractor id." });
  }
  try {
    const tractor = await Tractor.findById(req.params.id);
    if (!tractor) return res.status(404).json({ message: "Tractor not found." });
    res.json(tractor);
  } catch (error) {
    res.status(500).json({ message: "Could not load tractor." });
  }
}

// Check required fields before saving a tractor.
function hasRequiredFields(body) {
  return ["brand", "model", "year", "price", "horsepower", "condition", "location", "description"]
    .every((field) => body[field] !== undefined && body[field] !== "");
}

// Add a new tractor to MongoDB.
export async function createTractor(req, res) {
  if (!req.body || !hasRequiredFields(req.body)) {
    return res.status(400).json({ message: "Please provide all required tractor details." });
  }
  try {
    const tractor = await Tractor.create(req.body);
    res.status(201).json(tractor);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}

// Update an existing tractor.
export async function updateTractor(req, res) {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ message: "Invalid tractor id." });
  }
  if (!req.body || Object.keys(req.body).length === 0) {
    return res.status(400).json({ message: "Update body cannot be empty." });
  }
  try {
    const tractor = await Tractor.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!tractor) return res.status(404).json({ message: "Tractor not found." });
    res.json(tractor);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}

// Remove a tractor from MongoDB.
export async function deleteTractor(req, res) {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ message: "Invalid tractor id." });
  }
  try {
    const tractor = await Tractor.findByIdAndDelete(req.params.id);
    if (!tractor) return res.status(404).json({ message: "Tractor not found." });
    res.json({ message: "Tractor deleted." });
  } catch (error) {
    res.status(500).json({ message: "Could not delete tractor." });
  }
}

