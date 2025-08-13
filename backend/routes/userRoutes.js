import express from "express";
import {
    deleteUser,
    getAllSavedUsers,
    getSingleUser,
    saveNewUser,
    updateUser,
} from "../controllers/userController.js";
import verifyToken from "../middleware/verifyToken.js";

const router = express.Router();

router.post("/savenewuser", verifyToken, saveNewUser);
router.get("/getallusers", verifyToken, getAllSavedUsers);
router.delete("/deleteuser/:id", verifyToken, deleteUser);
router.get("/getsingleuser/:id", verifyToken, getSingleUser);
router.put("/updateuser/:id", verifyToken, updateUser);

export default router;
