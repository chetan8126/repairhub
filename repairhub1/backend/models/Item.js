const mongoose = require("mongoose");

const itemSchema = new mongoose.Schema(
  {
    owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    title: { type: String, required: true },
    category: {
      type: String,
      enum: ["electronics", "bicycles", "appliances", "furniture", "other"],
      default: "other"
    },
    description: String,
    photos: { type: [String], default: [] },
    location: {
      type: { type: String, enum: ["Point"], default: "Point" },
      coordinates: { type: [Number], required: true } // [lng, lat]
    },
    status: { type: String, enum: ["open", "in-progress", "fixed"], default: "open" },
    repairer: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
  },
  { timestamps: true }
);

itemSchema.index({ location: "2dsphere" });

module.exports = mongoose.model("Item", itemSchema);
