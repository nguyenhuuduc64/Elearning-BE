import { QuestionModel } from "@src/models/QuestionModel";
import { AnswerService } from "./AnswerService";
export class QuestionService{
    static async createQuestion(questionData: any) {
        const newQuestion = await QuestionModel.create(questionData);
        console.log("cau hoi moi", newQuestion)
        return newQuestion;
    
    }

    static async getQuestionByTestId(testId: string) {
        const questions = await QuestionModel.getQuestionByTestId(testId);
        return questions;
    }

    static async deleteQuestion(questionId: string) {
        const deleteQuestion = await QuestionModel.delete(parseInt(questionId));
        const answers = await AnswerService.deleteAnswer(questionId);
        return deleteQuestion;
    }

    

}