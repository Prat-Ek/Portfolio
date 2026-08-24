import { Router } from "express";
import authRouter from "../modules/auth/AuthRouter";
import projectRouter from "../modules/project/ProjectRouter";
import profileRouter from "../modules/profile/ProfileRouter";
import skillRouter from "../modules/skill/SkillRouter";
import competencyRouter from "../modules/competency/CompetencyRouter";
import experienceRouter from "../modules/experience/ExperienceRouter";
import educationRouter from "../modules/education/EducationRouter";
import certificationRouter from "../modules/certification/CertificationRouter";
import messageRouter from "../modules/message/MessageRouter";
import aboutRouter from "../modules/about/AboutRouter";

const router = Router()
router.use ("/auth", authRouter)
router.use ("/project", projectRouter)
router.use ("/profile", profileRouter)
router.use ("/skill", skillRouter)
router.use ("/competency", competencyRouter)
router.use ("/experience", experienceRouter)
router.use ("/education", educationRouter)
router.use ("/certification", certificationRouter)
router.use ("/message", messageRouter)
router.use ("/about", aboutRouter)

export default router