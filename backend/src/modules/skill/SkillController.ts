import type { Request, Response, NextFunction } from "express";
import type { IAuthRequest } from "../../middleware/AuthMiddleware";
import SkillModel from "./SkillModel";

class SkillController {
  async store(req: IAuthRequest, res: Response, next: NextFunction) {
    try {
      const data = req.body;
      data.createdBy = req.loggedInUser?._id;

      const skillObj = new SkillModel(data);
      await skillObj.save();

      res.json({
        data: skillObj,
        message: "Skill Created successfully",
        meta: null,
      });
    } catch (exception) {
      next(exception);
    }
  }

  async listAll(req: Request, res: Response, next: NextFunction) {
    try {
      let filter: Record<string, unknown> = {};

      if (req.query.q) {
        filter = {
          $or: [
            { label: new RegExp(req.query.q as string, "i") },
            { category: new RegExp(req.query.q as string, "i") },
          ],
        };
      }

      if (req.query.category) {
        filter = {
          ...filter,
          category: req.query.category,
        };
      }

      const page = Number(req.query.page || 1);
      const limit = Number(req.query.limit || 30);
      const skip = (page - 1) * limit;

      const data = await SkillModel.find(filter)
        .populate("createdBy", ["_id", "firstName", "lastName", "username", "email"])
        .populate("updatedBy", ["_id", "firstName", "lastName", "username", "email"])
        .sort({ category: "asc", percentage: "desc" })
        .skip(skip)
        .limit(limit);
      const totalCount = await SkillModel.countDocuments(filter);

      res.json({
        data: data.map((skill) => ({
          _id: skill._id,
          label: skill.label,
          level: skill.level,
          percentage: skill.percentage,
          category: skill.category,
          createdBy: skill.createdBy,
          updatedBy: skill.updatedBy,
        })),
        message: "Skill List",
        meta: {
          pagination: {
            page: +page,
            limit: +limit,
            total: +totalCount,
            totalPages: Math.ceil(totalCount / limit),
          },
        },
      });
    } catch (exception) {
      next(exception);
    }
  }

  async FElistAll(req: Request, res: Response, next: NextFunction) {
    try {
      const data = await SkillModel.find().sort({ percentage: "desc" });

      res.json({
        data: data.map((skill) => ({
          _id: skill._id,
          label: skill.label,
          level: skill.level,
          percentage: skill.percentage,
          category: skill.category,
        })),
        message: "Skill List",
        meta: null,
      });
    } catch (exception) {
      next(exception);
    }
  }

  async show(req: Request, res: Response, next: NextFunction) {
    try {
      const skillDetail = await SkillModel.findById(req.params.id).populate(
        "createdBy",
        ["_id", "firstName", "lastName", "username", "email"],
      );
      if (!skillDetail) {
        throw { code: 422, message: "Skill id is invalid" };
      }
      res.json({
        data: skillDetail,
        message: "Skill Detail",
        meta: null,
      });
    } catch (exception) {
      next(exception);
    }
  }

  async update(req: IAuthRequest, res: Response, next: NextFunction) {
    try {
      const detail = await SkillModel.findById(req.params.id);
      if (!detail) {
        throw { code: 422, message: "Skill does not exists" };
      }
      const data = req.body;
      data.updatedBy = req.loggedInUser?._id;

      const updated = await SkillModel.findOneAndUpdate(
        { _id: detail._id },
        data,
        { new: true },
      );
      res.json({
        data: updated,
        message: "Skill Updated Successfully",
        meta: null,
      });
    } catch (exception) {
      next(exception);
    }
  }

  async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const skillDetail = await SkillModel.findById(req.params.id);
      if (!skillDetail) {
        throw { code: 422, message: "Skill id is invalid" };
      }
      const del = await SkillModel.findOneAndDelete({ _id: req.params.id });
      res.json({
        data: del,
        message: "Skill Deleted successfully.",
        meta: null,
      });
    } catch (exception) {
      next(exception);
    }
  }
}

export default SkillController;