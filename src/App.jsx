import { useEffect, useState } from "react";
import { Sun, Moon, Menu, X } from "lucide-react";
import Sidebar from "./components/Sidebar";
import Board from "./components/Board";
import Favorites from "./components/Favorites";
import Trash from "./components/Trash";
import Logo from "./assets/logo.png";

function App() {
  const [dark, setDark] = useState(
    () => localStorage.getItem("theme") === "dark"
  );
  const [view, setView] = useState("all");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [columns, setColumns] = useState(() => {
    const stored = localStorage.getItem("kanban-data");
    return stored
      ? JSON.parse(stored)
      : [
          { id: "todo", title: "To Do", tasks: [] },
          { id: "inprogress", title: "In Progress", tasks: [] },
          { id: "done", title: "Done", tasks: [] },
        ];
  });

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", dark);
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  useEffect(() => {
    localStorage.setItem("kanban-data", JSON.stringify(columns));
  }, [columns]);

  const handleSidebarSelect = (viewName) => {
    setView(viewName);
    setSidebarOpen(false); // Auto-close on mobile
  };

  const toggleFavorite = (columnId, taskId) => {
    setColumns((prev) =>
      prev.map((col) =>
        col.id === columnId
          ? {
              ...col,
              tasks: col.tasks.map((task) =>
                task.id === taskId
                  ? { ...task, favorite: !task.favorite }
                  : task
              ),
            }
          : col
      )
    );
  };

  const moveToTrash = (taskId) => {
    setColumns((prev) =>
      prev.map((col) => ({
        ...col,
        tasks: col.tasks.map((task) =>
          task.id === taskId ? { ...task, trashed: true } : task
        ),
      }))
    );
  };

  const restoreTask = (columnId, taskId) => {
    setColumns((prev) =>
      prev.map((col) =>
        col.id === columnId
          ? {
              ...col,
              tasks: col.tasks.map((task) =>
                task.id === taskId ? { ...task, trashed: false } : task
              ),
            }
          : col
      )
    );
  };

  const permanentDelete = (columnId, taskId) => {
    setColumns((prev) =>
      prev.map((col) =>
        col.id === columnId
          ? {
              ...col,
              tasks: col.tasks.filter((task) => task.id !== taskId),
            }
          : col
      )
    );
  };

  const renderView = () => {
    if (view === "favorites") {
      return <Favorites data={columns} onToggleFavorite={toggleFavorite} />;
    }
    if (view === "trash") {
      return (
        <Trash
          data={columns}
          onRestore={restoreTask}
          onDelete={permanentDelete}
        />
      );
    }
    return (
      <Board
        columns={columns}
        setColumns={setColumns}
        onToggleFavorite={toggleFavorite}
        onTrash={moveToTrash}
      />
    );
  };

  return (
    <div
      className={`${
        dark ? "dark" : ""
      } min-h-screen bg-gray-50 dark:bg-black transition-colors duration-300`}
    >
      {/* Header */}
      <header
        className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-4 md:px-6 py-3 
      shadow-md border-b border-blue-200 dark:border-gray-800
      bg-gradient-to-r from-blue-100 via-cyan-100 to-purple-100
      dark:from-black dark:via-neutral-900 dark:to-black
      text-gray-900 dark:text-white"
      >
        <div className="flex items-center gap-3">
          <button
            onClick={() => setSidebarOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-lg bg-blue-500 hover:bg-blue-600 text-white shadow-md transition"
          >
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          <img src={Logo} alt="Kanban Board Logo" className="h-8 w-auto" />
        </div>
        <button
          onClick={() => setDark((prev) => !prev)}
          className="p-2 rounded-full hover:bg-blue-200/40 dark:hover:bg-neutral-800/40 transition"
          title="Toggle Dark Mode"
        >
          {dark ? (
            <Sun className="text-yellow-500" />
          ) : (
            <Moon className="text-blue-900" />
          )}
        </button>
      </header>

      {/* Sidebar - Desktop */}
      <aside
        className="hidden md:block fixed min-h-screen top-[56px] bottom-[48px] left-0 z-40 
      w-52 shadow-lg overflow-hidden
      bg-gradient-to-b from-blue-50 via-cyan-50 to-purple-50
      dark:from-black dark:via-neutral-900 dark:to-black"
      >
        <Sidebar onSelect={handleSidebarSelect} />
      </aside>

      {/* Sidebar - Mobile Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm md:hidden">
          <div
            className="absolute top-0 left-0 w-64 h-full shadow-lg
          bg-gradient-to-b from-blue-50 via-cyan-50 to-purple-50
          dark:from-black dark:via-neutral-900 dark:to-black p-4"
          >
            <div className="flex justify-between items-center mb-4">
              <img src={Logo} alt="Kanban Board Logo" className="h-8 w-auto" />
              <button
                onClick={() => setSidebarOpen(false)}
                className="p-2 rounded-full hover:bg-blue-200/40 dark:hover:bg-neutral-800/40"
              >
                <X />
              </button>
            </div>
            <Sidebar onSelect={handleSidebarSelect} />
          </div>
        </div>
      )}

      {/* Main Content */}
      <main
        className="pt-[56px] pb-[48px] px-4 md:px-6 min-h-screen 
      bg-white dark:bg-black transition-all duration-300 overflow-y-auto
      md:ml-52"
      >
        {renderView()}
      </main>

      {/* Footer */}
      <footer
        className="fixed bottom-0 left-0 right-0 z-50 
      bg-gradient-to-r from-blue-100 via-cyan-100 to-purple-100
      dark:from-black dark:via-neutral-900 dark:to-black
      text-center py-2 border-t border-blue-200 dark:border-gray-800 text-gray-900 dark:text-white"
      >
        <p className="text-sm tracking-wide">
          &copy; {new Date().getFullYear()}{" "}
          <span className="font-semibold">KanbanBOARD</span> — Organize Your
          Work Visually
        </p>
      </footer>
    </div>
  );
}

export default App;
