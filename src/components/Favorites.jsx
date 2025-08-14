import { StarOff } from "lucide-react";
import { useState, useEffect } from "react";

export default function Favorites({ data, onToggleFavorite }) {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const favs = [];
    data.forEach((col) => {
      col.tasks.forEach((task) => {
        if (task.favorite) {
          favs.push({ ...task, columnId: col.id, columnTitle: col.title });
        }
      });
    });
    setFavorites(favs);
  }, [data]);

  if (favorites.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
        <div
          className="rounded-full bg-gradient-to-br from-purple-100 via-pink-100 to-blue-100 
                    dark:from-gray-800 dark:via-gray-900 dark:to-black p-6 shadow-inner"
        >
          <StarOff className="w-10 h-10 text-yellow-500 dark:text-yellow-400 transition-transform duration-300 group-hover:rotate-12" />
        </div>
        <h3 className="mt-4 text-xl font-semibold text-gray-800 dark:text-white">
          No Favorites Yet
        </h3>
        <p className="mt-2 text-sm text-gray-500 dark:text-gray-400 max-w-xs">
          Favorite tasks will appear here for quick access.
        </p>
      </div>
    );
  }

  return (
    <div className="flex justify-center sm:justify-start flex-wrap gap-4 pt-6">
      {favorites.map((task) => (
        <div
          key={task.id}
          className="flex flex-col justify-between rounded-xl shadow-sm hover:shadow-lg 
            transition-all duration-200 p-4 flex-1 min-w-[250px] max-w-[260px] 
            border border-gray-200 dark:border-gray-700 
            bg-gradient-to-br from-blue-100 via-cyan-100 to-blue-100 
            dark:bg-gradient-to-br dark:from-gray-950 dark:via-gray-950 dark:to-gray-950"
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
              onClick={() => onToggleFavorite(task.columnId, task.id)}
              className="flex-1 py-1 rounded-lg bg-yellow-50 hover:bg-yellow-100 
                         dark:bg-yellow-700/20 dark:hover:bg-yellow-700/50"
              title="Remove from favorites"
            >
              <StarOff className="mx-auto w-5 h-5 text-yellow-500 dark:text-yellow-300" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
