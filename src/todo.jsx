
import { useEffect, useState } from "react";
import "./todo.css"

export default function Todo(){
   
   const[tasks,settask]=useState([])
   useEffect(()=>{
   const  stored=JSON.parse(localStorage.getItem("todotasks"))||[]
   settask(stored)
   },[])
function updatestatus(id,statu){
const updatedtask=tasks.map((task)=>task.id===id?{...task,status:statu}:task)
settask(updatedtask)
localStorage.setItem('todotasks',JSON.stringify(updatedtask))
}   

function removetask(id)
  {
 const updatedtask = tasks.filter((task) => task.id !== id);
    settask(updatedtask);
    localStorage.setItem("todotasks", JSON.stringify(updatedtask));
  } 
return(
   <div className="tasksection">
   <div className="pending">
      <h3 className="h3pen">Pending Tasks</h3>
    <ul className="ulpen">
      {tasks.filter((task)=>task.status==="pending").map((task)=>
         <li key={task.id} className="lipen">
            <input type="checkbox" className="inpen" checked={task.status==="done"} 
            onChange={(e)=>updatestatus(task.id,e.target.checked?"done":"pending")}/>
            {task.itask}
            <button className="btnpen" onClick={()=>removetask(task.id)}>X</button>
            </li>
      )}

    </ul>
   </div>
   <div className="completed">
<h3 className="h3cmp">Completed Tasks</h3>
<ul className="ulcmp">
      {tasks.filter((task)=>task.status==="done").map((task)=>
         <li key={task.id} className="licmp">
            <input type="checkbox" className="incmp" checked={task.status==="done"} 
            onChange={(e)=>updatestatus(task.id,e.target.checked?"done":"pending")}/>
            {task.itask}
            <button className="btncmp" onClick={()=>removetask(task.id)}>X</button>
            </li>
      )}

    </ul>
   </div>
   </div>
)
}