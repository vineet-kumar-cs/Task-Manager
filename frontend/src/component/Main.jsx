import React, { useEffect, useState } from 'react'
import ShowTask from './ShowTask';

const Main = ({ onAddTask, onEditTask }) => {
  const [TaskStatus, setTaskStatus] = useState("All task");

  const [Tasks, setTasks] = useState([]);

  const handleDel = (id) => {
    fetch("http://localhost:5000/" + id, { method: "DELETE" });
    setTasks(Tasks.filter((t) => t._id !== id));
  };

  useEffect(() => {
    const fetchTask = async () => {
      const res = await fetch("http://localhost:5000/");
      const data = await res.json();
      setTasks(data);
    };

    fetchTask();
  }, []);

  return (
    <div>
      <div className="body bg-amber-200 h-screen flex">
        <div className="left-container flex flex-col justify-evenly w-65 bg-amber-600 fixe ">
          <div className="fixed top-0">
            <h1>day time</h1>
          </div>
          <div className=" options bg-amber-800 flex flex-col p-3 gap-0.5 ">
            <h1>workpalce</h1>
            <div
              onClick={() => setTaskStatus("all task")}
              className="bg-green-200 flex  h-13 p-3 justify-evenly "
            >
              <img src="#" alt="l" />
              <h1> all task</h1>
              <p>0</p>
            </div>
            <div
              onClick={() => setTaskStatus("today")}
              className="bg-green-200 flex  h-13 p-3 justify-evenly "
            >
              <img src="#" alt="l" />
              <h1>today</h1>
              <p>0</p>
            </div>
            <div
              onClick={() => setTaskStatus("upcoming")}
              className="bg-green-200 flex  h-13 p-3 justify-evenly "
            >
              <img src="#" alt="l" />
              <h1>pconming</h1>
              <p>0</p>
            </div>
            <div
              onClick={() => setTaskStatus("complete")}
              className="bg-green-200 flex  h-13 p-3 justify-evenly "
            >
              <img src="#" alt="l" />
              <h1>complte</h1>
              <p>0</p>
            </div>
          </div>
          <div className="left-foot fixed bottom-0 w-65 flex ">
            <div className="foot-info flex bg-amber-200 w-65 gap-5 ">
              <img src="#" alt="pic" />
              <div className="bg-amber-50 flex flex-col ">
                <h1>namee</h1>
                {/* <p>informaton</p> */}
              </div>
              <img src="#" alt="aro" />
            </div>
          </div>
        </div>

        <div className="right-con w-full bg-amber-900 flex flex-col  ">
          <div className="nav bg-amber-500 flex justify-between p-4 ">
            <h1>workpalce / all taks</h1>
            <input className="bg-amber-100" type="text" />
            <button
              onClick={onAddTask}
              className="bg-green-300 rounded-2xl p-2 "
            >
              new task
            </button>
          </div>
          <div className="main flex flex-col bg-red-300 h-200 ">
            <div className="task-prog bg-amber-50 h-[50%]  ">
              <div className="user-info h-[50%] bg-amber-400 flex  ">
                <div className="flex w-[75%] bg-amber-900 flex-col justify-between p-5 ">
                  <p>YOUR PERSONAL WORKSPACE</p>
                  <h1>{TaskStatus}</h1>
                  <h4>A clear view of what needs you now.</h4>
                </div>
                <div className="w-[25%]">
                  <h1>today</h1>
                  <h4>your dday mon 39 july</h4>
                </div>
              </div>
              <div className="tasks-info h-[50%] bg-blue-300 m-6 ">
                <div className="h-[50%] bg-pink-500 flex gap-3 justify-between ">
                  <div className=" bg-cyan-400 flex gap-2 ">
                    <img src="#" alt="logo" />
                    <div>
                      <h1>in progress </h1>
                      <p> tasks</p>
                    </div>
                  </div>
                  <div className=" bg-cyan-400 flex gap-2 ">
                    <img src="#" alt="lo" />
                    <div>
                      <h1>in progress </h1>
                      <p> tasks</p>
                    </div>
                  </div>
                  <div className=" bg-cyan-400 flex gap-2 ">
                    <img src="#" alt="lo" />
                    <div>
                      <h1>in progress </h1>
                      <p> tasks</p>
                    </div>
                  </div>
                </div>
                <div className="bg-amber-600 h-[50%] ">
                  <h1>progress </h1>
                </div>
              </div>
            </div>
            <div className="task-view bg-gray-300 h-[50%] p-5 ">
              <div className="task-data bg-amber-300 flex justify-between h-[20%] ">
                <div>
                  <h1>{TaskStatus}</h1>
                  <p>A little breathing room in your day.</p>
                </div>
                <div>
                  <h3>due date</h3>
                </div>
              </div>
              <div className="show-task bg-gray-700 justify-start items-center gap-4 flex flex-col overflow-y-auto p-4 h-60  ">
                {Tasks.map((item) => (
                  <ShowTask key={item._id} task={item} onDelete={handleDel} onEdit={onEditTask} />
                ))}
              </div>
            </div>
          </div>
          <div className="right-foot flex fixed bottom-0 bg-amber-500 w-full justify-between">
            <p>mak toy</p>
            <h1>daymartk</h1>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Main
