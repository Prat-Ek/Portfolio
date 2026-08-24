import { Router } from "express";
import AuthController from "./AuthController";
import loginCheck from "../../middleware/AuthMiddleware";
import bodyValidator from "../../middleware/ValidatorMiddleware";
import { LoginDTO } from "./AuthDTO";

const authRouter = Router()

const authCtrl = new AuthController()
authRouter.post('/login',bodyValidator(LoginDTO),authCtrl.login)
authRouter.post('/logout',loginCheck(),authCtrl.logout)
authRouter.get('/me', loginCheck(), authCtrl.me)

export default authRouter