import mongoose from "mongoose";

const skillSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 50 },
    level: {
      type: String,
      enum: ["beginner", "intermediate", "advanced"],
      default: "beginner",
    },
  },
  { _id: false }
);

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 100 },
    domain: { type: String, trim: true, maxlength: 50 },
    tech: { type: [String], default: [] },
    evidence: { type: String, trim: true, maxlength: 300 },
  },
  { _id: false }
);

const resumeSchema = new mongoose.Schema(
  {
    userId: { type: Number, required: true, unique: true },
    rawText: { type: String, required: true, maxlength: 20000 },
    skills: { type: [skillSchema], default: [] },
    projects: { type: [projectSchema], default: [] },
    roles: { type: [String], default: [] },
    source: { type: String, enum: ["manual", "llm"], default: "manual" },
  },
  { timestamps: true }
);

export default mongoose.model("Resume", resumeSchema);