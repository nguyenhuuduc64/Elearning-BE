import { ResponseClient } from '@src/config/api';
import { Request, Response } from 'express';
import { TestModel } from '@src/models/TestModel';
import { TestService } from '@src/services/TestService';
import { BaseModel } from '@src/models/common/BaseModel';
import { AnswerService } from '@src/services/AnswerService';
import { AnswerModel } from '@src/models/AnswerModel';
import { QuestionModel } from '@src/models/QuestionModel';



class TestController{
    static async create(req: Request, res: Response){
        try {
            const test = req.body;
            const newTest = await TestService.createTest(test);
            res.json(ResponseClient.create(201, "Test created successfully", newTest))
        } catch (error) {
            res.json(ResponseClient.create(400, error, null))
        }
    }

    static async getTestByCourseId(req: Request, res: Response){
        try {
            const courseId = req.params.courseId;
            const tests = await TestModel.findByCourseId(parseInt(courseId));
            res.json(ResponseClient.create(200, "List of tests", tests))


        } catch (error) {
            res.json(ResponseClient.create(400, error, null))
        }
    }

    static async gradeTest(req: Request, res: Response) {
        try {
            const testId = req.body.test_id;
            const answers = req.body.answers;  // { '22': 57, '23': 61 }

            const questionIds = Object.keys(answers);

            let total = questionIds.length;
            let correctCount = 0;

            const correctQuestions: any[] = [];
            const wrongQuestions: any[] = [];

            for (const qId of questionIds) {
                const questionId = parseInt(qId);
                const userAnswerId = answers[qId];

                // Lấy câu hỏi
                const question = await QuestionModel.findById(questionId);

                // Lấy danh sách đáp án
                const answerList = await AnswerModel.findByQuestionId(questionId);

                // Lấy đáp án đúng
                const correctAnswer = answerList.find(a => a.is_correct == 1);

                // Lấy nội dung đáp án mà client chọn
                const userAnswer = answerList.find(a => a.id === userAnswerId);

                const isCorrect = correctAnswer && correctAnswer.id === userAnswerId;

                const detail = {
                    question_id: questionId,
                    question_content: question?.content,
                    user_answer_id: userAnswerId,
                    user_answer_content: userAnswer?.content,
                    correct_answer_id: correctAnswer?.id,
                    correct_answer_content: correctAnswer?.content
                };

                if (isCorrect) {
                    correctCount++;
                    correctQuestions.push(detail);
                } else {
                    wrongQuestions.push(detail);
                }
            }

            const score = Math.round((correctCount / total) * 10);

            return res.json(
                ResponseClient.create(200, "Chấm điểm thành công", {
                    total,
                    correct: correctCount,
                    wrong: total - correctCount,
                    score,
                    correct_questions: correctQuestions,
                    wrong_questions: wrongQuestions
                })
            );

        } catch (error) {
            return res.json(ResponseClient.create(400, error, null));
        }
    }



}

export default TestController;