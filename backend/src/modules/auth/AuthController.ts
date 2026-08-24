import bcrypt from "bcryptjs";
import { Request, Response, NextFunction,} from "express";
import UserModel from "../../users/UserModel";
import jwt from "jsonwebtoken";
import { appConfig } from "../../config/config";
import { LoginDTO } from "./AuthDTO";
import type { IAuthRequest } from "../../middleware/AuthMiddleware";

class AuthController {
  login = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { username, password } = LoginDTO.parse(req.body);
      const userDetails = await UserModel.findOne({
        $or: [
          { username: username },
          { email: username },
          { phone: username },
        ],
      }).select("+password");
      if (!userDetails) {
        throw {
          code: 422,
          message: "User not registered",
        };
      }
      if (!bcrypt.compareSync(password, userDetails.password)) {
        throw {
          code: 422,
          message: "Password wrong",
        };
      }
      const accessToken = jwt.sign(
        { sub: userDetails._id },
        appConfig.jwtSecret as string,
        {
          expiresIn: "2h",
        },
      );
      const refreshToken = jwt.sign(
        { sub: userDetails._id },
        appConfig.jwtSecretRefresh as string,
        {
          expiresIn: "1d",
        },
      );
      res.json({
        data: {
          accessToken,
          refreshToken,
        },
        message: "You are loggedIn.",
      });
    } catch (exception) {
      next(exception);
    }
  };
  logout = async (req: Request, res: Response, next: NextFunction) => {
    try {
      res.json({
        detail: null,
        message: "You have been logged out.",
        meta: null,
      });
    } catch (exception) {
      next(exception);
    }
  };
  me = async (req: Request, res: Response, next: NextFunction) => {
    try {
      res.json((req as IAuthRequest).loggedInUser);
    } catch (exception) {
      next(exception);
    }
  };
}
export default AuthController;
