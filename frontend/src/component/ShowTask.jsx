import React from 'react'


const ShowTask = ( {task, onDelete , onEdit}, ) => {

  const newdate = new Date(task.dueDate)
    .toLocaleDateString("en-GB", { day: "numeric", month: "short" })
    .replace(" ", "-");


  return (
    <div className="bg-blue-400 flex w-full shrink-0 justify-between p-4 rounded-md ">
      <div className="flex gap-2">
        <img src="#" alt="L" />
        <h1>{task?.taskname}</h1>
      </div>
      <div className="flex gap-3 ">
        <button>{task?.priority}</button>
        <h1> {newdate} </h1>
        <button onClick={()=>onEdit(task)}> edit </button>
        <button onClick={() => onDelete(task._id)}>del </button>
      </div>
    </div>
  );
}

export default ShowTask;
