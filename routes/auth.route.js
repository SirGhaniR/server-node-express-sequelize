import express from "express";
import self from "../utils/validation.js";
import { login, register } from "../controllers/auth.controller.js";

const router = express.Router();
const { registerValidation, loginValidation } = self;

router.post("/register", registerValidation, register);

router.post("/login", loginValidation, login);

export default router;
