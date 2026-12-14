import Resume from "../models/resume.js";
import AppError from "../utils/AppError.js";

export async function createResume(userId, data) {
  try {
    return await Resume.create({ userId, ...data, source: "manual" });
  } catch (err) {
    if (err.code === 11000) {
      throw new AppError("You already have a resume. Use PATCH to update it", 409);
    }
    throw err;
  }
}

export async function getResume(userId) {
  const resume = await Resume.findOne({ userId });
  if (!resume) {
    throw new AppError("Resume not found", 404);
  }
  return resume;
}

export async function updateResume(userId, changes) {
  const resume = await Resume.findOneAndUpdate(
    { userId },
    { $set: changes },
    { new: true, runValidators: true }
  );
  if (!resume) {
    throw new AppError("Resume not found", 404);
  }
  return resume;
}

export async function deleteResume(userId) {
  const result = await Resume.deleteOne({ userId });
  if (result.deletedCount === 0) {
    throw new AppError("Resume not found", 404);
  }
}