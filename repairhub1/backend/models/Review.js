const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema(
  {
    from: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    to:   { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    item: { type: mongoose.Schema.Types.ObjectId, ref: "Item", required: true },
    stars: { type: Number, min: 1, max: 5, required: true },
    text: String
  },
  { timestamps: true }
);

module.exports = mongoose.model("Review", reviewSchema);
