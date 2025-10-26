import {useRef, useState} from "react";
import './home.css';
import './App.css'

export default function Addtask(){
    const inputref=useRef();
    const[err,seterror]=useState("");
    const[success,setSuccess]=useState("");
    const handletask=(e)=>{
        e.preventDefault();
    const inputtask=inputref.current.value.trim();
    if(!inputtask){
     seterror("Please enter the task!");
     setSuccess(""); 
      return;
        }

        const stored=JSON.parse(localStorage.getItem("todotasks"))||[]
        
        if (stored.some((p) => p.itask.toLowerCase() === inputtask.toLowerCase())) {
        seterror("Task already exists!");
        setSuccess("");
         return;
        }
        const newtask={id:Date.now()+1,itask:inputtask,status:"pending"}
        const updatedtask=[...stored,newtask]
        localStorage.setItem("todotasks",JSON.stringify(updatedtask))
        console.log("Updated list:", updatedtask);
        inputref.current.value = "";
        
        seterror("");
        setSuccess("Task added Successfully")
       setTimeout(()=>setSuccess(""),6000)
        
    }
    return(
        <div className="login-container">
        <div className="login-box">
        <h2 className="login-title">Add Task</h2>
        <input type="text"ref={inputref} placeholder="Enter your task" className="login-input" />
        <button onClick={handletask} className="login-button">Add</button>
        {err&&<p className="err">{err}</p>}
        {success && <p className="success">{success}</p>}
        </div>
        </div>
    )   
    

}