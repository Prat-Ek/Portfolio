import { Router } from "express";
import SkillController from "./SkillController";
import loginCheck from "../../middleware/AuthMiddleware";

const skillRouter = Router();

const skillCtrl = new SkillController();

skillRouter.post("/", loginCheck(), skillCtrl.store);
skillRouter.get("/", loginCheck(), skillCtrl.listAll);
skillRouter.get("/fe", skillCtrl.FElistAll);
skillRouter.get("/:id", loginCheck(), skillCtrl.show);
skillRouter.put("/:id", loginCheck(), skillCtrl.update);
skillRouter.delete("/:id", loginCheck(), skillCtrl.delete);

export default skillRouter;