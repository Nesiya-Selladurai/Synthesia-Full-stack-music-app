const express = require("express");
const router = express.Router();
const { updateProfile, toggleFavourite } = require("../controllers/userController");
const { protect } = require("../middleware/auth");

router.put("/profile", protect, updateProfile);
router.post("/favourites", protect, toggleFavourite);

module.exports = router;
