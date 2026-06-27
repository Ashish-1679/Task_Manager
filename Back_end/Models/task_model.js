const mongoose = require("mongoose");
const TaskSchema = mongoose.Schema({
    task:{
        type: String,
        required : true,
    },
    taskDone :{
        type:Boolean,
        required:true,
    },
    color:{
        type:String,
        enum:["red","blue","green"],
        default: "Blue",
    },
},{timestamps:true,});
const Task = mongoose.model("Task",TaskSchema);
module.exports = Task;