import express from "express";
import protect from "../middleware/authMiddleware.js";
import { isAdmin } from "../middleware/adminMiddleware.js";
import { createUser, deleteUser, getAllUsers, updateUser } from "../controllers/adminController.js";


const router = express.Router();

router.get("/users",protect,isAdmin,getAllUsers);
router.post("/users",protect,isAdmin,createUser);
router.put("/user/:id",protect,isAdmin,updateUser);
router.delete("/user/:id",protect,isAdmin,deleteUser);

export default router;