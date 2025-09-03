const User = require("../models/User");
const Review = require("../models/Review");

const updateProfile = async (req, res) => {
  const { name, phone, bio, skills, lng, lat } = req.body;
  const update = {
    ...(name && { name }),
    ...(phone && { phone }),
    ...(bio && { bio }),
    ...(skills && { skills }),
    ...(lng && lat && { location: { type: "Point", coordinates: [lng, lat] } })
  };
  const user = await User.findByIdAndUpdate(req.user.id, update, { new: true }).select("-password");
  res.json(user);
};

const nearbyRepairers = async (req, res) => {
  const { lng, lat, radius = 5000, skill } = req.query; // meters
  const q = {
    location: {
      $near: {
        $geometry: { type: "Point", coordinates: [Number(lng), Number(lat)] },
        $maxDistance: Number(radius)
      }
    }
  };
  if (skill) q.skills = skill;
  const users = await User.find(q).select("-password").limit(50);
  res.json(users);
};

const leaveReview = async (req, res) => {
  const { to, item, stars, text } = req.body;
  const review = await Review.create({ from: req.user.id, to, item, stars, text });

  // quick aggregate update for rating on 'to' user
  const agg = await Review.aggregate([
    { $match: { to: review.to } },
    { $group: { _id: "$to", avg: { $avg: "$stars" }, count: { $sum: 1 } } }
  ]);
  if (agg[0]) {
    await User.findByIdAndUpdate(review.to, { ratingAvg: agg[0].avg, ratingCount: agg[0].count });
  }
  res.status(201).json(review);
};

module.exports = { updateProfile, nearbyRepairers, leaveReview };
