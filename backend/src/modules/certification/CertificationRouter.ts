import { Router } from "express";
import CertificationController from "./CertificationController";
import loginCheck from "../../middleware/AuthMiddleware";

const certificationRouter = Router();

const certificationCtrl = new CertificationController();

certificationRouter.post("/", loginCheck(), certificationCtrl.store);
certificationRouter.get("/", loginCheck(), certificationCtrl.listAll);
certificationRouter.get("/fe", certificationCtrl.FElistAll);
certificationRouter.get("/:id", loginCheck(), certificationCtrl.show);
certificationRouter.put("/:id", loginCheck(), certificationCtrl.update);
certificationRouter.delete("/:id", loginCheck(), certificationCtrl.delete);

export default certificationRouter;