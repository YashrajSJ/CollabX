import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { UserButton } from "@clerk/clerk-react";
import { FolderKanban, GraduationCap, LayoutDashboard, Plus, User } from "lucide-react";
import NotificationBell from "./NotificationBell.jsx";

const links = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/projects", label: "Projects", icon: FolderKanban },
  { to: "/projects/create", label: "Create", icon: Plus },
  { to: "/profile", label: "Profile", icon: User },
];

export default function Layout() {
  const { pathname } = useLocation();
  const isDashboard = pathname === "/dashboard";
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 24);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <header
        className={`transition-all duration-200 ${
          isDashboard
            ? scrolled
              ? "fixed top-0 left-0 right-0 z-30 border-b border-white/10 bg-[#00072D]/95 backdrop-blur-md shadow-md"
              : "fixed top-0 left-0 right-0 z-30 border-b border-white/15 bg-gradient-to-b from-black/75 via-black/45 to-transparent"
            : "sticky top-0 z-30 border-b border-white/10 bg-[#00072D] shadow-md"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
          {/* Logo */}
          <Link to="/dashboard" className="flex items-center gap-2 font-semibold text-white">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-amber-400 shadow-xs border border-white/15">
              <GraduationCap size={18} />
            </span>
            <span className="hidden sm:inline">CollabX</span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden h-full self-stretch items-center gap-1 md:flex">
            {links.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                end={to === "/projects" || to === "/dashboard"}
                className={({ isActive }) =>
                  `flex h-full items-center justify-center gap-2 px-4 text-sm font-semibold transition-colors rounded-none ${
                    isActive
                      ? "bg-[#FFD700] text-black shadow-none border-none"
                      : "text-white/85 hover:bg-white/10 hover:text-white"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <Icon
                      size={16}
                      className={isActive ? "text-black" : "text-white/80"}
                    />
                    {label}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Right side: bell + user */}
          <div className="flex items-center gap-2">
            <NotificationBell dark />
            <UserButton afterSignOutUrl="/sign-in" />
          </div>
        </div>

        {/* Mobile bottom nav */}
        <nav
          className={`flex h-14 overflow-x-auto border-t border-white/10 md:hidden ${
            isDashboard && !scrolled
              ? "bg-black/60 backdrop-blur-xs"
              : "bg-[#00072D]"
          }`}
        >
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/projects" || to === "/dashboard"}
              className={({ isActive }) =>
                `flex flex-1 flex-col items-center justify-center gap-0.5 text-[10px] font-semibold transition-colors h-full rounded-none ${
                  isActive
                    ? "bg-[#FFD700] text-black"
                    : "text-white/85 hover:text-white"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon size={16} className={isActive ? "text-black" : ""} />
                  {label}
                </>
              )}
            </NavLink>
          ))}
        </nav>
      </header>

      <main
        className={
          isDashboard
            ? "w-full flex-1"
            : "mx-auto w-full max-w-6xl flex-1 px-4 py-8"
        }
      >
        <Outlet />
      </main>

      <footer className="border-t border-slate-200 bg-white/80 py-5 text-xs text-slate-500">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4">
          <p className="flex items-center gap-2 font-medium text-slate-600">
            <GraduationCap size={15} className="text-[#00072D]" />
            <span>
              <strong className="text-slate-900">CollabX</strong> · Where Campus Ideas Meet Dream Teams
            </span>
          </p>
          <p className="font-medium text-slate-600">
            Built by <span className="font-semibold text-slate-900">Yashraj Singh Jhala</span>
          </p>
        </div>
      </footer>
    </div>
  );
}
