import { useState } from "react";

export default function TodoForm(){
 const [formData,setFormData] = useState({title:"",description:"",dueDate:""});

    return(
        <div>
            <form action="#">

                <div className="title">
                <label htmlFor="title">Title</label>
                <input type="text" id="title" placeholder="add a task"/>
                </div>

                <div className="description">
                <label htmlFor="title">Description</label>
                <input type="text" id="description" placeholder="add a short description"/>
                </div>

                <div className="dueDate">
                <label htmlFor="title">Due Date</label>
                <input type="date" id="dueDate" placeholder="add a due Date"/>
                </div>

                <button type="submit">Add Task</button>
                 

            </form>
        </div>
    )

}