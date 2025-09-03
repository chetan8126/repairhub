const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const { updateProfile, nearbyRepairers, leaveReview } = require("../controllers/userController");

router.put("/profile", auth, updateProfile);
router.get("/nearby", nearbyRepairers);
router.post("/reviews", auth, leaveReview);

module.exports = router;
