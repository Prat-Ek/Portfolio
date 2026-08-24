import mongoose, { Schema, type Document } from "mongoose";

export interface IAbout extends Document {
  heroHeading: string;
  heroDescription1: string;
  heroDescription2: string;
  heroImage: string;
  ctaHeading: string;
  ctaDescription: string;
  ctaButtonText: string;
  philosophyItems: Array<{
    iconName: string;
    title: string;
    description: string;
  }>;
  createdBy?: mongoose.Types.ObjectId;
  updatedBy?: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const AboutSchema = new Schema<IAbout>(
  {
    heroHeading: { type: String, default: "Architecting Digital Experiences." },
    heroDescription1: {
      type: String,
      default:
        "My journey into software engineering wasn't a straight line, but rather a calculated accumulation of skills. It started with an obsession for understanding how complex systems fit together—an architectural mindset that I now apply to full-stack development.",
    },
    heroDescription2: {
      type: String,
      default:
        "Today, as a Senior MERN Stack Developer, I don't just write code; I design scalable infrastructures. I believe that elegant user interfaces must be backed by robust, performant backends. My focus is always on creating solutions that are maintainable, efficient, and beautifully functional.",
    },
    heroImage: {
      type: String,
      default:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1200&q=80",
    },
    ctaHeading: { type: String, default: "Ready to build something exceptional?" },
    ctaDescription: {
      type: String,
      default: "I'm currently available for new projects and collaborations.",
    },
    ctaButtonText: { type: String, default: "Let's Collaborate" },
    philosophyItems: {
      type: [
        {
          iconName: { type: String, default: "Code2" },
          title: { type: String, default: "Clean Code First" },
          description: {
            type: String,
            default:
              "Code is read far more often than it is written. Prioritizing readability, maintainability, and strict typing ensures long-term project health and team velocity.",
          },
        },
      ],
      default: [
        {
          iconName: "Code2",
          title: "Clean Code First",
          description:
            "Code is read far more often than it is written. Prioritizing readability, maintainability, and strict typing ensures long-term project health and team velocity.",
        },
        {
          iconName: "Layers",
          title: "Scalability by Design",
          description:
            "Building with tomorrow in mind. Utilizing robust architectural patterns in Node.js and MongoDB ensure systems can handle growth gracefully.",
        },
        {
          iconName: "UserCheck",
          title: "User-Centric Focus",
          description:
            "The backend serves the frontend, and the frontend serves the user. Every technical decision is weighed against its impact on the final user experience.",
        },
      ],
    },
    createdBy: { type: Schema.Types.ObjectId, ref: "User" },
    updatedBy: { type: Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true },
);

export default mongoose.models.About || mongoose.model<IAbout>("About", AboutSchema);