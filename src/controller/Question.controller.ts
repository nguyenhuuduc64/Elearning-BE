import { ResponseClient } from "@src/config/api";
import { QuestionModel } from "@src/models/QuestionModel";
import { QuestionService } from "@src/services/QuestionService";
import { Request, Response } from "express";

export class QuestionController {
    static async getQuestionByTestId(req: Request, res: Response) {
        const testId = req.params.testId;
        // Logic to get questions by test ID
        const questions = await QuestionService.getQuestionByTestId(testId);
        res.json(ResponseClient.create(200, "List of questions", questions));
    
    }
}