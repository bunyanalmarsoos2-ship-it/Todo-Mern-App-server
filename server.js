import express from "express";
import morgan from "morgan";
import dotenv from "dotenv";
import colors from "colors";
import cors from "cors";
import testRoutes from "./routes/testRoutes.js";
import connectDB from "./config/db.js";
import userRoutes from "./routes/userRoutes.js";
import todoRoutes from "./routes/todoRoutes.js";
// rest object
const app = express();

// configuration of dotenv
dotenv.config();

// db connection
connectDB();

// middleware
app.use(express.json());
// app.use(cors());
app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  }),
);
app.use(morgan("dev"));

// route
app.use("/api/v1/test", testRoutes);
app.use("/api/v1/user", userRoutes);
app.use("/api/v1/todo", todoRoutes);

// port
const PORT = process.env.PORT || 8000;

// listen
app.listen(PORT, () => {
  console.log(
    ` Server is running in ${process.env.DEV_MODE} mode on PORT: ${PORT} `
      .bgYellow.black,
  );
});
