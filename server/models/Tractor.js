import mongoose from "mongoose";

// Each document stores one tractor available for sale.
const tractorSchema = new mongoose.Schema(
  {
    brand: { type: String, required: true, trim: true },
    model: { type: String, required: true, trim: true },
    year: { type: Number, required: true, min: 1950 },
    price: { type: Number, required: true, min: 1 },
    horsepower: { type: Number, required: true, min: 1 },
    condition: {
      type: String,
      enum: ["New", "Used"],
      required: true
    },
    location: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    imageUrl: { type: String, default: "" }
  },
  { timestamps: true }
);

export default mongoose.model("Tractor", tractorSchema);

