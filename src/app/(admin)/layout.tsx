import Link from "next/link";
import {
  Baby, Dog, PawPrint, LayoutDashboard, FileText, Settings, LogOut,
} from "lucide-react";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex bg-gray-50">
      {/* ── Sidebar ─────────────────────────────────────────────────── */}
      <aside className="w-64 bg-white shadow flex flex-col justify-between p-6 text-gray-800">
        <div>
          <h2 className="text-xl font-bold border-b pb-4 mb-4">Admin Panel</h2>
          <nav className="space-y-4 text-sm">
            <NavItem href="/admin/dashboard" icon={LayoutDashboard} label="Dashboard" />
            <NavItem href="/admin/dashboard/puppies" icon={Dog} label="Puppies" />
            <NavItem href="/admin/dashboard/dogs" icon={PawPrint} label="Our Dogs" />
            <NavItem href="/admin/dashboard/litters" icon={Baby} label="Litters" />
            <NavItem href="/admin/dashboard/pages" icon={FileText} label="Website Pages" />
            <NavItem href="/admin/dashboard/settings" icon={Settings} label="Settings" />
          </nav>
        </div>

        <footer className="border-t pt-4 mt-4 flex items-center justify-between text-xs text-gray-500">
          <span>Admin Panel • v1.0</span>
          <Link href="/logout" className="flex items-center gap-1 text-red-500 hover:underline">
            <LogOut className="w-4 h-4" /> Logout
          </Link>
        </footer>
      </aside>

      {/* ── Main Content ─────────────────────────────────────────────── */}
      <main className="flex-1 p-6 overflow-y-auto">{children}</main>
    </div>
  );
}

/* helper */
function NavItem({ href, icon: Icon, label }: { href: string; icon: any; label: string }) {
  return (
    <Link href={href} className="flex items-center gap-2 hover:text-primary">
      <Icon className="w-4 h-4" aria-hidden="true" /> {label}
    </Link>
  );
}
