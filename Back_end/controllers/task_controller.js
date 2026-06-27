const Task = require("../models/task_model");
const getAllTask = async (req,res) => {
    try{
        const tasks= await Task.find({});
        res.status(200).json(tasks);
    }
    catch(error){
        res.status(500).json({message: error.message}); 
    }
};
const getbyid = async (req,res) => {
     try{
        const id= req.params.id;
        const task =await Task.findById(id);
        res.status(200).json(task);
    }
    catch(error){
        res.status(500).json({message:error.message});
    }
};

const createAtask = async (req,res) => {
       try{
        const task = await Task.create(req.body);
        res.status(200).json(task);
    }
    catch(error){
        res.status(500).json({message: error.message});
    }
};
const deleteAtask= async (req,res) => {
          try{
         const id= req.params.id;
         const task = await Task.findByIdAndDelete(id);
         if(!task) return res.status(404).json({message:"Task Not Found"});
          return res.status(200).json({message:"Task is Deleted"});
    }
    catch(error){
        res.status(500).json({message:error.message});
    } 
};
const updateAtask = async (req,res) => {
    try{
        const id = req.params.id;
          const task= await Task.findByIdAndUpdate(id,req.body);
          if(!task) return res.status(404).json({message:"Task Not Found"});
const updatedTask= await Task.findById(id);
res.status(200).json(updatedTask);
    }
    catch(error){
res.status(500).json({message:error.message});
    }
};
const deleteAllTasks = async (req,res)=>{
    try{
        await Task.deleteMany({});
        res.status(200).json({message: "All Tasks Deleted"});
    }
    catch(error){
        res.status(500).json({message:error.message
        });
    }
}
module.exports={getAllTask,getbyid,createAtask,deleteAtask,updateAtask,deleteAllTasks};