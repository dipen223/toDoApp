import {useState} from "react";
import { v4 as uuidv4 } from 'uuid';
export default function ToDoList(){
    let [todos,setTodos] = useState([{task:"sample",id:uuidv4()}]);
    let [newToDo,setNewToDo] = useState("");


    let addNewTask = () =>{
        setTodos((prevTodos) =>{

            return [...prevTodos,{task:newToDo,id:uuidv4(),isDone:false}];
        });
        setNewToDo("");

    }
    let updateTaskValue = (event)=>{
        setNewToDo(event.target.value);

    }
    let deleteTask = (id) =>{
       setTodos( (PrevToDos) => todos.filter((PrevToDos) => PrevToDos.id != id));

    }
let taskDone = (id) =>{
    setTodos((prevTodos) =>{
       return  prevTodos.map((todo) =>{
            if(todo.id == id){
                return {
                    ...todo,
                    isDone:true,
                };
            }
            else{
                return todo;
            }
    })
    });
};

let inputStyles = {
    padding:"0.55rem 0.76rem",
    fontSize:"16px"
}


    
    return (
        <div>
            <input type="text" placeholder="Add a task" value={newToDo} onChange={updateTaskValue} style={inputStyles}/><br /><br />
            <button onClick={addNewTask}>Add Task</button>
            <br /><br /><br />

            <h4>Tasks</h4>
            <ul>
                {
                    todos.map((todo) =>{
                        return   <li key={todo.id}>
                           <span style={{textDecoration:todo.isDone ? "line-through":"none"}} >{todo.task}</span> &nbsp;&nbsp;
                           <button onClick={()=>deleteTask(todo.id)}>Delete</button> &nbsp;&nbsp;
                           <button onClick={()=>taskDone(todo.id)}>Done Task</button>
                            </li>
                    })
                }
            </ul>
            <br /><br />
        </div>
    )
}