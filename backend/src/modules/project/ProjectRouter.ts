import { Router } from "express";
import ProjectController from "./ProjectController";
import loginCheck from "../../middleware/AuthMiddleware";
import Uploader from "../../middleware/UploaderMiddleware";

const projectRouter = Router();

const projectCtrl = new ProjectController();
const uploadProjectImage = Uploader("project").single("image");

projectRouter.post("/", loginCheck(), uploadProjectImage, projectCtrl.store);
projectRouter.get("/", loginCheck(), projectCtrl.listAll);
projectRouter.get("/counts", loginCheck(), projectCtrl.counts);
projectRouter.get("/fe", projectCtrl.FElistAll);
projectRouter.get("/:id", loginCheck(), projectCtrl.show);
projectRouter.put(
  "/:id",
  loginCheck(),
  uploadProjectImage,
  projectCtrl.update,
);
projectRouter.delete("/:id", loginCheck(), projectCtrl.delete);

export default projectRouter;