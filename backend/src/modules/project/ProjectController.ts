import type { Request, Response, NextFunction } from "express";
import type { IAuthRequest } from "../../middleware/AuthMiddleware";
import ProjectModel from "./ProjectModel";
import { appConfig } from "../../config/config";

const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/[\s_]+/g, "-")
    .replace(/-+/g, "-");

const resolveProjectData = (
  data: Record<string, unknown>,
  files: unknown,
) => {
  if (typeof data.tech === "string") {
    try {
      const parsed = JSON.parse(data.tech);
      data.tech = Array.isArray(parsed) ? parsed : [];
    } catch {
      data.tech = [];
    }
  }
  const image = data.image;
  if (image !== undefined && typeof image !== "string") {
    delete data.image;
  } else if (
    typeof image === "string" &&
    image.startsWith("/uploads/") &&
    appConfig.assetsUrl
  ) {
    data.image = `${appConfig.assetsUrl}${image}`;
  }
  const fileMap = files as { image?: Express.Multer.File[] } | undefined;
  if (fileMap?.image?.[0]) {
    data.image = `${appConfig.assetsUrl ?? ""}/uploads/project/${fileMap.image[0].filename}`;
  }
  return data;
};

class ProjectController {
  async store(req: IAuthRequest, res: Response, next: NextFunction) {
    try {
      const data = resolveProjectData(
        req.body as Record<string, unknown>,
        req.files,
      );
      data.createdBy = req.loggedInUser?._id;
      data.slug = slugify(String(data.title));

      const projectObj = new ProjectModel(data);
      await projectObj.save();

      res.json({
        data: projectObj,
        message: "Project Created successfully",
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
            { title: new RegExp(req.query.q as string, "i") },
            { slug: new RegExp(req.query.q as string, "i") },
          ],
        };
      }

      if (req.query.status) {
        filter = {
          ...filter,
          status: req.query.status,
        };
      }

      if (req.query.featured) {
        filter = {
          ...filter,
          featured: req.query.featured === "true",
        };
      }

      const page = Number(req.query.page || 1);
      const limit = Number(req.query.limit || 30);
      const skip = (page - 1) * limit;

      const data = await ProjectModel.find(filter)
        .populate("createdBy", ["_id", "firstName", "lastName", "username", "email"])
        .populate("updatedBy", ["_id", "firstName", "lastName", "username", "email"])
        .sort({ createdAt: "desc" })
        .skip(skip)
        .limit(limit);
      const totalCount = await ProjectModel.countDocuments(filter);

      res.json({
        data: data.map((project) => ({
          _id: project._id,
          title: project.title,
          slug: project.slug,
          description: project.description,
          tech: project.tech,
          image: project.image,
          featured: project.featured,
          status: project.status,
          createdBy: project.createdBy,
          updatedBy: project.updatedBy,
          createdAt: project.createdAt,
          updatedAt: project.updatedAt,
        })),
        message: "Project List",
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
      let filter = {
        status: "published",
      } as Record<string, unknown>;

      if (req.query.q) {
        filter = {
          ...filter,
          $or: [
            { title: new RegExp(req.query.q as string, "i") },
            { slug: new RegExp(req.query.q as string, "i") },
          ],
        };
      }

      if (req.query.tech) {
        filter = {
          ...filter,
          tech: req.query.tech,
        };
      }

      if (req.query.featured) {
        filter = {
          ...filter,
          featured: req.query.featured === "true",
        };
      }

      const page = Number(req.query.page || 1);
      const limit = Number(req.query.limit || 7);
      const skip = (page - 1) * limit;

      const data = await ProjectModel.find(filter)
        .sort({ featured: "desc", createdAt: "desc" })
        .skip(skip)
        .limit(limit);
      const totalCount = await ProjectModel.countDocuments(filter);

      res.json({
        data: data.map((project) => ({
          _id: project._id,
          title: project.title,
          slug: project.slug,
          description: project.description,
          tech: project.tech,
          image: project.image,
          featured: project.featured,
          status: project.status,
        })),
        message: "Project List",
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

  async show(req: Request, res: Response, next: NextFunction) {
    try {
      const projectDetail = await ProjectModel.findById(req.params.id).populate(
        "createdBy",
        ["_id", "firstName", "lastName", "username", "email"],
      );
      if (!projectDetail) {
        throw { code: 422, message: "Project id is invalid" };
      }
      res.json({
        data: projectDetail,
        message: "Project Detail",
        meta: null,
      });
    } catch (exception) {
      next(exception);
    }
  }

  async update(req: IAuthRequest, res: Response, next: NextFunction) {
    try {
      const detail = await ProjectModel.findById(req.params.id);
      if (!detail) {
        throw { code: 422, message: "Project does not exists" };
      }
      const data = resolveProjectData(
        req.body as Record<string, unknown>,
        req.files,
      );
      data.updatedBy = req.loggedInUser?._id;

      if (data.title && data.title !== detail.title) {
        data.slug = slugify(String(data.title));
      }

      const updated = await ProjectModel.findOneAndUpdate(
        { _id: detail._id },
        data,
        { new: true },
      );
      res.json({
        data: updated,
        message: "Project Updated Successfully",
        meta: null,
      });
    } catch (exception) {
      next(exception);
    }
  }

  async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const projectDetail = await ProjectModel.findById(req.params.id);
      if (!projectDetail) {
        throw { code: 422, message: "Project id is invalid" };
      }
      const del = await ProjectModel.findOneAndDelete({ _id: req.params.id });
      res.json({
        data: del,
        message: "Project Deleted successfully.",
        meta: null,
      });
    } catch (exception) {
      next(exception);
    }
  }

  async counts(req: Request, res: Response, next: NextFunction) {
    try {
      const [total, published, unpublished] = await Promise.all([
        ProjectModel.countDocuments(),
        ProjectModel.countDocuments({ status: "published" }),
        ProjectModel.countDocuments({ status: "unpublished" }),
      ]);
      res.json({
        detail: {
          total,
          published,
          unpublished,
        },
        message: "Project counts fetched",
        meta: null,
      });
    } catch (exception) {
      next(exception);
    }
  }
}

export default ProjectController;