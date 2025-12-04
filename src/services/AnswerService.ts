import { AnswerModel, IAnswer } from "@src/models/AnswerModel";
export class AnswerService {
    
  static async createAnswer(answerData: any) {
    // Logic to create an answer
    const newAnswer = await AnswerModel.create(answerData);
    return newAnswer;
  }
  static async deleteAnswer(answerId: string) {
    const deleteAnswer = await AnswerModel.delete(parseInt(answerId));
    return deleteAnswer;
  }

  static async getCorrectAnswer(questionId: number) {
    const answers = await AnswerModel.findByQuestionId(questionId);
    const correctAnswer = answers.find((answer: IAnswer) => answer.is_correct == 1);
    return correctAnswer;
  }
}