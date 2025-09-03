import Todo from "../models/Todo.js"



export const getTodos = async(req, res) => {
    try {
        const todos = await Todo.find();
        res.json(todos)
    } catch (error) {
        console.log(error)
    }
};

export const createTodos = async(req, res) => {
    try {
        const text = req.body.text
        const todo = new Todo({ text: text });
        await todo.save();
        res.json(todo)
    } catch (error) {
        console.log(error, "Error on the create");
    }
};


export const completeTodo = async(req, res) => {
    try {
        const todoId = req.params.todoId;
        const todoData = await Todo.findById(todoId);
        todoData.completed = !todoData.completed;
        await todoData.save();
        res.json(todoData);
    } catch (error) {
        console.log(error, "Error on Completing todo");
    }
};


export const deleteTodo = async(req, res) => {
    try {
        const todoId = req.params.todoId;
        await Todo.findByIdAndDelete(todoId);
        res.json({ message: "Todo Deleted" });
    } catch (error) {
        console.log(error, "Error on deleting todo");
    }
};


export const fetchSingleTodo = async(req, res) => {
    try {
        const todoId = req.params.todoId;
        const todoData = await Todo.findById(todoId);
        res.json(todoData);
    } catch (error) {
        console.log(error);
    }
};