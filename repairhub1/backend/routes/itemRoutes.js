const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const { createItem, itemsNearby, getItem, claimItem, updateStatus } = require("../controllers/itemController");

router.post("/", auth, createItem);
router.get("/", itemsNearby);
router.get("/:id", getItem);
router.post("/:id/claim", auth, claimItem);
router.patch("/:id/status", auth, updateStatus);

module.exports = router;
