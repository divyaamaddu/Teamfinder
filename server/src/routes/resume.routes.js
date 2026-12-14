import { Router } from "express";
import auth from "../middleware/auth.js";
import validate from "../middleware/validate.js";
import {
  createResumeSchema,
  updateResumeSchema,
} from "../validators/resume.schemas.js";
import * as controller from "../controllers/resume.controller.js";

const router = Router();

router.use(auth);

router.post("/", validate(createResumeSchema), controller.create);
router.get("/", controller.get);
router.patch("/", validate(updateResumeSchema), controller.update);
router.delete("/", controller.remove);

router.post("/parse", controller.parse);

export default router;