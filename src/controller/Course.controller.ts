import {CourseModel} from "../models/CourseModel";
import {ResponseClient} from '../config/api'
import { Request, Response } from 'express';
import { TestModel } from "@src/models/TestModel";
import { QuestionModel } from "@src/models/QuestionModel";
import { AnswerModel } from "@src/models/AnswerModel";
export class CourseController{
    static async getCourses(req: Request, res: Response){
        // Logic to get all courses
        try {
            const course = await CourseModel.findAll();
            res.json(ResponseClient.create(200, "List of courses", course))
            
        } catch (error) {
            res.json(ResponseClient.create(400, error.message, null))
        }        
    }
    static getCourseById(req: Request, res: Response){
        const courseId = req.params.id;
        // Logic to get a course by ID
        res.send(`Course details for ID: ${courseId}`);
    }
    static async  createCourse(req: Request, res: Response){
        const courseData = req.body;
        const newCourse = await CourseModel.create(courseData); 
        res.status(201).json(ResponseClient.create(201, "Course created successfully", newCourse));
    }

    static async updateCourse(req: Request, res: Response){
        const courseId = req.params.id;
        const courseData = req.body;
        // Logic to update a course by ID
        const updateCourse = await CourseModel.update( courseData);
        res.json(ResponseClient.create(200, "Course updated successfully", updateCourse));
    }
    static async deleteCourse(req: Request, res: Response) {
        const courseId: number = Number(req.params.id);
        const tests = await TestModel.findByCourseId(courseId);
        if (tests.length === 0) {
            console.log("Course không có test nào");
        }

        for (const test of tests) {
            console.log("Test:", test);
            const questions = await QuestionModel.getQuestionByTestId(test.id);
            if (questions.length === 0) {
                console.log(`Test ${test.id} không có câu hỏi nào`);
            }
            for (const q of questions) {
                const answers = await AnswerModel.findByQuestionId(q.id);
                if (answers.length === 0) {
                    console.log(`Question ${q.id} không có answer nào`);
                }
                for (const a of answers) {
                    await AnswerModel.delete(a.id);
                }
                await QuestionModel.delete(q.id);
            }
            await TestModel.delete(test.id);
        }
        await CourseModel.delete(courseId);
        res.send(`Course with ID: ${courseId} deleted successfully`);
    }
}
