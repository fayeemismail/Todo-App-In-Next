import express from 'express';
import { completeTodo, createTodos, deleteTodo, fetchSingleTodo, getTodos } from '../controllers/todoController.js';


const router = express.Router();

router.get('/', getTodos);
router.post('/', createTodos);
router.put('/:todoId', completeTodo);
router.delete('/:todoId', deleteTodo);
router.get('/todo/:todoId', fetchSingleTodo);


export default router;