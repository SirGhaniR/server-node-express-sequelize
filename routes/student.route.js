import express from "express";
import {
  show,
  index,
  store,
  update,
  destroy,
  generateToken,
} from "../controllers/student.controller.js";
import { authMiddleware } from "../middleware/auth.middleware.js";

const router = express.Router();

router.get("/", authMiddleware, index);
router.post("/", authMiddleware, store);
router.get("/:id", authMiddleware, show);
router.put("/:id", authMiddleware, update);
router.delete("/:id", authMiddleware, destroy);

router.put("/generate", generateToken);

export default router;
