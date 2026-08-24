import type { Request, Response, NextFunction } from "express";
import type { IAuthRequest } from "../../middleware/AuthMiddleware";
import AboutModel from "./AboutModel";
import { appConfig } from "../../config/config";

const resolveAboutData = (
  data: Record<string, unknown>,
  files: unknown,
) => {
  if (typeof data.philosophyItems === "string") {
    try {
      const parsed = JSON.parse(data.philosophyItems);
      data.philosophyItems = Array.isArray(parsed) ? parsed : [];
    } catch {
      data.philosophyItems = [];
    }
  }
  const image = data.heroImage;
  if (image !== undefined && typeof image !== "string") {
    delete data.heroImage;
  } else if (
    typeof image === "string" &&
    image.startsWith("/uploads/") &&
    appConfig.assetsUrl
  ) {
    data.heroImage = `${appConfig.assetsUrl}${image}`;
  }
  const fileMap = files as { heroImage?: Express.Multer.File[] } | undefined;
  if (fileMap?.heroImage?.[0]) {
    data.heroImage = `${appConfig.assetsUrl ?? ""}/uploads/about/${fileMap.heroImage[0].filename}`;
  }
  return data;
};

class AboutController {
  async store(req: IAuthRequest, res: Response, next: NextFunction) {
    try {
      const data = resolveAboutData(
        req.body as Record<string, unknown>,
        req.files,
      );
      data.createdBy = req.loggedInUser?._id;

      const aboutObj = new AboutModel(data);
      await aboutObj.save();

      res.json({
        data: aboutObj,
        message: "About content created successfully",
        meta: null,
      });
    } catch (exception) {
      next(exception);
    }
  }

  async listAll(req: Request, res: Response, next: NextFunction) {
    try {
      const data = await AboutModel.find()
        .populate("createdBy", ["_id", "firstName", "lastName", "username", "email"])
        .populate("updatedBy", ["_id", "firstName", "lastName", "username", "email"])
        .sort({ createdAt: "desc" });

      res.json({
        data,
        message: "About content list",
        meta: null,
      });
    } catch (exception) {
      next(exception);
    }
  }

  async FEget(req: Request, res: Response, next: NextFunction) {
    try {
      const about = await AboutModel.findOne().sort({ updatedAt: -1 });
      if (!about) {
        res.json({ data: null, message: "No about content found", meta: null });
        return;
      }
      res.json({
        data: about,
        message: "About content fetched",
        meta: null,
      });
    } catch (exception) {
      next(exception);
    }
  }

  async show(req: Request, res: Response, next: NextFunction) {
    try {
      const aboutDetail = await AboutModel.findById(req.params.id).populate(
        "createdBy",
        ["_id", "firstName", "lastName", "username", "email"],
      );
      if (!aboutDetail) {
        throw { code: 422, message: "About content id is invalid" };
      }
      res.json({
        data: aboutDetail,
        message: "About content detail",
        meta: null,
      });
    } catch (exception) {
      next(exception);
    }
  }

  async update(req: IAuthRequest, res: Response, next: NextFunction) {
    try {
      const detail = await AboutModel.findById(req.params.id);
      if (!detail) {
        throw { code: 422, message: "About content does not exist" };
      }
      const data = resolveAboutData(
        req.body as Record<string, unknown>,
        req.files,
      );
      data.updatedBy = req.loggedInUser?._id;

      const updated = await AboutModel.findOneAndUpdate(
        { _id: detail._id },
        data,
        { new: true },
      );
      res.json({
        data: updated,
        message: "About content updated successfully",
        meta: null,
      });
    } catch (exception) {
      next(exception);
    }
  }

  async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const aboutDetail = await AboutModel.findById(req.params.id);
      if (!aboutDetail) {
        throw { code: 422, message: "About content id is invalid" };
      }
      const del = await AboutModel.findOneAndDelete({ _id: req.params.id });
      res.json({
        data: del,
        message: "About content deleted successfully.",
        meta: null,
      });
    } catch (exception) {
      next(exception);
    }
  }
}

export default AboutController;