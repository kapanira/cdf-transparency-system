import express from "express";
import Feedback from "../models/Feedback.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const feedback = await Feedback.create(req.body);

    res.json(feedback);
  } catch (error) {
    res.status(500).json(error);
  }
});

export default router;