import { CourseModel } from "@src/models/CourseModel";
import {QuestionService} from "./QuestionService";
import { TestService } from "./TestService";
export class CourseService {
    static async deleteCourse(courseId: string) {
        const deleteCourse = await CourseModel.delete(parseInt(courseId));
        const questions = await TestService.deleteTestByCourseId(courseId);
        return deleteCourse;
    }
}