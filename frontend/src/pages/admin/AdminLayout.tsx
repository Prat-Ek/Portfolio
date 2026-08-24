import { Navigate, NavLink, Outlet, useNavigate } from "react-router";
import {
  BriefcaseBusiness,
  FolderKanban,
  Info,
  LayoutDashboard,
  LogOut,
  Mail,
  UserRound,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { useAuth } from "../../lib/hook/useAuth";
import Cookies from "js-cookie";

const navItems: { label: string; to: string; icon: LucideIcon }[] = [
  { label: "Dashboard", to: "/admin", icon: LayoutDashboard },
  { label: "Skills", to: "/admin/skills", icon: Wrench },
  { label: "Profile", to: "/admin/profile", icon: UserRound },
  { label: "About", to: "/admin/about", icon: Info },
  { label: "Project", to: "/admin/projects", icon: FolderKanban },
  { label: "Experience", to: "/admin/experience", icon: BriefcaseBusiness },
  { label: "Messages", to: "/admin/messages", icon: Mail },
];

export default function AdminLayout() {
  const { loggedInUser, isAvailable, updateAvailability } = useAuth();
  const navigate = useNavigate();

  if (!loggedInUser) {
    return <Navigate to="/login" replace />;
  }

  const handleLogout = () => {
    Cookies.remove("auth_59");
    navigate("/login");
  };

  return (
    <div className="flex min-h-screen bg-[#f4f7fb] text-[#0f172a]">
      <aside className="hidden w-64 shrink-0 flex-col border-r border-[#e4e8ef] bg-white p-6 md:flex">
        <span className="text-[1.5rem] font-extrabold tracking-tighter text-[#1f6feb]">
          DevPortfolio
        </span>

        <nav className="mt-10 flex flex-col gap-2">
          {navItems.map(({ label, to, icon: Icon }) => (
            <NavLink
              key={label}
              to={to}
              end={to === "/admin"}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-[#1f6feb] text-white"
                    : "text-[#445166] hover:bg-[#f1f6ff] hover:text-[#1f6feb]"
                }`
              }
            >
              <Icon className="h-4 w-4" />
              {label}
            </NavLink>
          ))}
        </nav>

        <button
          onClick={handleLogout}
          className="mt-auto flex items-center gap-3 rounded-xl border border-[#dfe6ee] px-4 py-2.5 text-sm font-medium text-[#445166] transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-600"
        >
          <LogOut className="h-4 w-4" />
          Logout
        </button>
      </aside>

      <div className="flex flex-1 flex-col">
        <header className="flex items-center justify-between border-b border-[#e4e8ef] bg-white px-6 py-4">
          <h1 className="text-lg font-bold tracking-tight text-[#1d2433]">
            Admin Panel
          </h1>
          <div className="flex items-center gap-4">
            <button
              type="button"
              role="switch"
              aria-checked={isAvailable !== false}
              onClick={() => updateAvailability(isAvailable === false)}
              className="flex items-center gap-2.5 rounded-full border border-[#dfe6ee] bg-white py-1.5 pl-3 pr-1.5 shadow-sm transition-colors hover:border-[#cfe0ff]"
              title="Toggle freelance availability status"
            >
              <span
                className={`h-2 w-2 rounded-full ${
                  isAvailable === false ? "bg-[#9aa7b8]" : "bg-[#26c281]"
                }`}
              />
              <span className="hidden text-xs font-semibold text-[#445166] sm:block">
                {isAvailable === false ? "Unavailable" : "Available"}
              </span>
              <span
                className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors duration-200 ${
                  isAvailable === false ? "bg-[#cbd5e1]" : "bg-[#26c281]"
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform duration-200 ${
                    isAvailable === false ? "translate-x-0.5" : "translate-x-4.5"
                  }`}
                />
              </span>
            </button>
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1f6feb]/10 text-[#1f6feb]">
              <UserRound className="h-4 w-4" />
            </div>
            <div className="hidden text-sm sm:block">
              <p className="font-semibold text-[#1d2433]">
                {loggedInUser.firstName} {loggedInUser.lastName}
              </p>
              <p className="text-xs text-[#9aa7b8]">@{loggedInUser.username}</p>
            </div>
          </div>
        </header>

        <main className="flex-1 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
