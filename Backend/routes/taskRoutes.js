const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const { body, validationResult } = require("express-validator");
const Task = require("../models/Task");
const auth = require("../middleware/auth");
const router = express.Router();

router.post("/", auth, [body("title").notEmpty()], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty())
    return res.status(400).json({ errors: errors.array() });
  const { title, status } = req.body;
  try {
    const newTask = new Task({
      title,
      status,
      user: req.user.userId,
    });
    const savedTask = await newTask.save();
    res.json(savedTask);
  } catch (error) {
    console.log("error :>> ", error);
    res.status(500).send("Server error");
  }
});

// get Tasks for authenticated user

router.get("/", auth, async (req, res) => {
  try {
    const tasks = await Task.find({ user: req.user.userId });
    res.json(tasks);
  } catch (error) {
    console.log("error :>> ", error);
    res.status(500).send("Server error");
  }
});

// Update Task
router.put("/:id", auth, async (req, res) => {
  const { title, status } = req.body;

  try {
    let task = await Task.findOneAndUpdate(
      { _id: req.params.id, user: req.user.userId },
      { title, status },
      { new: true }
    );
    if (!task) return res.status(404).json({ msg: "Task not found" });
    res.json(task);
  } catch (error) {
    console.log("error :>> ", error);
    res.status(500).send("Server error");
  }
});

// Delete Task
router.delete("/:id", auth, async (req, res) => {
  try {
    let task = await Task.findOneAndDelete({
      _id: req.params.id,
      user: req.user.userId,
    });
    if (!task) return res.status(404).json({ msg: "Task not found" });
    res.json({ msg: "Task deleted" });
  } catch (error) {
    console.log("error :>> ", error);
    res.status(500).send("Server error");
  }
});

module.exports = router;