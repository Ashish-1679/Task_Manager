const express = require("express");
const app= express();
app.use(express.json());
const URL ="mongodb://127.0.0.1:27017/task-manager";
const {connectToDb} = require("./Db/db");
connectToDb(URL);
const cors = require("cors");
app.use(cors({
    origin: "http://localhost:8000",
}));
app.use(cors());

const TaskRoute = require("./routes/task_route");


const PORT= 7000;

app.use("/api/tasks",TaskRoute);



app.listen(PORT,()=>{
    console.log("Server is Started");
});