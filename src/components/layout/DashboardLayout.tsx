import { useEffect, useRef, useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router";
import { useAuth } from "../../features/auth/useAuth";

// Jo page ban jaye, uska ready: true kar dena
const navItems = [
  { label: "Dashboard", to: "/", ready: true },
  { label: "Projects", to: "/projects", ready: false },
  { label: "Tasks", to: "/tasks", ready: false },
  { label: "Team", to: "/team", ready: false },
  { label: "Settings", to: "/settings", ready: false },
];

const itemClass = "block rounded-lg px-3 py-2.5 text-sm font-medium";

// Sidebar aur drawer dono isi list ko use karte hain
function NavList({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <nav aria-label="Main" className="mt-4 flex flex-col gap-1">
      {navItems.map(({ label, to, ready }) =>
        ready ? (
          <NavLink
            key={to}
            to={to}
            end={to === "/"}
            onClick={onNavigate}
            className={({ isActive }) =>
              `${itemClass} ${isActive ? "bg-indigo-50 text-indigo-700" : "text-slate-600 hover:bg-slate-100"}`
            }
          >
            {label}
          </NavLink>
        ) : (
          <span key={to} className={`${itemClass} text-slate-400`}>
            {label} <span className="text-xs">(soon)</span>
          </span>
        ),
      )}
    </nav>
  );
}

export default function DashboardLayout() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDialogElement>(null);

  function openMenu() {
    menuRef.current?.showModal();
    setMenuOpen(true);
  }

  function closeMenu() {
    menuRef.current?.close();
  }

  // Screen badi ho jaye to drawer band kar do
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 64rem)");
    const handleChange = () => {
      if (desktop.matches) menuRef.current?.close();
    };
    desktop.addEventListener("change", handleChange);
    return () => desktop.removeEventListener("change", handleChange);
  }, []);

  async function handleLogout() {
    setError("");
    try {
      await signOut();
      navigate("/login", { replace: true });
    } catch (error) {
      setError(error instanceof Error ? error.message : "Something went wrong");
    }
  }

  return (
    <div className="min-h-dvh bg-slate-50 text-slate-900 lg:grid lg:grid-cols-[15rem_1fr]">
      {/* Desktop sidebar */}
      <aside className="sticky top-0 hidden h-dvh border-r border-slate-200 bg-white p-4 lg:block">
        <p className="px-3 py-2 text-lg font-semibold">Team Dashboard</p>
        <NavList />
      </aside>

      {/* Mobile/tablet drawer: Escape aur focus dialog khud sambhalta hai */}
      <dialog
        ref={menuRef}
        id="mobile-menu"
        aria-label="Menu"
        onClose={() => setMenuOpen(false)}
        onClick={(e) => e.target === e.currentTarget && closeMenu()}
        className="m-0 h-dvh max-h-none w-72 max-w-[80vw] bg-white p-0 text-slate-900 backdrop:bg-slate-900/50"
      >
        <div className="min-h-full p-4">
          <div className="flex items-center justify-between">
            <p className="px-3 text-lg font-semibold">Menu</p>
            <button
              type="button"
              onClick={closeMenu}
              aria-label="Close menu"
              className="grid size-10 cursor-pointer place-items-center rounded-lg text-xl hover:bg-slate-100"
            >
              ✕
            </button>
          </div>
          <NavList onNavigate={closeMenu} />
          <p className="mt-6 truncate border-t border-slate-200 px-3 pt-4 text-sm text-slate-500">
            {user?.email}
          </p>
        </div>
      </dialog>

      <div className="min-w-0">
        <header className="sticky top-0 z-10 flex items-center gap-3 border-b border-slate-200 bg-white px-4 py-3 md:px-8">
          <button
            type="button"
            onClick={openMenu}
            aria-label="Open menu"
            aria-controls="mobile-menu"
            aria-expanded={menuOpen}
            className="grid size-10 cursor-pointer place-items-center rounded-lg text-xl hover:bg-slate-100 lg:hidden"
          >
            ☰
          </button>

          <p className="truncate font-semibold lg:hidden">Team Dashboard</p>

          <div className="ml-auto flex min-w-0 items-center gap-3">
            <span className="hidden truncate text-sm text-slate-600 sm:block">
              {user?.email}
            </span>
            <button
              type="button"
              onClick={handleLogout}
              className="shrink-0 cursor-pointer rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium hover:bg-slate-100"
            >
              Log out
            </button>
          </div>
        </header>

        {error && (
          <p role="alert" className="px-4 py-2 text-sm text-red-600 md:px-8">
            {error}
          </p>
        )}

        <main className="p-4 md:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}