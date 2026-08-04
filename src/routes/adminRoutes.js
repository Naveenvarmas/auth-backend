import express from "express";
import protect from "../middleware/authMiddleware.js";
import { isAdmin } from "../middleware/adminMiddleware.js";
import { createUser, deleteUser, getAllUsers, updateUser } from "../controllers/adminController.js";


const router = express.Router();

router.get("/users",protect,isAdmin,getAllUsers);
router.post("/users",protect,isAdmin,createUser);
router.put("/users/:id",protect,isAdmin,updateUser);
router.delete("/users/:id",protect,isAdmin,deleteUser);

export default router;