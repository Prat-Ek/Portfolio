import { Router } from "express";
import ExperienceController from "./ExperienceController";
import loginCheck from "../../middleware/AuthMiddleware";

const experienceRouter = Router();

const experienceCtrl = new ExperienceController();

experienceRouter.post("/", loginCheck(), experienceCtrl.store);
experienceRouter.get("/", loginCheck(), experienceCtrl.listAll);
experienceRouter.get("/fe", experienceCtrl.FElistAll);
experienceRouter.get("/:id", loginCheck(), experienceCtrl.show);
experienceRouter.put("/:id", loginCheck(), experienceCtrl.update);
experienceRouter.delete("/:id", loginCheck(), experienceCtrl.delete);

export default experienceRouter;