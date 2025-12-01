import authRouter from "./authRouter";
import courseRouter from "./courseRouter";
const route = (app: any) => {
    app.use("/auth", authRouter);
    app.use("/courses", courseRouter);
}

export default route;