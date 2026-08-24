import mongoose from "mongoose";

const SkillSchema = new mongoose.Schema(
  {
    label: {
      type: String,
      required: true,
      trim: true,
    },
    level: {
      type: String,
      enum: ["Expert", "Advanced", "Proficient"],
      default: "Proficient",
    },
    percentage: {
      type: Number,
      required: true,
      min: 0,
      max: 100,
    },
    category: {
      type: String,
      required: true,
      trim: true,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    updatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  {
    timestamps: true,
  },
);

const SkillModel = mongoose.model("Skill", SkillSchema);

export default SkillModel;