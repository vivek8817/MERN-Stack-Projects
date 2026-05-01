const User = require('../models/user.model');

exports.getMe = async (req, res) => {
  try {
    // 1. get user id from middleware
    const user = await User.findById(req.user.id).select("-password"); // -password ka matlab password hata do

   if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({ user });
    
  } catch (error) {
    res.status(500).json({
      message: "Server error",
    });
  }
};