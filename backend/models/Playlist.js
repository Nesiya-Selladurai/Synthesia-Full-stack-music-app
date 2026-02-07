const mongoose = require("mongoose");

const playlistSchema = new mongoose.Schema(
  {
    label: { type: String, required: true, trim: true },
    img: { type: String, default: "" },
    songIds: [{ type: mongoose.Schema.Types.ObjectId, ref: "Song" }],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Playlist", playlistSchema);
