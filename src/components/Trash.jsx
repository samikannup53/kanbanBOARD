import { useEffect, useState } from "react";
import { Trash2, RotateCcw } from "lucide-react";

export default function Trash({ data, onRestore, onDelete }) {
  const [trash, setTrash] = useState([]);

  useEffect(() => {
    const trashed = [];
    data.forEach((col) => {
      col.tasks.forEach((task) => {
        if (task.trashed) {
          trashed.push({ ...task, columnId: col.id, columnTitle: col.title });
        }
      });
    });
    setTrash(trashed);
  }, [data]);

  if (trash.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
        <div
          className="rounded-full bg-gradient-to-br from-purple-100 via-pink-100 to-blue-100 
                dark:from-gray-800 dark:via-gray-900 dark:to-black p-6 shadow-inner"
        >
          <Trash2 className="w-10 h-10 text-gray-700 dark:text-gray-300 transition-transform duration-300 group-hover:rotate-12" />
        </div>
        <h3 className="mt-4 text-xl font-semibold text-gray-800 dark:text-white">
          Trash is Empty
        </h3>
        <p className="mt-2 text-sm text-gray-500 dark:text-gray-400 max-w-xs">
          Nothing to see here. Once you delete tasks, they’ll show up in this
          space until permanently removed.
        </p>
      </div>
    );
  }

  return (
    <div className="flex justify-center sm:justify-start flex-wrap gap-4 pt-6">
      {trash.map((task) => (
        <div
          key={task.id}
          className="flex flex-col justify-between rounded-xl shadow-sm hover:shadow-lg 
            transition-all duration-200 p-4 flex-1 min-w-[250px] max-w-[260px] 
            border border-gray-200 dark:border-gray-700 
            bg-gradient-to-br from-blue-100 via-cyan-100 to-blue-100 dark:bg-gradient-to-br dark:from-gray-950 dark:via-gray-950 dark:to-gray-950"
        >
          <div>
            <p className="font-semibold text-gray-900 dark:text-white">
              {task.title}
            </p>
            <small className="text-xs text-gray-500 dark:text-gray-400">
              From: {task.columnTitle}
            </small>
          </div>

          <div className="flex gap-2 mt-4">
            <button
              onClick={() => onRestore(task.columnId, task.id)}
              className="flex-1 py-1 rounded-lg bg-green-50 hover:bg-green-100 dark:bg-green-900/20 dark:hover:bg-green-900/50"
            >
              <RotateCcw className="mx-auto text-green-600 dark:text-green-400" />
            </button>
            <button
              onClick={() => onDelete(task.columnId, task.id)}
              className="flex-1 py-1 rounded-lg bg-red-50 hover:bg-red-100 dark:bg-red-900/20 dark:hover:bg-red-900/50"
            >
              <Trash2 className="mx-auto text-red-600 dark:text-red-600" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
