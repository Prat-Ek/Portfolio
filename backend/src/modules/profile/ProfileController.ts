import type { Request, Response, NextFunction } from "express";
import type { IAuthRequest } from "../../middleware/AuthMiddleware";
import ProfileModel from "./ProfileModel";
import { appConfig } from "../../config/config";

type ProfileFileField = "heroImage" | "aboutImage";

const parseMultipartFields = (data: Record<string, unknown>) => {
  if (typeof data.socials === "string") {
    try {
      data.socials = JSON.parse(data.socials);
    } catch {
      delete data.socials;
    }
  }
  if (typeof data.aboutHighlights === "string") {
    try {
      const parsed = JSON.parse(data.aboutHighlights);
      data.aboutHighlights = Array.isArray(parsed) ? parsed : [];
    } catch {
      data.aboutHighlights = [];
    }
  }
  return data;
};

const resolveProfileFiles = (
  data: Record<string, unknown>,
  files: unknown,
) => {
  for (const field of ["heroImage", "aboutImage"] as const) {
    const value = data[field];
    if (value !== undefined && typeof value !== "string") {
      delete data[field];
    } else if (
      typeof value === "string" &&
      value.startsWith("/uploads/") &&
      appConfig.assetsUrl
    ) {
      data[field] = `${appConfig.assetsUrl}${value}`;
    }
  }
  const fileMap = (files ?? {}) as Partial<
    Record<ProfileFileField, Express.Multer.File[]>
  >;
  if (fileMap.heroImage?.[0]) {
    data.heroImage = `${appConfig.assetsUrl ?? ""}/uploads/profile/${fileMap.heroImage[0].filename}`;
  }
  if (fileMap.aboutImage?.[0]) {
    data.aboutImage = `${appConfig.assetsUrl ?? ""}/uploads/profile/${fileMap.aboutImage[0].filename}`;
  }
  return data;
};

class ProfileController {
  async store(req: IAuthRequest, res: Response, next: NextFunction) {
    try {
      const data = parseMultipartFields(req.body as Record<string, unknown>);
      data.createdBy = req.loggedInUser?._id;
      resolveProfileFiles(data, req.files);

      const profileObj = new ProfileModel(data);
      await profileObj.save();

      res.json({
        data: profileObj,
        message: "Profile Created successfully",
        meta: null,
      });
    } catch (exception) {
      next(exception);
    }
  }

  async listAll(req: Request, res: Response, next: NextFunction) {
    try {
      const data = await ProfileModel.find()
        .populate("createdBy", ["_id", "firstName", "lastName", "username", "email"])
        .populate("updatedBy", ["_id", "firstName", "lastName", "username", "email"])
        .sort({ createdAt: "desc" });

      res.json({
        data,
        message: "Profile List",
        meta: null,
      });
    } catch (exception) {
      next(exception);
    }
  }

  async FEget(req: Request, res: Response, next: NextFunction) {
    try {
      const profile = await ProfileModel.findOne().sort({ createdAt: "desc" });
      if (!profile) {
        throw { code: 404, message: "Profile not found" };
      }
      res.json({
        data: profile,
        message: "Profile Detail",
        meta: null,
      });
    } catch (exception) {
      next(exception);
    }
  }

  async toggleAvailability(req: IAuthRequest, res: Response, next: NextFunction) {
    try {
      const existing = await ProfileModel.findOne().sort({ createdAt: "desc" });

      let profile;
      if (!existing) {
        profile = await ProfileModel.create({
          name: "Portfolio Owner",
          title: "MERN Stack Developer",
          isAvailable: false,
          createdBy: req.loggedInUser?._id,
        });
      } else {
        existing.isAvailable = !existing.isAvailable;
        existing.updatedBy = req.loggedInUser?._id;
        profile = await existing.save();
      }

      res.json({
        data: { isAvailable: profile.isAvailable },
        message: "Availability updated",
        meta: null,
      });
    } catch (exception) {
      next(exception);
    }
  }

  async show(req: Request, res: Response, next: NextFunction) {
    try {
      const profileDetail = await ProfileModel.findById(req.params.id).populate(
        "createdBy",
        ["_id", "firstName", "lastName", "username", "email"],
      );
      if (!profileDetail) {
        throw { code: 422, message: "Profile id is invalid" };
      }
      res.json({
        data: profileDetail,
        message: "Profile Detail",
        meta: null,
      });
    } catch (exception) {
      next(exception);
    }
  }

  async update(req: IAuthRequest, res: Response, next: NextFunction) {
    try {
      const detail = await ProfileModel.findById(req.params.id);
      if (!detail) {
        throw { code: 422, message: "Profile does not exists" };
      }
      const data = parseMultipartFields(req.body as Record<string, unknown>);
      data.updatedBy = req.loggedInUser?._id;
      resolveProfileFiles(data, req.files);

      const updated = await ProfileModel.findOneAndUpdate(
        { _id: detail._id },
        data,
        { new: true },
      );
      res.json({
        data: updated,
        message: "Profile Updated Successfully",
        meta: null,
      });
    } catch (exception) {
      next(exception);
    }
  }

  async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const profileDetail = await ProfileModel.findById(req.params.id);
      if (!profileDetail) {
        throw { code: 422, message: "Profile id is invalid" };
      }
      const del = await ProfileModel.findOneAndDelete({ _id: req.params.id });
      res.json({
        data: del,
        message: "Profile Deleted successfully.",
        meta: null,
      });
    } catch (exception) {
      next(exception);
    }
  }
}

export default ProfileController;