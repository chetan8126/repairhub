const Message = require("../models/Message");

const sendMessage = async (req, res) => {
  const { to, item, text } = req.body;
  const msg = await Message.create({ from: req.user.id, to, item, text });
  res.status(201).json(msg);
};

const thread = async (req, res) => {
  const { otherUserId, itemId } = req.query;
  const q = {
    $or: [
      { from: req.user.id, to: otherUserId },
      { from: otherUserId, to: req.user.id }
    ],
    ...(itemId ? { item: itemId } : {})
  };
  const msgs = await Message.find(q).sort({ createdAt: 1 }).limit(200);
  res.json(msgs);
};

module.exports = { sendMessage, thread };
