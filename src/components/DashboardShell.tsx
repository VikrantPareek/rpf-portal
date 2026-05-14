"use client";
import { useTheme } from "next-themes";
import { useRouter, usePathname } from "next/navigation";
import { UserPayload } from "@/lib/auth";

export default function DashboardShell({
  children,
  user,
}: {
  children: React.ReactNode;
  user: UserPayload;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
  }

  const navItems = [
    { label: "Customers", href: "/dashboard/customers", icon: "👥" },
    { label: "RFP Requests", href: "/dashboard/rfp", icon: "📋" },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white flex font-mono">
      <aside className="w-64 bg-zinc-900 border-r border-zinc-800 flex flex-col">
        <div className="p-6 border-b border-zinc-800">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-cyan-400 rounded-sm rotate-12" />
            <span className="text-white font-bold tracking-widest uppercase text-sm">
              RFP Portal
            </span>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.href}
              onClick={() => router.push(item.href)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition-all ${
                pathname === item.href
                  ? "bg-cyan-950/60 text-cyan-400 border border-cyan-900"
                  : "text-zinc-400 hover:bg-zinc-800 hover:text-white"
              }`}
            >
              <span>{item.icon}</span>
              <span className="tracking-wide">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-zinc-800">
          <div className="mb-3 px-4">
            <p className="text-white text-sm font-semibold">{user.username}</p>
            <span
              className={`text-xs px-2 py-0.5 rounded-full font-bold uppercase tracking-widest ${
                user.role === "admin"
                  ? "bg-cyan-950 text-cyan-400"
                  : "bg-violet-950 text-violet-400"
              }`}
            >
              {user.role}
            </span>
          </div>
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="w-full text-zinc-500 hover:text-white text-xs tracking-widest uppercase py-2 transition-colors mb-1"
          >
            {theme === "dark" ? "☀️ Light Mode" : "🌙 Dark Mode"}
          </button>
          <button
            onClick={logout}
            className="w-full text-zinc-500 hover:text-red-400 text-xs tracking-widest uppercase py-2 transition-colors"
          >
            Sign Out
          </button>
        </div>
      </aside>

      <main className="flex-1 p-8 overflow-auto">{children}</main>
    </div>
  );
}
