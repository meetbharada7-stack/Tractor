import { Router } from "express";
import {
  createTractor,
  deleteTractor,
  getTractor,
  listTractors,
  updateTractor
} from "../controllers/tractorController.js";

const router = Router();

router.get("/", listTractors);
router.get("/:id", getTractor);
router.post("/", createTractor);
router.put("/:id", updateTractor);
router.delete("/:id", deleteTractor);

export default router;

