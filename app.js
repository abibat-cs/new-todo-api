require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();

    app.use(express.json());
app.use(cors('*'));

let todos = [
    {id: 1, task: 'Finish Week 4 slides', completed: false },
    {id: 2, task:'Deploy API (today!)', completed:true}
];
    app.get("/todos", (req, res)=> res.status(200).json(todos));

    app.post("/todos", (req, res)=>{

    })
    const PORT = process.env.PORT;
app.get("/", (req, res) => res.send ("Welcome to the todo API!"));

    app.listen(PORT, ()=>{
console.log(`API is live on ${PORT}`);
    });
