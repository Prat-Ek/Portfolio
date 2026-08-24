import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { appConfig } from "../config/config";
import UserModel from "../users/UserModel";
import type { Document, Types } from "mongoose";

type ImageType = {
  url: string;
};

type AddressType = {
  address?: string;
  city?: string;
  state?: string;
  country?: string;
};

interface ILoggedInUser {
  _id: Types.ObjectId;
  firstName: string;
  lastName: string;
  username: string;
  email: string;
  image?: ImageType;
  address?: AddressType;
  birthDate?: Date;
  gender?: string;
  status?: string;
  phone?: string;
}

interface IAuthRequest extends Request {
  loggedInUser?: ILoggedInUser;
}

export type { IAuthRequest };

type UserDocument = Document & ILoggedInUser;

export default function loginCheck() {
  return async (req: IAuthRequest, res: Response, next: NextFunction) => {
    try {
      let token = req.headers["authorization"];

      if (!token) {
        throw { code: 401, message: "Login requried" };
      }
      // "Bearer token".replace("Bearer ", "") => "token".trim() => "token"
      // "Bearer token".replace("Bearer", "") => " token".trim() => "token"
      token = token.replace("Bearer ", "").trim();

      // verify
      const data = jwt.verify(token, appConfig.jwtSecret as string);

      // verfiried
      const userDetail = (await UserModel.findById(
        (data as jwt.JwtPayload).sub,
      )) as unknown as UserDocument | null;
      if (!userDetail) {
        throw { message: "User not found", code: 401 };
      }
      req.loggedInUser = {
        image: userDetail.image,
        address: userDetail.address,
        status: userDetail.status,
        phone: userDetail.phone,
        username: userDetail.username,
        email: userDetail.email,
        birthDate: userDetail.birthDate,
        gender: userDetail.gender,
        firstName: userDetail.firstName,
        lastName: userDetail.lastName,
        _id: userDetail._id,
      };

      next();
    } catch (exception) {
      // customise
      if (exception instanceof jwt.JsonWebTokenError) {
        next({ code: 401, message: exception.message });
      } else {
        next(exception);
      }
    }
  };
}