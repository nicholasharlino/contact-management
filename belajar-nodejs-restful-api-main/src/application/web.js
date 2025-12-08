import express from "express";
import { publicRouter } from "../route/public-api.js";
import { errorMiddleware } from "../middleware/error-middleware.js";
import { userRouter } from "../route/api.js";
import cors from "cors";

export const web = express();
web.use(express.json());
web.use(
  cors({
    origin: [
      "http://localhost:5173",
      "https://contact-management-eight-nu.vercel.app",
      "https://contact-management-7i08uj390-nicholas-harlinos-projects.vercel.app",
    ],
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    credentials: true,
  })
);

web.use(publicRouter);
web.use(userRouter);

web.use(errorMiddleware);
