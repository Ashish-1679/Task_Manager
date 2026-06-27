import {useState,useEffect} from "react";
import axios from "axios";
import {FaTrash, FaRegCircle,FaCheckCircle,FaTasks} from "react-icons/fa";
import {toast} from "react-toastify";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
const App = ()=>{
//useState Hooks
  const [tasks,setTasks]= useState([]);
  const [task,setTask] = useState("");
  const [color,setColor] = useState("blue");
const API_URL = "http://localhost:7000/api/tasks";
//fetch tasks
const fetchTasks = async ()=>{
  try{
    const res = await axios.get(API_URL);
    setTasks(res.data);
  }
  catch(error){
    console.error("Error Fetching Tasks",error);
  }
};
const colorStyles={
  red: {
     text: "text-red-400",
     border: "border-red-400",
  },
  blue:{
    text:"text-blue-500",
    border:"border-blue-500",
  },
   green:{
    text:"text-green-500",
    border:"border-green-500",
  }

};
const handleSubmit = async (e)=>{
  e.preventDefault();
  try{
if(!task){
  toast.error("You must write a task",{
    style:{
      background:"#030712",
      color: "tomato",
      fontSize:"16px",
      orderRadius:"8px",
    },
  });
  return ;
}
const res = await axios.post(API_URL,{
  task:task,
  color:color,
  taskDone : false,
});
console.log("Task Created",res.data);
setTask("");
  setColor("blue");
  fetchTasks();

  }
  catch(error){
console.error("Error creating task",error);
  }
}
const handleDelete= async(id)=>{
  try{
      if(window.confirm('Are You Sure?')){
        await axios.delete(`${API_URL}/${id}`);
        fetchTasks();
      }
  }
  catch(error){
    console.error("Error deleting task",error);
  }
}
const markAsDone = async(task)=>{
  try{
    await axios.put(`${API_URL}/${task._id}`,{
      taskDone: !task.taskDone,
    });
    fetchTasks();
  }
  catch(error){
    console.error("Error updating task: ",error);
  }
};
const clearAll = async ()=>{
   try{
   if(window.confirm("Are you sure you want to delete all tasks")){
    await axios.delete(API_URL);
    fetchTasks();
   }
   }
   catch(error){
    console.error("Error Clearing Tasks",error);
   }
}
useEffect(()=>{
  fetchTasks();
},[]);


  return (
<div className="py-50 px-10 min-h-screen w-full bg-gray-900 flex items-center justify-center text-white">
  {/*Header*/}
  <div className="w-250">
      {/*Header*/}
    <div className="bg-gray-800 w-full h-fit p-5 rounded-xl flex items-center justify-between gap-5">
      <div>
        <h1 className="text-3xl mb-2">Task Planner</h1>
        <p className="text-sm text-zinc-400">
          Use This App to remember whatever you want to do
        </p>
      </div>
      <div className="text-5xl text-gray-400">
        <FaTasks/>
      </div>
    </div>
     {/*Form*/}
   <form onSubmit={handleSubmit} className="bg-gray-800 flex justify-between gap-5 p-5 rounded-xl mt-3 w-full">
<input type="text" placeholder="Write your Task here..." className="px-3 py-2 bg-gray-900 w-full rounded-md outline-none" value={task}
onChange={(e)=>setTask(e.target.value)}
/>
      {/*colors*/}
      <div className="flex items-center gap-4">
        {/*colors choosing Red*/}
        <label className="cursor-pointer">
          <input 
          type="radio"
          name='color'
          value="red"
          checked = {color === "red"}
onChange={(e) => setColor(e.target.value)} className="hidden" />
          <span   className={`w-6 h-6 rounded-full bg-red-500 block ${
              color==="red"
              ? "border-2 border-white"
              : "border-2 border-transparent"
            }`}> 
          
          </span>
        </label>
         {/*colors choosing Blue*/}
        <label className="cursor-pointer">
          <input 
          type="radio"
          name='color'
          value="blue"
          checked = {color === "blue"}
onChange={(e) => setColor(e.target.value)} className="hidden" />
          <span   className={`w-6 h-6 rounded-full bg-blue-500 block ${
              color==="blue"
              ? "border-2 border-white"
              : "border-2 border-transparent"
            }`}> 
          
          </span>
        </label>
         {/*colors choosing Green*/}
        <label className="cursor-pointer">
          <input 
          type="radio"
          name='color'
          value="green"
          checked = {color === "green"}
onChange={(e) => setColor(e.target.value)} className="hidden" />
          <span   className={`w-6 h-6 rounded-full bg-green-400 block ${
              color==="green"
              ? "border-2 border-white"
              : "border-2 border-transparent"
            }`}> 
          
          </span>
        </label>
      </div>

<button className="bg-red-600 hover:bg-red-700 px-3 py-2 rounded-md cursor-pointer">
  {" "}Submit{" "}
</button>
   </form>

{/*Tasks*/}
<ul className="flex flex-col gap-2 w-full mt-3">
  {tasks
  .sort((a,b)=>new Date(b.createdAt) - new Date(a.createdAt))
  .map((task)=>(
      
  <li key={task._id} className="w-full bg-gray-950 px-6 py-5 rounded-xl flex justify-between" >
    {/*Content*/}
 <div className = {`border-l-5 ${colorStyles[task.color].border} pl-3 rounded-md `}>
<p className={`${!task.taskDone ? "text-xl mb-1" : "text-xl mb-1 line-through text-gray-400"}`}>
         {task.task}
  </p>
  <span className="text-sm text-zinc-400">Created On</span>{" "}
  <span className={`text-sm ${colorStyles[task.color].text} font-bold`}>
    {new Date(task.createdAt).toLocaleString("en-US",{
      weekday : "long",
    })}
    </span>{" "}
  <span className={`text-sm ${colorStyles[task.color].text} font-bold`}>
    {new Date(task.createdAt).toLocaleDateString("en-US",{
      day: "2-digit",
      month:"long",
      year:"numeric",
    })}{" "}
    -{" "}
    {new Date(task.createdAt).toLocaleTimeString("en-US",{
      hour:"2-digit",
      minute : "2-digit",
    })}
  </span>
 </div>
     {/*Buttons*/}
     <div className="flex items-center gap-3">
      <button className="text-red-500 cursor-pointer" onClick={()=>
        handleDelete(task._id)
      }>
        <FaTrash/>
      </button>
      <button className="text-gray-400 cursor-pointer text-lg" onClick={()=>markAsDone(task)}>
        {!task.taskDone ? <FaRegCircle/> : <FaCheckCircle/>}
      </button>
     </div>
  </li>
  ))}
</ul>
{tasks.length>0&&(
  <button className="bg-gray-700 mt-2 w-full py-3 px-5 rounded-xl cursor-pointer hover:bg-gray-800" onClick={clearAll}>
  Clear All Tasks 
</button>
)}

  </div>
  <ToastContainer/>
</div>
  );
};
export default App;