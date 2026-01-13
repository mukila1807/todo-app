const express = require("express");
const router = express.Router();
const Task = require("../models/Task");

/* GET ALL TASKS */
router.get("/", async (req, res) => {
  const tasks = await Task.find();
  res.json(tasks);
});

/* ADD TASK */
router.post("/", async (req, res) => {
  if (!req.body.text || !req.body.text.trim()) {
    return res.status(400).json({ message: "Task text required" });
  }

  const task = new Task({ text: req.body.text });
  await task.save();
  res.json(task);
});


/* DELETE TASK */
router.delete("/:id", async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.json({ message: "Task deleted" });
});

/* TOGGLE COMPLETED */
router.put("/:id", async (req, res) => {
  const task = await Task.findById(req.params.id);
  task.completed = !task.completed;
  await task.save();
  res.json(task);
});

module.exports = router;

    