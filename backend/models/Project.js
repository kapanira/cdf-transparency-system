import mongoose from "mongoose";

const projectSchema = mongoose.Schema(
  {
    projectName: String,
    funding: String,
    duration: String,
    status: String,
  },
  {
    timestamps: true,
  }
);

const Project = mongoose.model("Project", projectSchema);

export default Project;