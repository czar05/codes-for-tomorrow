import { Router } from "express";
import { login, logout } from "../controllers/auth.controller";

const router = Router();
import bcrypt from "bcrypt";
import User from "../models/user.model";


router.post("/login", login);
router.post("/logout", logout);

export default router;