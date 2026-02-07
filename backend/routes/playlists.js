const express = require("express");
const router = express.Router();
const { getPlaylists } = require("../controllers/playlistController");

router.get("/", getPlaylists);

module.exports = router;
