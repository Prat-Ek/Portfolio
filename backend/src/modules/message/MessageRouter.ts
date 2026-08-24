import { Router } from "express";
import MessageController from "./MessageController";
import loginCheck from "../../middleware/AuthMiddleware";
import bodyValidator from "../../middleware/ValidatorMiddleware";
import { MessageDTO, ReplyDTO } from "./MessageDTO";

const messageRouter = Router();

const messageCtrl = new MessageController();

messageRouter.post("/", bodyValidator(MessageDTO), messageCtrl.store);
messageRouter.get("/", loginCheck(), messageCtrl.listAll);
messageRouter.put(
  "/:id/reply",
  loginCheck(),
  bodyValidator(ReplyDTO),
  messageCtrl.reply,
);
messageRouter.delete("/:id", loginCheck(), messageCtrl.delete);

export default messageRouter;