import Link from 'next/link';
import {
  PawPrint,
  Dog,
  Baby,
  LayoutDashboard,
  FileText,
  Settings,
  LogOut,
} from 'lucide-react';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-md flex flex-col justify-between py-6 px-4 text-gray-800">
        <div>
          <h2 className="text-xl font-bold border-b pb-4 mb-4">Admin Panel</h2>
          <nav className="space-y-4">
            <Link href="/dashboard" className="flex items-center gap-3 hover:text-primary">
              <LayoutDashboard className="w-5 h-5" /> Dashboard
            </Link>
            <Link href="/dashboard/puppies" className="flex items-center gap-3 hover:text-primary">
              <Dog className="w-5 h-5" /> Puppies
            </Link>
            <Link href="/dashboard/dogs" className="flex items-center gap-3 hover:text-primary">
              <PawPrint className="w-5 h-5" /> Our Dogs
            </Link>
            <Link href="/dashboard/litters" className="flex items-center gap-3 hover:text-primary">
              <Baby className="w-5 h-5" /> Litters
            </Link>
            <Link href="/dashboard/pages" className="flex items-center gap-3 hover:text-primary">
              <FileText className="w-5 h-5" /> Website Pages
            </Link>
            <Link href="/dashboard/settings" className="flex items-center gap-3 hover:text-primary">
              <Settings className="w-5 h-5" /> Settings
            </Link>
          </nav>
        </div>
        <div className="border-t pt-4 mt-4 text-sm text-gray-500 flex items-center justify-between">
          <span>Admin Panel v1.0</span>
          <Link href="/logout" className="flex items-center gap-2 text-red-500 hover:underline">
            <LogOut className="w-4 h-4" /> Logout
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 overflow-y-auto">{children}</main>
    </div>
  );
}
