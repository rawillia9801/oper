import React from "react";
import { Outlet, Link } from "react-router-dom";
import {
  LayoutDashboard,
  Dog,
  Baby,
  PawPrint,
  FileText,
  Settings,
  LogOut,
} from "lucide-react";

export default function AdminLayout() {
  return (
    <div className="min-h-screen flex bg-gray-50">
      <aside className="w-64 bg-white shadow flex flex-col justify-between p-6">
        <div>
          <h2 className="text-xl font-bold border-b pb-4 mb-4">Admin Panel</h2>
          <nav className="space-y-4 text-sm">
            <NavItem to="/admin/dashboard" icon={LayoutDashboard} label="Dashboard" />
            <NavItem to="/admin/puppies" icon={Dog} label="Puppies" />
            <NavItem to="/admin/litters" icon={Baby} label="Litters" />
            <NavItem to="/admin/dogs" icon={PawPrint} label="Our Dogs" />
            <NavItem to="/admin/pages" icon={FileText} label="Website Pages" />
            <NavItem to="/admin/settings" icon={Settings} label="Settings" />
          </nav>
        </div>
        <footer className="border-t pt-4 mt-4 text-xs text-gray-500 flex justify-between">
          <span>Admin v1.0</span>
          <Link to="/logout" className="flex items-center gap-1 text-red-500 hover:underline">
            <LogOut className="w-4 h-4" /> Logout
          </Link>
        </footer>
      </aside>

      <main className="flex-1 p-6 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
}

function NavItem({ to, icon: Icon, label }) {
  return (
    <Link to={to} className="flex items-center gap-2 hover:text-blue-600">
      <Icon className="w-4 h-4" /> {label}
    </Link>
  );
}
