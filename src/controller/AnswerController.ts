import { Request, Response } from "express";
import { AnswerModel } from "@src/models/AnswerModel";
import { ResponseClient } from "@src/config/api";

export class AnswerController {
    static async getAnswersByQuestionId(req: Request, res: Response) {
        const questionId = req.params.questionId;
        // Logic to get answers by question ID
        const answers = await AnswerModel.findByQuestionId(parseInt(questionId));
        res.json(ResponseClient.create(200, "List of answers", answers))
    }
}