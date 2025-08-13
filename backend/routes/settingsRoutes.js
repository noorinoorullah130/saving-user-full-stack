import express from "express";
import { changeUsernameAndPassword } from "../controllers/settingsController.js";
import verifyToken from "../middleware/verifyToken.js";

const router = express.Router();

router.put("/updateuserpassword", verifyToken, changeUsernameAndPassword);

export default router;
