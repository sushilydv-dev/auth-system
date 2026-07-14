import express from "express"
import { signup, login, verify, dashboard, profile } from "../controllers/authController.js"
import { authenticateToken } from "../middlewares/authMiddleware.js"

const authRouter = express.Router()

authRouter.post("/signup", signup)
authRouter.post("/login", login)


authRouter.use(authenticateToken)

authRouter.get("/verify", verify)
authRouter.get("/dashboard", dashboard)
authRouter.get("/profile", profile)

export default authRouter