import { useEffect, useRef, useState } from "react";
import bgImage from "./assets/image1.jpg";

function App() {
  const [taskContainer, settaskContainer] = useState(() => {
    return JSON.parse(localStorage.getItem("todos")) || [];
  });
  const [task, setTask] = useState("");
  const [editIndex, setEditindex] = useState(null);
  const [visibleTask, setVisibletask] = useState([]);
  const [active, setActive] = useState("all");
  const [deadline, setDeadline] = useState("");
  const [expiredTasks, setExpiretasks] = useState([]);

  const inputRef = useRef(null);

  useEffect(() => {
    setVisibletask(taskContainer);
    setActive("all");
  }, [taskContainer]);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(taskContainer));
  }, [taskContainer]);

  useEffect(() => {
    const now = new Date();
    const expired = taskContainer.filter((task) => {
      return (
        task.deadline &&
        new Date(task.deadline) < now &&
        task.done === false
      );
    });
    setExpiretasks(expired);
  }, [taskContainer]);

  // Add new task OR update existing task
  const handleAdd = () => {
    if (task.trim() === "") return;

    if (editIndex !== null) {
      const copy = [...taskContainer];
      copy[editIndex].text = task;
      copy[editIndex].deadline = deadline;
      settaskContainer(copy);
      setEditindex(null);
    } else {
      settaskContainer([
        ...taskContainer,
        { text: task, done: false, deadline },
      ]);
    }

    setTask("");
    setDeadline("");
  };

  // Delete a task
  const handleDelete = (deleteIndex) => {
    const updated = taskContainer.filter((_, index) => index !== deleteIndex);
    settaskContainer(updated);
  };

  // Toggle task status
  const toggleDone = (index) => {
    const copy = [...taskContainer];
    copy[index].done = !copy[index].done;
    settaskContainer(copy);
  };

  // Edit task
  const editTask = (index) => {
    setTask(taskContainer[index].text);
    setDeadline(taskContainer[index].deadline || "");
    setEditindex(index);
    inputRef.current.focus();
  };

  // Filters
  const handleAllTaskButton = () => {
    setVisibletask(taskContainer);
    setActive("all");
  };

  const handleCompletedTasks = () => {
    const completed = taskContainer.filter((task) => task.done === true);
    setVisibletask(completed);
    setActive("completed");
  };

  const handleIncompletedTasks = () => {
    const incomplete = taskContainer.filter(
      (task) =>
        task.done === false &&
        (!task.deadline || new Date(task.deadline) >= new Date())
    );
    setVisibletask(incomplete);
    setActive("incomplete");
  };

  const handleExpired = () => {
    setVisibletask(expiredTasks);
    setActive("expired");
  };

  return (
    <>
      <div
        className="min-h-screen w-full flex items-center justify-center p-4 text-white"
        style={{
          backgroundImage: `url(${bgImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="w-full max-w-xl sm:max-w-4xl bg-black/50 backdrop-blur-md border border-white/10 rounded-3xl shadow-2xl p-4 sm:p-8">
          <h1 className="text-lg sm:text-3xl font-bold text-center mb-6">
            📝 Todo Universe
          </h1>

          <div className="flex flex-wrap justify-center gap-3 mb-4">
            <button
              onClick={handleAllTaskButton}
              className={`cursor-pointer px-4 py-2 rounded-full ${active === "all"
                ? "bg-purple-600"
                : "border border-purple-500/40 text-purple-300"
                }`}
            >
              📋 All
            </button>

            <button
              onClick={handleCompletedTasks}
              className={`cursor-pointer px-4 py-2 rounded-full ${active === "completed"
                ? "bg-green-600"
                : "border border-green-500/40 text-green-400"
                }`}
            >
              ✅ Completed
            </button>

            <button
              onClick={handleIncompletedTasks}
              className={`cursor-pointer px-4 py-2 rounded-full ${active === "incomplete"
                ? "bg-yellow-500 text-black"
                : "border border-yellow-500/40 text-yellow-400"
                }`}
            >
              ⭕ Incomplete
            </button>

            <button
              onClick={handleExpired}
              className={`cursor-pointer px-4 py-2 rounded-full ${active === "expired"
                ? "bg-red-600"
                : "border border-red-500/40 text-red-400"
                }`}
            >
              ⛔ Expired
            </button>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 mb-4">
            <input
              ref={inputRef}
              value={task}
              onChange={(e) => setTask(e.target.value)}
              className="flex-1 bg-black/40 border border-white/20 rounded-full px-4 py-3 outline-none"
              placeholder="✨ Add a task..."
            />

            <input
              type="datetime-local"
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
              className="flex-1 bg-black/40 border border-white/20 rounded-full px-4 py-3 outline-none"
            />

            <button
              onClick={handleAdd}
              className="cursor-pointer px-6 py-3 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 font-semibold"
            >
              {editIndex !== null ? "Update 🚀" : "Add ➕"}
            </button>
          </div>

          <div className="flex flex-col gap-3 max-h-[60vh] overflow-y-auto">
            {visibleTask.map((item, index) => (
              <div
                key={index}
                className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 
                 bg-black/40 border border-white/10 rounded-2xl 
                 px-3 py-3 sm:px-4"
              >
                {/* top row for mobile */}
                <div className="flex items-center gap-3 w-full">
                  <span
                    onClick={() => toggleDone(index)}
                    className="cursor-pointer text-xl"
                  >
                    {item.done ? (
                      <i className="fa-solid fa-circle-check text-green-500"></i>
                    ) : (
                      <i className="fa-regular fa-circle text-gray-400"></i>
                    )}
                  </span>

                  <p
                    onClick={() => toggleDone(index)}
                    className={`cursor-pointer flex-1 text-sm sm:text-base ${item.done
                      ? "line-through text-gray-400"
                      : "text-white"
                      }`}
                  >
                    {item.text}
                  </p>
                </div>

                {/* bottom row for mobile */}
                <div className="flex items-center justify-between sm:justify-end gap-3 w-full sm:w-auto">
                  {item.deadline && (
                    <span
                      className="
                          text-xs sm:text-sm lg:text-base
                          bg-red-500/20 text-red-400
                          px-2 sm:px-3 py-1 sm:py-1.5
                          rounded-full font-medium
                          whitespace-nowrap">
                      ⏰ {item.deadline}
                    </span>
                  )}


                  <div className="flex gap-3 text-lg">
                    <button
                      onClick={() => editTask(index)}
                      className="cursor-pointer text-yellow-400"
                    >
                      <i className="fa-solid fa-pen"></i>
                    </button>

                    <button
                      onClick={() => handleDelete(index)}
                      className="cursor-pointer text-red-500"
                    >
                      <i className="fa-solid fa-trash"></i>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>


          {taskContainer.length === 0 && (
            <p className="text-center text-gray-400 mt-6">
              🚀 No tasks yet
            </p>
          )}
        </div>
      </div>
    </>
  );
}

export default App;
