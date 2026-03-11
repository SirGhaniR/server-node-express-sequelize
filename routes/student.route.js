import express from "express";
import {
  show,
  index,
  store,
  update,
  destroy,
} from "../controllers/student.controller.js";

const router = express.Router();

router.get("/", index);
router.post("/", store);
router.get("/:id", show);
router.put("/:id", update);
router.delete("/:id", destroy);

export default router;
