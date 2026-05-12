import express from "express";

import Project from "../models/Project.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();


// CREATE PROJECT
router.post("/", protect, async (req, res) => {
  try {
    const project = await Project.create(req.body);

    res.json(project);
  } catch (error) {
    res.status(500).json(error);
  }
});


// UPDATE PROJECT
router.put("/:id", protect, async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({
        message: "Project Not Found",
      });
    }

    project.projectName = req.body.projectName;
    project.funding = req.body.funding;
    project.duration = req.body.duration;
    project.status = req.body.status;

    const updatedProject = await project.save();

    res.json(updatedProject);
  } catch (error) {
    res.status(500).json(error);
  }
});


// GET PROJECTS
router.get("/", async (req, res) => {
  try {
    const projects = await Project.find();

    res.json(projects);
  } catch (error) {
    res.status(500).json(error);
  }
});

export default router;