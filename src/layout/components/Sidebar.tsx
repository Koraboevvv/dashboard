import { memo } from "react";
import { Home, User, Settings, LogOut } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const Sidebar = () => {
  const location = useLocation();

  const isActive = (path: string) => location.pathname.startsWith(path);

  return (
    <aside className="w-[250px] h-screen bg-slate-900 text-white flex flex-col shadow-xl">
      <div className="h-[60px] flex items-center justify-center border-b border-slate-700">
        <h2 className="text-xl font-bold tracking-wide">MyPanel</h2>
      </div>

      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          <li>
            <Link
              to="/"
              className={`relative flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200 ${isActive("/") && location.pathname === "/"
                  ? "bg-slate-800 text-white font-semibold shadow-md"
                  : "text-slate-300 hover:bg-slate-800 hover:text-white"
                }`}
            >
              {isActive("/") && location.pathname === "/" && (
                <span className="absolute left-0 top-0 h-full w-[4px] bg-blue-500 rounded-r-lg"></span>
              )}
              <Home size={18} />
              <span>Dashboard</span>
            </Link>
          </li>

          <li>
            <Link
              to="/users"
              className={`relative flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200 ${isActive("/users")
                  ? "bg-slate-800 text-white font-semibold shadow-md"
                  : "text-slate-300 hover:bg-slate-800 hover:text-white"
                }`}
            >
              {isActive("/users") && (
                <span className="absolute left-0 top-0 h-full w-[4px] bg-blue-500 rounded-r-lg"></span>
              )}
              <User size={18} />
              <span>Users</span>
            </Link>
          </li>

          <li>
            <Link
              to="/products"
              className={`relative flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200 ${isActive("/products")
                  ? "bg-slate-800 text-white font-semibold shadow-md"
                  : "text-slate-300 hover:bg-slate-800 hover:text-white"
                }`}
            >
              {isActive("/products") && (
                <span className="absolute left-0 top-0 h-full w-[4px] bg-blue-500 rounded-r-lg"></span>
              )}
              <Settings size={18} />
              <span>Products</span>
            </Link>
          </li>
        </ul>
      </nav>

      <div className="p-4 border-t border-slate-700">
        <button className="flex items-center gap-3 w-full px-3 py-2 rounded-lg text-red-400 hover:bg-red-500/10 transition-all duration-200">
          <LogOut size={18} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default memo(Sidebar);
