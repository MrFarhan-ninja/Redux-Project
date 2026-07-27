import { useState } from "react";
import {
  addedItems,
  deleteItems,
  updateItems,
  toggleComplete,
} from "./todoslice";
import {
  Plus,
  Pencil,
  Trash2,
  CheckCircle2,
  ClipboardList,
} from "lucide-react";
import { useSelector, useDispatch } from "react-redux";

const ToDoMain = () => {
  const todoList = useSelector((state) => state.todo.todo);
  const dispatch = useDispatch();

  const [tasks, setTasks] = useState("");
  const [editingIndex, setEditingIndex] = useState(null);
  const [editText, setEditText] = useState("");

  const handleChange = (e) => setTasks(e.target.value);

  const handleClick = () => {
    if (tasks.trim() === "") return alert("Please enter a task");
    dispatch(addedItems(tasks));
    setTasks("");
  };

  const handleDelete = (index) => dispatch(deleteItems(index));

  const startEdit = (index, currentText) => {
    setEditingIndex(index);
    setEditText(currentText);
  };

  const saveEdit = (index) => {
    if (editText.trim() === "") return;
    dispatch(updateItems({ index, newtext: editText }));
    setEditingIndex(null);
    setEditText("");
  };

  const handleToggle = (index) => dispatch(toggleComplete(index));

  const total = todoList.length;
  const completed = todoList.filter((item) => item.completed).length;
  const pending = total - completed;

  return (
    // <div className="min-h-screen bg-black text-white px-6 py-10">

    <div className="text-white">
      {/* Header */}

      <div className="bg-zinc-900 border-2 border-yellow-400 rounded-2xl p-8 shadow-xl">
        <div className="flex items-center gap-4">
          <ClipboardList size={42} className="text-yellow-400" />

          <h1 className="text-5xl font-bold text-yellow-400">
            Redux Toolkit Todo
          </h1>
        </div>

        <p className="text-gray-400 mt-3 text-lg">
          Organize your work. Stay productive.
        </p>
      </div>

      {/* Statistics */}

      <div className="grid md:grid-cols-3 gap-5 mt-8">
        <div className="bg-zinc-900 border border-yellow-400 rounded-xl p-6 text-center">
          <h3 className="text-gray-400 text-lg">Total Tasks</h3>

          <p className="text-4xl text-yellow-400 font-bold mt-2">{total}</p>
        </div>

        <div className="bg-zinc-900 border border-green-500 rounded-xl p-6 text-center">
          <h3 className="text-gray-400 text-lg">Completed</h3>

          <p className="text-4xl text-green-400 font-bold mt-2">{completed}</p>
        </div>

        <div className="bg-zinc-900 border border-orange-400 rounded-xl p-6 text-center">
          <h3 className="text-gray-400 text-lg">Pending</h3>

          <p className="text-4xl text-orange-400 font-bold mt-2">{pending}</p>
        </div>
      </div>

      {/* Input */}

      <div className="bg-zinc-900 border border-yellow-400 rounded-2xl mt-8 p-6 flex flex-col md:flex-row gap-4">
        <input
          value={tasks}
          onChange={handleChange}
          type="text"
          placeholder="Enter your task..."
          className="flex-1 px-4 py-3 rounded-xl bg-black border border-gray-700 outline-none focus:border-yellow-400"
        />
        <button
          onClick={handleClick}
          className="bg-yellow-400 text-black font-bold px-8 py-3 rounded-xl hover:bg-yellow-500 transition flex items-center gap-2"
        >
          <Plus size={18} />
          Add Task
        </button>
        {/* <button
            onClick={handleClick}
            className="bg-yellow-400 text-black font-bold px-8 rounded-xl hover:bg-yellow-500 transition"
          >
            Add Task
          </button> */}
      </div>

      {/* Todo List */}

      <div className="mt-8 space-y-5">
        {todoList.length === 0 ? (
          <div className="bg-zinc-900 rounded-xl border border-gray-700 p-10 text-center">
            <h2 className="text-2xl font-semibold text-yellow-400">
              No Tasks Yet
            </h2>

            <p className="text-gray-500 mt-2">
              Add your first task to get started.
            </p>
          </div>
        ) : (
          todoList.map((item, index) => (
            <div
              key={index}
              className="bg-zinc-900 border border-gray-700 hover:border-yellow-400 transition rounded-xl p-5 shadow-lg"
            >
              {editingIndex === index ? (
                <div className="flex flex-col md:flex-row gap-3">
                  <input
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    className="flex-1 px-4 py-2 rounded-lg bg-black border border-gray-600"
                  />

                  <button
                    onClick={() => saveEdit(index)}
                    className="bg-green-500 hover:bg-green-600 px-5 py-2 rounded-lg font-semibold"
                  >
                    Save
                  </button>
                </div>
              ) : (
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div className="flex items-center gap-4">
                    {/* <input
                      type="checkbox"
                      checked={item.completed}
                      onChange={() => handleToggle(index)}
                      className="h-5 w-5 accent-yellow-400"
                    /> */}
                    <CheckCircle2
                      size={22}
                      className={`${
                        item.completed ? "text-green-400" : "text-gray-500"
                      } cursor-pointer`}
                      onClick={() => handleToggle(index)}
                    />
                    <span
                      className={`text-lg ${
                        item.completed
                          ? "line-through text-gray-500"
                          : "text-white"
                      }`}
                    >
                      {item.text}
                    </span>
                  </div>

                  <div className="flex gap-3">
                    <button
                      onClick={() => startEdit(index, item.text)}
                      className="bg-yellow-400 text-black px-5 py-2 rounded-lg font-semibold hover:bg-yellow-500 flex items-center gap-2"
                    >
                      <Pencil size={18} />
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(index)}
                      className="bg-red-600 px-5 py-2 rounded-lg font-semibold hover:bg-red-700 flex items-center gap-2"
                    >
                      <Trash2 size={18} />
                      Delete
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ToDoMain;
