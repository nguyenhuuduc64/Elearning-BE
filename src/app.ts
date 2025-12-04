import express from "express";
import "dotenv/config";
import { initializeDatabase } from "./database/initialize";
import route from "./routes/common";
import cookieParser from "cookie-parser";
import cors from "cors";


const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(cors({
          origin: 'http://localhost:3000',
          credentials: true
        }));
route(app)
initializeDatabase().then(() => {
  app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
    console.log(`📚 Courses API: http://localhost:${PORT}/courses`);
  });
});
