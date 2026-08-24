import type { Request, Response, NextFunction } from "express";
import type { IAuthRequest } from "../../middleware/AuthMiddleware";
import EducationModel from "./EducationModel";

class EducationController {
  async store(req: IAuthRequest, res: Response, next: NextFunction) {
    try {
      const data = req.body;
      data.createdBy = req.loggedInUser?._id;

      const educationObj = new EducationModel(data);
      await educationObj.save();

      res.json({
        data: educationObj,
        message: "Education Created successfully",
        meta: null,
      });
    } catch (exception) {
      next(exception);
    }
  }

  async listAll(_req: Request, res: Response, next: NextFunction) {
    try {
      const data = await EducationModel.find()
        .populate("createdBy", ["_id", "firstName", "lastName", "username", "email"])
        .sort({ createdAt: "asc" });

      res.json({
        data,
        message: "Education List",
        meta: null,
      });
    } catch (exception) {
      next(exception);
    }
  }

  async FElistAll(_req: Request, res: Response, next: NextFunction) {
    try {
      const data = await EducationModel.find().sort({ createdAt: "asc" });

      res.json({
        data: data.map((item) => ({
          _id: item._id,
          degree: item.degree,
          institution: item.institution,
          period: item.period,
          description: item.description,
        })),
        message: "Education List",
        meta: null,
      });
    } catch (exception) {
      next(exception);
    }
  }

  async show(req: Request, res: Response, next: NextFunction) {
    try {
      const detail = await EducationModel.findById(req.params.id);
      if (!detail) {
        throw { code: 422, message: "Education id is invalid" };
      }
      res.json({
        data: detail,
        message: "Education Detail",
        meta: null,
      });
    } catch (exception) {
      next(exception);
    }
  }

  async update(req: IAuthRequest, res: Response, next: NextFunction) {
    try {
      const detail = await EducationModel.findById(req.params.id);
      if (!detail) {
        throw { code: 422, message: "Education does not exists" };
      }
      const data = req.body;
      data.updatedBy = req.loggedInUser?._id;

      const updated = await EducationModel.findOneAndUpdate(
        { _id: detail._id },
        data,
        { new: true },
      );
      res.json({
        data: updated,
        message: "Education Updated Successfully",
        meta: null,
      });
    } catch (exception) {
      next(exception);
    }
  }

  async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const detail = await EducationModel.findById(req.params.id);
      if (!detail) {
        throw { code: 422, message: "Education id is invalid" };
      }
      const del = await EducationModel.findOneAndDelete({ _id: req.params.id });
      res.json({
        data: del,
        message: "Education Deleted successfully.",
        meta: null,
      });
    } catch (exception) {
      next(exception);
    }
  }
}

export default EducationController;