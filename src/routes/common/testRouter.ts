import { Router } from "express";
import TestController from "@src/controller/Test.controller";

const router = Router();

router.post("/", TestController.create);
router.get("/:courseId",TestController.getTestByCourseId )
router.post("/:testId/submit", TestController.gradeTest)
export default router;  