import {CourseModel} from "../models/CourseModel";
import {ResponseClient} from '../config/api'
import { Request, Response } from 'express';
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
        console.log("Creating course with data:", req.body);
        const courseData = req.body;
        const newCourse = await CourseModel.create(courseData); 
        console.log((ResponseClient.create(201, "Course created successfully", newCourse)))
        res.status(201).json(ResponseClient.create(201, "Course created successfully", newCourse));
    }

    static async updateCourse(req: Request, res: Response){
        console.log("Updating course with data:", req.body);
        const courseId = req.params.id;
        const courseData = req.body;
        // Logic to update a course by ID
        const updateCourse = await CourseModel.update( courseData);
        console.log("course updated", updateCourse)
        res.json(ResponseClient.create(200, "Course updated successfully", updateCourse));
    }
    static async deleteCourse(req: Request, res: Response){
        const courseId = req.params.id;
        // Logic to delete a course by ID
        const deleteCourse = await CourseModel.delete(parseInt(courseId));
        res.send(`Course with ID: ${courseId} deleted successfully`);
    }

}
