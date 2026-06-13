// ^ create Todo Controller
import todoModel from "../models/todoModel.js";
export const createTodoController = async (req, res) => {
  try {
    const { title, description, createdBy } = req.body;
    if (!title || !description) {
      return res.status(500).send({
        success: false,
        message: "Please provide title and description",
      });
    }
    const todo = new todoModel({ title, description, createdBy });
    const result = await todo.save();
    res.status(201).send({
      success: true,
      message: "Your task has been created",
      result,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error in create todo api",
      error,
    });
  }
};

// ^ get all Todo Controller
export const getAllTodosController = async (req, res) => {
  try {
    // ^ find task
    const todos = await todoModel.find({});
    if (!todos) {
      return res.status(404).send({
        success: true,
        message: "You have no todos",
      });
    }
    res.status(200).send({
      success: true,
      message: "Your Todos",
      todos,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error in get Todo Api",
    });
  }
};
// ^ get single Todo Controller
export const getTodoController = async (req, res) => {
  try {
    // ^ get id
    const { userId } = req.params;
    // ^ validate
    if (!userId) {
      return res.status(404).send({
        success: false,
        message: "No user found with this id",
      });
    }

    // ^ find task
    const todos = await todoModel.find({ createdBy: userId });
    if (!todos) {
      return res.status(404).send({
        success: true,
        message: "You have no todos",
      });
    }
    res.status(200).send({
      success: true,
      message: "Your Todos",
      todos,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error in get Todo Api",
    });
  }
};

// ^ delete Controller
export const deleteTodoController = async (req, res) => {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(404).send({
        success: false,
        message: "No Todo found with this id",
      });
    }
    // ^ find id
    const todo = await todoModel.findByIdAndDelete({ _id: id });
    if (!todo) {
      return res.status(404).send({
        success: false,
        message: "No Task Found",
      });
    }
    res.status(200).send({
      success: true,
      message: "Your task has been deleted",
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      error,
      message: "Error in delete Todo Api",
    });
  }
};

// ^ update Todo Controller
export const updateTodoController = async (req, res) => {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(404).send({
        success: false,
        message: "Please provide todo id",
      });
    }
    const data = req.body;
    const todo = await todoModel.findByIdAndUpdate(
      id,
      { $set: data },
      { returnDocument: false },
    );
    res.status(200).send({
      success: true,
      message: "Your task has been updated",
      todo,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      error,
      message: "Error in update Api",
    });
  }
};
