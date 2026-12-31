
import express from "express";
import {randomUUID} from "node:crypto"

const APP_PORT = process.env.APP_PORT;

const app = express();
app.use(express.json())

const TASKS = [];

app.get("/", (req, res)=>{
  res.json(process.env)   
})

app.post("/create", (req, res)=>{
  let task = new Object(req.body);
  
  task.id = randomUUID();

  TASKS.push(task)
  res.json({"status": "Created", 
    "task": task
  })
});

app.get("/list", (req, res)=> {
  res.json(TASKS)
})

app.listen(APP_PORT, ()=>{
  console.log(`Example app listening on port ${APP_PORT}`);
})
