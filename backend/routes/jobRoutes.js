const express = require("express");
const Job = require("../models/Job");

const router = express.Router();

// Keep only the fields we allow
const pickFields = (body = {}) => {
  const data = {};
  for (const key of ["company", "role", "status"]) {
    if (body[key] !== undefined) data[key] = body[key];
  }
  return data;
};

// Wrong input gives 400, our own failure gives 500
const handleError = (res, error) => {
  if (error.name === "ValidationError" || error.name === "CastError") {
    return res.status(400).json({ message: "Invalid input" });
  }
  console.error(error);
  res.status(500).json({ message: "Something went wrong" });
};

router.get("/", async (req, res) => {
  try {
    res.json(await Job.find().sort({ createdAt: -1 }));
  } catch (error) {
    handleError(res, error);
  }
});

router.post("/", async (req, res) => {
  try {
    res.status(201).json(await Job.create(pickFields(req.body)));
  } catch (error) {
    handleError(res, error);
  }
});

router.put("/:id", async (req, res) => {
  try {
    const data = pickFields(req.body);
    if (Object.keys(data).length === 0) {
      return res.status(400).json({ message: "Nothing to update" });
    }
    const job = await Job.findByIdAndUpdate(req.params.id, data, {
      returnDocument: "after",
      runValidators: true,
    });
    if (!job) return res.status(404).json({ message: "Job not found" });
    res.json(job);
  } catch (error) {
    handleError(res, error);
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const job = await Job.findByIdAndDelete(req.params.id);
    if (!job) return res.status(404).json({ message: "Job not found" });
    res.json({ message: "Job deleted" });
  } catch (error) {
    handleError(res, error);
  }
});

module.exports = router;