import Router from "express"
import { AnswerController } from "@src/controller/AnswerController"

const router = Router()

router.get("/question/:questionId", AnswerController.getAnswersByQuestionId)

export default router;