import type { Request, Response, NextFunction } from "express";
import MessageModel from "./MessageModel";
import type { ReplyDTOType } from "./MessageDTO";
import sendMail from "../../services/sendMail";

class MessageController {
  async store(req: Request, res: Response, next: NextFunction) {
    try {
      const data = req.body;

      const messageObj = new MessageModel(data);
      await messageObj.save();

      res.json({
        data: null,
        message: "Your message has been sent successfully",
        meta: null,
      });
    } catch (exception) {
      next(exception);
    }
  }

  async listAll(_req: Request, res: Response, next: NextFunction) {
    try {
      const data = await MessageModel.find().sort({ createdAt: "desc" });

      res.json({
        data,
        message: "Message List",
        meta: null,
      });
    } catch (exception) {
      next(exception);
    }
  }

  async reply(
    req: Request<Record<string, string>, unknown, ReplyDTOType>,
    res: Response,
    next: NextFunction,
  ) {
    try {
      const detail = await MessageModel.findById(req.params.id);
      if (!detail) {
        throw { code: 422, message: "Message id is invalid" };
      }

      await sendMail({
        to: detail.email,
        subject: `Re: ${detail.subject}`,
        text: req.body.reply,
        html: `<p>${req.body.reply.replace(/\n/g, "<br/>")}</p>`,
      });

      const updated = await MessageModel.findOneAndUpdate(
        { _id: detail._id },
        { reply: req.body.reply, repliedAt: new Date() },
        { new: true },
      );
      res.json({
        data: updated,
        message: "Reply sent successfully",
        meta: null,
      });
    } catch (exception) {
      next(exception);
    }
  }

  async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const detail = await MessageModel.findById(req.params.id);
      if (!detail) {
        throw { code: 422, message: "Message id is invalid" };
      }
      const del = await MessageModel.findOneAndDelete({ _id: req.params.id });
      res.json({
        data: del,
        message: "Message Deleted successfully.",
        meta: null,
      });
    } catch (exception) {
      next(exception);
    }
  }
}

export default MessageController;