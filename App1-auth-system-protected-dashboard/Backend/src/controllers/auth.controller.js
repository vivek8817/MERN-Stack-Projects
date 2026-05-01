const User = require('../models/user.model');
const bcrypt = require("bcryptjs");
const jwt = require('jsonwebtoken');


exports.register = async (req, res) => {
  try {
    const {name, email, password} = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({message: "All fields required hai saale!"});
    }

    const existingUser = await User.findOne({email});
    if (existingUser) {
      return res.status(409).json({message: "User already User"})
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    await User.create({name, email, password: hashedPassword});

    res.status(201).json({message: "User registered Successfully"});
  } catch (error) {
    console.error(error);
    res.status(500).json({message: "Server error"});
  }
}


exports.login = async (req, res) => {
  try {
    const {email, password} = req.body;

    if (!email || !password) {
      return res.status(400).json({message: "All fields required hai saale!"});
    }

    const user = await User.findOne({email});
    if (!user) {
      return res.status(404).json({message: "User not found"});
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({message: "Invalid credentials"});
    } 

    const token = jwt.sign({id: user._id},
      process.env.JWT_SECRET,
      {expiresIn: process.env.JWT_EXPIRES_IN}
    );

    const days = Number(process.env.JWT_COOKIE_EXPIRES) || 1; // fallback 1 day
res.cookie("token", token, {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "strict",
  maxAge: 1000 * 60 * 60 * 24 * days // days in ms
});

    res.status(200).json({message: "Login successful",
      user: {id: user._id, name: user.name, email: user.email}
    },);

  } catch (error) {
    console.error(error);
    res.status(500).json({message: "Server error"});
  }
}


exports.logout = (req, res) => {
  // Cookie ka naam wahi hona chahiye jo set karte waqt tha ("token")
  res.cookie("token", "", {
    httpOnly: true,
    expires: new Date(0), // Current date se past ki date set kar do taaki turant delete ho jaye
  });

  res.status(200).json({ message: "Logged out successfully" });
};