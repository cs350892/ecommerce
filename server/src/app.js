import express from "express";
import "express-async-errors";
import dotenv from "dotenv";
import cors from "cors";
import morgan from "morgan";
import helmet from "helmet";
import compression from "compression";
import cookieParser from "cookie-parser";
import routes from "./routes/index.js";
import unknownEndpoint from "./middleware/unKnownEndpoint.js";
import { handleError } from "./helpers/error.js";
dotenv.config();

const app = express();

app.set("trust proxy", 1);
app.use(cors({ credentials: true, origin: true }));

app.use(express.json());
app.use(morgan("dev"));
app.use(compression());
app.use(helmet());
app.use(cookieParser());

app.use("/api", routes);
app.get("/", (req, res) => {
    res.send("Hello customers...............")
})

app.use(unknownEndpoint);
app.use(handleError);

export default app;