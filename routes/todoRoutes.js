import express from "express";
import {
  createTodoController,
  deleteTodoController,
  getAllTodosController,
  getTodoController,
  updateTodoController,
} from "../controllers/todoController.js";
import { AuthMiddleware } from "../middlewares/AuthMiddleware.js";

const router = express.Router();
// ^ create todo
router.post("/create", AuthMiddleware, createTodoController);
// ^ get single Todo
router.post("/getAll/:userId", AuthMiddleware, getTodoController);
// ^ get all Todos
router.post("/getAll", AuthMiddleware, getAllTodosController);
// ^ delete Todo
router.delete("/delete/:id", AuthMiddleware, deleteTodoController);
// ^ update todo
router.put("/update/:id", AuthMiddleware, updateTodoController);

export default router;
