import { Router } from "express";
import ProfileController from "./ProfileController";
import loginCheck from "../../middleware/AuthMiddleware";
import Uploader from "../../middleware/UploaderMiddleware";

const profileRouter = Router();

const profileCtrl = new ProfileController();
const uploadProfileImages = Uploader("profile").fields([
  { name: "heroImage", maxCount: 1 },
  { name: "aboutImage", maxCount: 1 },
]);

profileRouter.post("/", loginCheck(), uploadProfileImages, profileCtrl.store);
profileRouter.get("/", loginCheck(), profileCtrl.listAll);
profileRouter.get("/fe", profileCtrl.FEget);
profileRouter.patch("/availability", loginCheck(), profileCtrl.toggleAvailability);
profileRouter.get("/:id", loginCheck(), profileCtrl.show);
profileRouter.put("/:id", loginCheck(), uploadProfileImages, profileCtrl.update);
profileRouter.delete("/:id", loginCheck(), profileCtrl.delete);

export default profileRouter;