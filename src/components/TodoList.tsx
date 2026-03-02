import { useState } from "react";
import type { Task } from "../hooks/usePomodoro";

interface TodoListProps {
  tasks: Task[];
  onAddTask: (text: string) => void;
  onToggleTask: (id: string) => void;
  onDeleteTask: (id: string) => void;
  onClearCompleted: () => void;
}

export function TodoList({
  tasks,
  onAddTask,
  onToggleTask,
  onDeleteTask,
  onClearCompleted,
}: Readonly<TodoListProps>) {
  const [newTaskText, setNewTaskText] = useState("");

  const handleAdd = (e: React.ChangeEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (newTaskText.trim()) {
      onAddTask(newTaskText);
      setNewTaskText("");
    }
  };

  const hasCompleted = tasks.some((t) => t.completed);

  return (
    <div className="w-full h-full bg-(--bg-card) p-6 rounded-4xl border border-(--border-color) shadow-xl transition-colors flex flex-col relative overflow-hidden">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-(--text-base)">Tasks</h2>
        {hasCompleted && (
          <button
            onClick={onClearCompleted}
            className="text-xs text-(--text-muted) hover:text-primary-600 transition-colors pointer-cursor"
          >
            Clear Completed
          </button>
        )}
      </div>

      <form onSubmit={handleAdd} className="flex gap-2 mb-4">
        <input
          type="text"
          value={newTaskText}
          onChange={(e) => setNewTaskText(e.target.value)}
          placeholder="What are you working on?"
          className="flex-1 bg-(--bg-base) border border-(--border-color) rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/50 text-(--text-base) placeholder-(--text-muted) transition-colors"
        />
        <button
          type="submit"
          disabled={!newTaskText.trim()}
          className="bg-primary-500 text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-primary-600 disabled:opacity-50 transition-colors"
        >
          Add
        </button>
      </form>

      <div className="flex-1 flex flex-col gap-2 overflow-y-auto no-scrollbar pr-1 min-h-0">
        {tasks.length === 0 ? (
          <p className="text-sm text-center text-(--text-muted) py-4">
            No tasks yet. Add one above!
          </p>
        ) : (
          tasks.map((task) => (
            <div
              key={task.id}
              className="flex items-center justify-between group bg-(--bg-base) p-3 rounded-xl border border-transparent hover:border-(--border-color) transition-all"
            >
              <button
                type="button"
                className="flex items-center gap-3 flex-1 cursor-pointer text-left rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/50"
                onClick={() => onToggleTask(task.id)}
              >
                <div
                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${
                    task.completed
                      ? "bg-primary-500 border-primary-500"
                      : "border-primary-300"
                  }`}
                >
                  {task.completed && (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="white"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  )}
                </div>
                <span
                  className={`text-sm transition-all ${
                    task.completed
                      ? "line-through text-(--text-muted) opacity-60"
                      : "text-(--text-base)"
                  }`}
                >
                  {task.text}
                </span>
              </button>
              <button
                onClick={() => onDeleteTask(task.id)}
                className="opacity-0 group-hover:opacity-100 text-(--text-muted) hover:text-red-500 transition-all p-1"
                aria-label="Delete Task"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M3 6h18" />
                  <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
                  <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
                </svg>
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
