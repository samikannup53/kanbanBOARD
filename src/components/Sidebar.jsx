import { useState } from "react";
import { ListTodo, Star, Trash2 } from "lucide-react";

export default function Sidebar({ onSelect }) {
  const [selectedView, setSelectedView] = useState("all");

  const handleSelect = (view) => {
    setSelectedView(view);
    onSelect?.(view);
  };

  const baseBtn =
    "flex items-center gap-2 px-3 py-2 rounded-md transition-all duration-200 " +
    "outline-none" +
    "dark:focus-visible:ring-cyan-400 dark:focus-visible:ring-offset-neutral-900";

  const styles = {
    all: {
      hoverLight:
        "hover:bg-gradient-to-r hover:from-blue-200 hover:via-cyan-200 hover:to-purple-200",
      hoverDark:
        "dark:hover:bg-black dark:hover:bg-none dark:hover:ring-1 dark:hover:ring-cyan-400/70 dark:hover:ring-offset-0",
      activeLight:
        "bg-gradient-to-r from-blue-200 via-cyan-200 to-purple-200 shadow-lg",
      activeDark:
        "dark:bg-black dark:bg-none dark:ring-1 dark:ring-cyan-400/70 dark:ring-offset-0",
    },
    favorites: {
      hoverLight:
        "hover:bg-gradient-to-r hover:from-purple-200 hover:via-pink-200 hover:to-blue-200",
      hoverDark:
        "dark:hover:bg-black dark:hover:bg-none dark:hover:ring-1 dark:hover:ring-fuchsia-400/70 dark:hover:ring-offset-0",
      activeLight:
        "bg-gradient-to-r from-purple-200 via-pink-200 to-blue-200 shadow-lg",
      activeDark:
        "dark:bg-black dark:bg-none dark:ring-1 dark:ring-fuchsia-400/70 dark:ring-offset-0",
    },
    trash: {
      hoverLight:
        "hover:bg-gradient-to-r hover:from-red-200 hover:via-pink-200 hover:to-orange-200",
      hoverDark:
        "dark:hover:bg-black dark:hover:bg-none dark:hover:ring-1 dark:hover:ring-rose-400/70 dark:hover:ring-offset-0",
      activeLight:
        "bg-gradient-to-r from-red-200 via-pink-200 to-orange-200 shadow-lg",
      activeDark:
        "dark:bg-black dark:bg-none dark:ring-1 dark:ring-rose-400/70 dark:ring-offset-0",
    },
  };

  const btnClass = (key) =>
    [
      baseBtn,
      styles[key].hoverLight,
      styles[key].hoverDark,
      selectedView === key ? styles[key].activeLight : "",
      selectedView === key ? styles[key].activeDark : "",
      "text-gray-900 dark:text-white",
    ].join(" ");

  return (
    <aside className="text-gray-900 dark:text-white">
      <div className="px-4 pt-6 pb-4 font-bold text-lg border-b border-blue-200 dark:border-neutral-800">
        Task Manager
      </div>

      <nav className="p-4 flex flex-col gap-3">
        <button
          type="button"
          onClick={() => handleSelect("all")}
          className={btnClass("all")}
          aria-current={selectedView === "all" ? "page" : undefined}
        >
          <ListTodo size={18} />
          All Tasks
        </button>

        <button
          type="button"
          onClick={() => handleSelect("favorites")}
          className={btnClass("favorites")}
          aria-current={selectedView === "favorites" ? "page" : undefined}
        >
          <Star size={18} />
          Favorites
        </button>

        <button
          type="button"
          onClick={() => handleSelect("trash")}
          className={btnClass("trash")}
          aria-current={selectedView === "trash" ? "page" : undefined}
        >
          <Trash2 size={18} />
          Trash
        </button>
      </nav>
    </aside>
  );
}
