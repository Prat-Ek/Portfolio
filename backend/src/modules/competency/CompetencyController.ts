import type { Request, Response, NextFunction } from "express";
import type { IAuthRequest } from "../../middleware/AuthMiddleware";
import CompetencyModel from "./CompetencyModel";

class CompetencyController {
  async store(req: IAuthRequest, res: Response, next: NextFunction) {
    try {
      const data = req.body;
      data.createdBy = req.loggedInUser?._id;

      const competencyObj = new CompetencyModel(data);
      await competencyObj.save();

      res.json({
        data: competencyObj,
        message: "Competency Created successfully",
        meta: null,
      });
    } catch (exception) {
      next(exception);
    }
  }

  async listAll(req: Request, res: Response, next: NextFunction) {
    try {
      const data = await CompetencyModel.find()
        .populate("createdBy", ["_id", "firstName", "lastName", "username", "email"])
        .populate("updatedBy", ["_id", "firstName", "lastName", "username", "email"])
        .sort({ createdAt: "asc" });

      res.json({
        data,
        message: "Competency List",
        meta: null,
      });
    } catch (exception) {
      next(exception);
    }
  }

  async FElistAll(req: Request, res: Response, next: NextFunction) {
    try {
      const data = await CompetencyModel.find().sort({ createdAt: "asc" });

      res.json({
        data: data.map((competency) => ({
          _id: competency._id,
          title: competency.title,
          description: competency.description,
          iconName: competency.iconName,
          highlight: competency.highlight,
        })),
        message: "Competency List",
        meta: null,
      });
    } catch (exception) {
      next(exception);
    }
  }

  async show(req: Request, res: Response, next: NextFunction) {
    try {
      const competencyDetail = await CompetencyModel.findById(req.params.id);
      if (!competencyDetail) {
        throw { code: 422, message: "Competency id is invalid" };
      }
      res.json({
        data: competencyDetail,
        message: "Competency Detail",
        meta: null,
      });
    } catch (exception) {
      next(exception);
    }
  }

  async update(req: IAuthRequest, res: Response, next: NextFunction) {
    try {
      const detail = await CompetencyModel.findById(req.params.id);
      if (!detail) {
        throw { code: 422, message: "Competency does not exists" };
      }
      const data = req.body;
      data.updatedBy = req.loggedInUser?._id;

      const updated = await CompetencyModel.findOneAndUpdate(
        { _id: detail._id },
        data,
        { new: true },
      );
      res.json({
        data: updated,
        message: "Competency Updated Successfully",
        meta: null,
      });
    } catch (exception) {
      next(exception);
    }
  }

  async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const competencyDetail = await CompetencyModel.findById(req.params.id);
      if (!competencyDetail) {
        throw { code: 422, message: "Competency id is invalid" };
      }
      const del = await CompetencyModel.findOneAndDelete({ _id: req.params.id });
      res.json({
        data: del,
        message: "Competency Deleted successfully.",
        meta: null,
      });
    } catch (exception) {
      next(exception);
    }
  }
}

export default CompetencyController;