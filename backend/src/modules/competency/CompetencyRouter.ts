import { Router } from "express";
import CompetencyController from "./CompetencyController";
import loginCheck from "../../middleware/AuthMiddleware";

const competencyRouter = Router();

const competencyCtrl = new CompetencyController();

competencyRouter.post("/", loginCheck(), competencyCtrl.store);
competencyRouter.get("/", loginCheck(), competencyCtrl.listAll);
competencyRouter.get("/fe", competencyCtrl.FElistAll);
competencyRouter.get("/:id", loginCheck(), competencyCtrl.show);
competencyRouter.put("/:id", loginCheck(), competencyCtrl.update);
competencyRouter.delete("/:id", loginCheck(), competencyCtrl.delete);

export default competencyRouter;