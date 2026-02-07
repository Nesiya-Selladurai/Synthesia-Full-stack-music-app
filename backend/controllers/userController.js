const bcrypt = require("bcryptjs");
const User = require("../models/User");

exports.updateProfile = async (req, res) => {
  try {
    const fields = {};
    if (req.body.name) fields.name = req.body.name;
    if (req.body.email) fields.email = req.body.email;
    if (req.body.password) {
      fields.password = await bcrypt.hash(req.body.password, 12);
    }

    const user = await User.findByIdAndUpdate(
      req.user.id,
      fields,
      { new: true, runValidators: true }
    ).select("-password -resetPasswordToken -resetPasswordExpire");

    res.json({ success: true, user });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.toggleFavourite = async (req, res) => {
  try {
    const userId = req.user.id;
    const { songId } = req.body;
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }
    const idx = user.favourites.indexOf(songId);
    if (idx === -1) {
      user.favourites.push(songId);
    } else {
      user.favourites.splice(idx, 1);
    }
    await user.save();
    const updated = await User.findById(userId)
      .populate("favourites", "name artist_name cover duration releasedate")
      .select("favourites");
    res.json({ success: true, favourites: updated.favourites });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
