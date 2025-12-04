import { TestModel } from "@src/models/TestModel";
import {QuestionService} from "./QuestionService";
import { QuestionModel } from "@src/models/QuestionModel";
import { AnswerService } from "./AnswerService";
export class TestService {
    
  static async createTest(testData: any) {
    // Logic to create a test
    const newTest = await TestModel.create(testData);
    const questions = testData.questions;
    for (const question of questions){
        const newQuestion = {
            content: question.question,
            test_id: newTest?.id
        }
        const questionResponse = await QuestionService.createQuestion(newQuestion);

        const answers = question.answers;
        for (let i = 0; i < question.answers.length; i++){
            console.log(questionResponse?.id)
            const newAnswer = {
                content: answers[i],
                is_correct: question.correct == i,
                question_id: questionResponse?.id
            }
            console.log(newAnswer)
            await AnswerService.createAnswer(newAnswer);
        }
    }

    console.log(questions)
    return newTest;
  }

  static async getTestById(testId: string) {
    // Logic to get a test by ID
  }

  static async updateTest(testId: string, testData: any) {
    // Logic to update a test by ID
  }

  static async deleteTest(testId: string) {
    const deleteTest = await TestModel.delete(parseInt(testId));
    const questions = await QuestionService.deleteQuestion(testId);
    return deleteTest;
  }

  static async deleteTestByCourseId(courseId: string) {
    const tests = await TestModel.findByCourseId(parseInt(courseId));
    console.log(tests)
  }


}