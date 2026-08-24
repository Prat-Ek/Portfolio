import { Router } from "express";
import EducationController from "./EducationController";
import loginCheck from "../../middleware/AuthMiddleware";

const educationRouter = Router();

const educationCtrl = new EducationController();

educationRouter.post("/", loginCheck(), educationCtrl.store);
educationRouter.get("/", loginCheck(), educationCtrl.listAll);
educationRouter.get("/fe", educationCtrl.FElistAll);
educationRouter.get("/:id", loginCheck(), educationCtrl.show);
educationRouter.put("/:id", loginCheck(), educationCtrl.update);
educationRouter.delete("/:id", loginCheck(), educationCtrl.delete);

export default educationRouter;