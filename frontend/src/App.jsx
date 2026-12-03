import { useState } from "react";
import AddTask from "./component/AddTask";
import Main from "./component/Main";

const App = () => {
  const [isAddTaskOpen, setIsAddTaskOpen] = useState(false);

  const [editTask, setEditTask] = useState(null);

  return (
    <div>
      <Main
        onAddTask={() => setIsAddTaskOpen(true)}
        onEditTask={(task) => setEditTask(task)}
      />
      {(isAddTaskOpen || editTask) && (
        <AddTask
          editTask={editTask}
          onClose={() => {
            setIsAddTaskOpen(false);
            setEditTask(null);
          }}
        />
      )}
    </div>
  );
};

export default App;
