import React from "react";
import { useState } from "react";

const AddTask = ({ onClose, editTask }) => {
  const [formData, setformData] = useState({
    taskname: editTask ? editTask.taskname : "",
    discription: editTask ? editTask.discription : "",
    dueDate: editTask ? editTask.dueDate : new Date().toISOString().split("T")[0],
    priority: editTask ? editTask.priority : "medium",
  });

  const OnSumbit = async () => {

    const url = editTask
      ? `http://localhost:5000/${editTask._id}`
      : "http://localhost:5000/";

    const method = editTask ? "PUT" : "POST"

    const response = await fetch( url, {
      method: method,
      headers: { "content-type": "application/json" },
      body: JSON.stringify(formData),
    });

    const result = await response.json();
    console.log(result);
    onClose();
    window.location.reload();
  };

  const handlechange = (e) => {
    setformData({ ...formData, [e.target.name]: e.target.value });
    console.log(e.target.value, e.target.name);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="add-task-title"
        className="flex max-h-[90vh] w-full max-w-md flex-col overflow-auto bg-cyan-300 p-4 shadow-xl"
      >
        <div className="flex justify-between bg-amber-300 p-3">
          <div className="flex flex-col gap-2">
            <h4>YOUR WORKSPACE / TASK</h4>
            <h1 id="add-task-title">A new thing to do</h1>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close add task dialog"
            className="font-extrabold text-4xl"
          >
            X
          </button>
        </div>

        <div className="flex flex-col gap-4 bg-red-300 p-3">
          <label>
            <span>Task name</span>
            <input
              className="w-full bg-amber-100"
              type="text"
              name="taskname"
              value={formData.taskname}
              onChange={handlechange}
            />
          </label>

          <label>
            <span>Notes</span>
            <input
              type="text"
              name="discription"
              className="w-full bg-amber-50"
              value={formData.discription}
              onChange={handlechange}
            />
          </label>

          <div className="flex justify-between">
            <label>
              <span className="sr-only">Due date</span>
              <input
                type="date"
                className="bg-gray-500"
                name="dueDate"
                value={formData.dueDate}
                onChange={handlechange}
              />
            </label>
            <label>
              <span className="sr-only">Priority</span>
              <select
                className="bg-gray-500"
                name="priority"
                defaultValue="medium"
                onChange={handlechange}
                value={formData.priority}
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </label>
          </div>
        </div>

        <div className="flex justify-end gap-2 bg-blue-400 p-4">
          <button
            type="button"
            onClick={onClose}
            className="bg-gray-500 p-2 active:scale-95"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={OnSumbit}
            className="bg-green-400 p-2 active:scale-95"
          >
            Add item
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddTask;
