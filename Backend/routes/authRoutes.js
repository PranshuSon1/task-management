const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const { body, validationResult } = require("express-validator");

const router = express.Router();

//user register

router.post(
  "/register",
  [
    body("email").isEmail().withMessage("valid Email required"),
    body("password")
      .isLength({ min: 6 })
      .withMessage("password must be 6+ chars"),
  ],
  async (req, res) => {
    const error = validationResult(req);
    if (!error.isEmpty())
      return res.status(400).json({ errors: error.array() });
    try {
      const { email, password } = req.body;
      let user = await User.findOne({ email });
      if (user) return res.status(400).json({ msg: "user already exists" });

      const salt = await bcrypt.genSalt(10);
      const hashPassword = await bcrypt.hash(password, salt);

      user = new User({ email, password: hashPassword });
      await user.save();
      const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
        expiresIn: "1h",
      });
      res.json({ token, msg: "user Created!" });
    } catch (error) {
      console.log("error :>> ", error);
      res.status(500).send("Server error");
    }
  }
);

// user Login
router.post(
  "/login",
  [body("email").isEmail(), body("password").isLength({ min: 6 })],
  async (req, res) => {
    const errors= validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({errors:errors.array()})
      const {email , password} = req.body;
    try {
      const user = await User.findOne({email});
      if (!user) return res.status(400).json({msg :"Invalid credentials"})

        const isMatch = await bcrypt.compare(password,user.password)
        if (!isMatch) return res.status(400).json({msg:"Invalid Password"});
        const token = jwt.sign({userId : user._id}, process.env.JWT_SECRET, {expiresIn:"1h"})
        res.json({token})
    } catch (error) {
            console.log("error :>> ", error);
      res.status(500).send("Server error");
    }
  }
);

module.exports = router;
