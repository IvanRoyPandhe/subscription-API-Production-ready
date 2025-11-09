import { Router } from "express";

import { signUp, signIn, sigOut } from "../controllers/auth.controller.js";

const authRouter = Router()

authRouter.post('/sign-up', signUp)
authRouter.post('/sign-in', signIn)
authRouter.post('/sign-out', sigOut)

export default authRouter;