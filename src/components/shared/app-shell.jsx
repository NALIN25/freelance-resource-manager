import { LayoutDashboard, Users, ClipboardList, Code2, GitMerge, BarChart3, Settings, LogOut, Menu, X } from "lucide-react";
import { NavLink } from "react-router-dom";
import { NAV_ITEMS } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useState } from "react";

const NAV_ICONS = {
  "/": LayoutDashboard,
  "/clients": Users,
  "/requirements": ClipboardList,
  "/developers": Code2,
  "/assignments": GitMerge,
  "/finance": BarChart3,
  "/settings": Settings,
};

export function AppShell({ onSignOut, children, profile }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="lg:hidden flex items-center justify-between px-4 py-3 bg-white border-b border-slate-200 shadow-sm sticky top-0 z-40">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
            <span className="text-white text-xs font-bold">RM</span>
          </div>
          <span className="font-bold text-slate-800 text-sm">Resource Manager</span>
        </div>
        <button onClick={() => setMobileOpen(!mobileOpen)} className="p-2 rounded-lg hover:bg-slate-100 text-slate-600">
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </header>

      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-30 bg-black/40" onClick={() => setMobileOpen(false)}>
          <div className="absolute left-0 top-[57px] bottom-0 w-72 bg-white shadow-xl" onClick={(e) => e.stopPropagation()}>
            <nav className="p-4 space-y-1">
              {NAV_ITEMS.map((item) => {
                const Icon = NAV_ICONS[item.path] || LayoutDashboard;
                return (
                  <NavLink key={item.path} to={item.path} end={item.path === "/"} onClick={() => setMobileOpen(false)}
                    className={({ isActive }) => cn("flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all",
                      isActive ? "bg-indigo-600 text-white" : "text-slate-600 hover:bg-slate-100")}>
                    <Icon className="h-4 w-4 flex-shrink-0" />
                    {item.label}
                  </NavLink>
                );
              })}
            </nav>
            <div className="px-4 pb-4 border-t border-slate-100 mt-2 pt-4">
              <Button variant="ghost" className="w-full justify-start text-slate-500 text-sm" onClick={onSignOut}>
                <LogOut className="h-4 w-4 mr-2" />Sign out
              </Button>
            </div>
          </div>
        </div>
      )}

      <div className="mx-auto flex min-h-screen max-w-[1600px] flex-col lg:flex-row">
        <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:min-h-screen bg-white border-r border-slate-200 fixed left-0 top-0 bottom-0">
          <div className="px-5 py-6 border-b border-slate-100">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center shadow-sm">
                <span className="text-white text-sm font-bold">RM</span>
              </div>
              <div>
                <h1 className="font-bold text-slate-900 text-sm leading-tight">Resource Manager</h1>
                <p className="text-xs text-slate-400 mt-0.5">Operations Dashboard</p>
              </div>
            </div>
          </div>

          <nav className="flex-1 p-4 space-y-1">
            {NAV_ITEMS.map((item) => {
              const Icon = NAV_ICONS[item.path] || LayoutDashboard;
              return (
                <NavLink key={item.path} to={item.path} end={item.path === "/"}
                  className={({ isActive }) => cn("flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all group",
                    isActive ? "bg-indigo-50 text-indigo-700 border border-indigo-100" : "text-slate-500 hover:bg-slate-50 hover:text-slate-800")}>
                  {({ isActive }) => (
                    <>
                      <Icon className={cn("h-4 w-4 flex-shrink-0", isActive ? "text-indigo-600" : "text-slate-400 group-hover:text-slate-600")} />
                      {item.label}
                    </>
                  )}
                </NavLink>
              );
            })}
          </nav>

          <div className="p-4 border-t border-slate-100">
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 mb-3">
              <p className="text-xs text-slate-400 uppercase tracking-widest font-semibold mb-1">Admin</p>
              <p className="font-semibold text-slate-800 text-sm truncate">{profile?.full_name ?? "Your workspace"}</p>
              <p className="text-xs text-slate-400 truncate">{profile?.company_name ?? profile?.title ?? "Update in settings"}</p>
            </div>
            <Button variant="ghost" className="w-full justify-start text-slate-400 text-xs hover:text-slate-700" onClick={onSignOut}>
              <LogOut className="h-3.5 w-3.5 mr-2" />Sign out
            </Button>
          </div>
        </aside>

        <main className="flex-1 lg:ml-64 p-4 md:p-6 lg:p-8 min-h-screen">{children}</main>
      </div>
    </div>
  );
}
