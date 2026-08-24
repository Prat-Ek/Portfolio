import { Router } from "express";
import AboutController from "./AboutController";
import loginCheck from "../../middleware/AuthMiddleware";
import Uploader from "../../middleware/UploaderMiddleware";

const aboutRouter = Router();

const aboutCtrl = new AboutController();
const uploadAboutImage = Uploader("about").single("heroImage");

aboutRouter.post("/", loginCheck(), uploadAboutImage, aboutCtrl.store);
aboutRouter.get("/", loginCheck(), aboutCtrl.listAll);
aboutRouter.get("/fe", aboutCtrl.FEget);
aboutRouter.get("/:id", loginCheck(), aboutCtrl.show);
aboutRouter.put("/:id", loginCheck(), uploadAboutImage, aboutCtrl.update);
aboutRouter.delete("/:id", loginCheck(), aboutCtrl.delete);

export default aboutRouter;