const Item = require("../models/Item");

const createItem = async (req, res) => {
  const { title, category, description, lng, lat, photos = [] } = req.body;
  const item = await Item.create({
    owner: req.user.id,
    title, category, description, photos,
    location: { type: "Point", coordinates: [Number(lng), Number(lat)] }
  });
  res.status(201).json(item);
};

const itemsNearby = async (req, res) => {
  const { lng, lat, radius = 8000, category } = req.query; // meters
  const q = {
    location: {
      $near: {
        $geometry: { type: "Point", coordinates: [Number(lng), Number(lat)] },
        $maxDistance: Number(radius)
      }
    }
  };
  if (category) q.category = category;
  const items = await Item.find(q).populate("owner", "name ratingAvg").limit(100);
  res.json(items);
};

const getItem = async (req, res) => {
  const item = await Item.findById(req.params.id)
    .populate("owner", "name")
    .populate("repairer", "name");
  if (!item) return res.status(404).json({ message: "Not found" });
  res.json(item);
};

const claimItem = async (req, res) => {
  const item = await Item.findById(req.params.id);
  if (!item) return res.status(404).json({ message: "Not found" });
  if (item.status !== "open") return res.status(400).json({ message: "Already taken" });
  item.repairer = req.user.id;
  item.status = "in-progress";
  await item.save();
  res.json(item);
};

const updateStatus = async (req, res) => {
  const { status } = req.body; // "open" | "in-progress" | "fixed"
  const item = await Item.findById(req.params.id);
  if (!item) return res.status(404).json({ message: "Not found" });
  if (![item.owner?.toString(), item.repairer?.toString()].includes(req.user.id))
    return res.status(403).json({ message: "Not allowed" });
  item.status = status;
  await item.save();
  res.json(item);
};

module.exports = { createItem, itemsNearby, getItem, claimItem, updateStatus };
