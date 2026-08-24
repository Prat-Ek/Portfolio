import mongoose from "mongoose";

const ProfileSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    tagline: {
      type: String,
      default: "",
    },
    resumeUrl: {
      type: String,
      default: "",
    },
    socials: {
      github: { type: String, default: "" },
      linkedin: { type: String, default: "" },
    },
    heroImage: {
      type: String,
      default: "",
    },
    aboutDescription: {
      type: String,
      default: "",
    },
    aboutHighlights: {
      type: [String],
      default: [],
    },
    aboutImage: {
      type: String,
      default: "",
    },
    isAvailable: {
      type: Boolean,
      default: true,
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

const ProfileModel = mongoose.model("Profile", ProfileSchema);

export default ProfileModel;