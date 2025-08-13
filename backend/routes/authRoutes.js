import express from "express";

const router = express.Router();

import { register, login, dashboard } from "../Controllers/authController.js";
import verifyToken from "../middleware/verifyToken.js";

router.post("/register", register);
router.post("/login", login);
router.get("/dashboard", verifyToken, dashboard);

export default router;
