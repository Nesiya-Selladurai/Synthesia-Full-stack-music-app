const Song = require("../models/Song");

exports.getSongs = async (req, res) => {
  try {
    const { search, playlistId } = req.query;
    const filter = {};
    if (search) {
      filter.$or = [
        { name: new RegExp(search, "i") },
        { artist_name: new RegExp(search, "i") },
      ];
    }
    if (playlistId) filter.playlistIds = playlistId;

    const songs = await Song.find(filter).sort({ createdAt: -1 });
    res.json({ success: true, songs });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getSongById = async (req, res) => {
  try {
    const song = await Song.findById(req.params.id);
    if (!song) {
      return res.status(404).json({ success: false, message: "Song not found" });
    }
    res.json({ success: true, song });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
