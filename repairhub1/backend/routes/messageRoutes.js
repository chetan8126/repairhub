const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const { sendMessage, thread } = require("../controllers/messageController");

router.post("/", auth, sendMessage);
router.get("/thread", auth, thread);

module.exports = router;
