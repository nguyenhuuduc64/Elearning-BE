import { QuestionController } from "@src/controller/Question.controller";
import authRouter from "./authRouter";
import courseRouter from "./courseRouter";
import testRouter from "./testRouter";
import questionRouter from "./questionRouter";
import answerRouter from "./answerRouter";

const route = (app: any) => {
    app.use("/auth", authRouter);
    app.use("/courses", courseRouter);
    app.use("/tests", testRouter);
    app.use("/questions", questionRouter)
    app.use("/answers", answerRouter)
}

export default route; 