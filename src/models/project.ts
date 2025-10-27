import { Schema, model, models } from "mongoose";

const ProjectSchema = new Schema(
  {
    
    title: { type: String, required: true },
    description: { type: String, required: true },
    image: { type: String, required: false },
    language: { type: [String], required: false }

  },

  {
    timestamps: true,
    collection: "Projects",
  }
);

const Project = models.Project || model("Project", ProjectSchema);
export default Project;