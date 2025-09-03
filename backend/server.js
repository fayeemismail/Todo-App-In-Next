import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import todoRoute from './routes/todoRoutes.js';
import mongoose from 'mongoose';

dotenv.config();
const app = express();


app.use(cors());
app.use(express.json());

app.use('/api/todos', todoRoute);

mongoose.connect(process.env.MONGO_URI)
.then(() => {
    app.listen(process.env.PORT, () => console.log("Server running successfully!!", `On ${process.env.PORT}`))
})
.catch(error => console.log(error));