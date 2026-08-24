import type { Request, Response, NextFunction } from "express";
import type { IAuthRequest } from "../../middleware/AuthMiddleware";
import CertificationModel from "./CertificationModel";

class CertificationController {
  async store(req: IAuthRequest, res: Response, next: NextFunction) {
    try {
      const data = req.body;
      data.createdBy = req.loggedInUser?._id;

      const certificationObj = new CertificationModel(data);
      await certificationObj.save();

      res.json({
        data: certificationObj,
        message: "Certification Created successfully",
        meta: null,
      });
    } catch (exception) {
      next(exception);
    }
  }

  async listAll(_req: Request, res: Response, next: NextFunction) {
    try {
      const data = await CertificationModel.find()
        .populate("createdBy", ["_id", "firstName", "lastName", "username", "email"])
        .sort({ createdAt: "asc" });

      res.json({
        data,
        message: "Certification List",
        meta: null,
      });
    } catch (exception) {
      next(exception);
    }
  }

  async FElistAll(_req: Request, res: Response, next: NextFunction) {
    try {
      const data = await CertificationModel.find().sort({ createdAt: "asc" });

      res.json({
        data: data.map((item) => ({
          _id: item._id,
          title: item.title,
          issuer: item.issuer,
          year: item.year,
        })),
        message: "Certification List",
        meta: null,
      });
    } catch (exception) {
      next(exception);
    }
  }

  async show(req: Request, res: Response, next: NextFunction) {
    try {
      const detail = await CertificationModel.findById(req.params.id);
      if (!detail) {
        throw { code: 422, message: "Certification id is invalid" };
      }
      res.json({
        data: detail,
        message: "Certification Detail",
        meta: null,
      });
    } catch (exception) {
      next(exception);
    }
  }

  async update(req: IAuthRequest, res: Response, next: NextFunction) {
    try {
      const detail = await CertificationModel.findById(req.params.id);
      if (!detail) {
        throw { code: 422, message: "Certification does not exists" };
      }
      const data = req.body;
      data.updatedBy = req.loggedInUser?._id;

      const updated = await CertificationModel.findOneAndUpdate(
        { _id: detail._id },
        data,
        { new: true },
      );
      res.json({
        data: updated,
        message: "Certification Updated Successfully",
        meta: null,
      });
    } catch (exception) {
      next(exception);
    }
  }

  async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const detail = await CertificationModel.findById(req.params.id);
      if (!detail) {
        throw { code: 422, message: "Certification id is invalid" };
      }
      const del = await CertificationModel.findOneAndDelete({ _id: req.params.id });
      res.json({
        data: del,
        message: "Certification Deleted successfully.",
        meta: null,
      });
    } catch (exception) {
      next(exception);
    }
  }
}

export default CertificationController;