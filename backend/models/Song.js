const mongoose = require("mongoose");

const songSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    artist_name: { type: String, required: true, trim: true },
    releasedate: { type: String, default: "" },
    duration: { type: String, default: "0:00" },
    durationSeconds: { type: Number, default: 0 },
    cover: { type: String, default: "" },
    audioUrl: { type: String, default: "" },
    playlistIds: [{ type: mongoose.Schema.Types.ObjectId, ref: "Playlist" }],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Song", songSchema);
