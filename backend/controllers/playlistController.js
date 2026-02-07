const Playlist = require("../models/Playlist");

exports.getPlaylists = async (req, res) => {
  try {
    const playlists = await Playlist.find().populate("songIds");
    res.json({ success: true, playlists });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
