import type { Request, Response, NextFunction } from "express";
import type { IAuthRequest } from "../../middleware/AuthMiddleware";
import ExperienceModel from "./ExperienceModel";

class ExperienceController {
  async store(req: IAuthRequest, res: Response, next: NextFunction) {
    try {
      const data = req.body;
      data.createdBy = req.loggedInUser?._id;

      const experienceObj = new ExperienceModel(data);
      await experienceObj.save();

      res.json({
        data: experienceObj,
        message: "Experience Created successfully",
        meta: null,
      });
    } catch (exception) {
      next(exception);
    }
  }

  async listAll(_req: Request, res: Response, next: NextFunction) {
    try {
      const data = await ExperienceModel.find()
        .populate("createdBy", ["_id", "firstName", "lastName", "username", "email"])
        .sort({ createdAt: "asc" });

      res.json({
        data,
        message: "Experience List",
        meta: null,
      });
    } catch (exception) {
      next(exception);
    }
  }

  async FElistAll(_req: Request, res: Response, next: NextFunction) {
    try {
      const data = await ExperienceModel.find().sort({ createdAt: "asc" });

      res.json({
        data: data.map((item) => ({
          _id: item._id,
          role: item.role,
          company: item.company,
          period: item.period,
          description: item.description,
          tech: item.tech,
          highlight: item.highlight,
        })),
        message: "Experience List",
        meta: null,
      });
    } catch (exception) {
      next(exception);
    }
  }

  async show(req: Request, res: Response, next: NextFunction) {
    try {
      const detail = await ExperienceModel.findById(req.params.id);
      if (!detail) {
        throw { code: 422, message: "Experience id is invalid" };
      }
      res.json({
        data: detail,
        message: "Experience Detail",
        meta: null,
      });
    } catch (exception) {
      next(exception);
    }
  }

  async update(req: IAuthRequest, res: Response, next: NextFunction) {
    try {
      const detail = await ExperienceModel.findById(req.params.id);
      if (!detail) {
        throw { code: 422, message: "Experience does not exists" };
      }
      const data = req.body;
      data.updatedBy = req.loggedInUser?._id;

      const updated = await ExperienceModel.findOneAndUpdate(
        { _id: detail._id },
        data,
        { new: true },
      );
      res.json({
        data: updated,
        message: "Experience Updated Successfully",
        meta: null,
      });
    } catch (exception) {
      next(exception);
    }
  }

  async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const detail = await ExperienceModel.findById(req.params.id);
      if (!detail) {
        throw { code: 422, message: "Experience id is invalid" };
      }
      const del = await ExperienceModel.findOneAndDelete({ _id: req.params.id });
      res.json({
        data: del,
        message: "Experience Deleted successfully.",
        meta: null,
      });
    } catch (exception) {
      next(exception);
    }
  }
}

export default ExperienceController;