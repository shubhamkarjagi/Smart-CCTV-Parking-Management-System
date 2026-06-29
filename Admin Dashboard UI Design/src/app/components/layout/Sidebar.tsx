import { Link, useLocation } from 'react-router';
import { 
  LayoutDashboard, 
  Users, 
  Car, 
  UserCircle, 
  Video, 
  AlertTriangle, 
  FileText, 
  LogOut 
} from 'lucide-react';

const menuItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
  { icon: Users, label: 'Users', path: '/users' },
  { icon: Car, label: 'Vehicles', path: '/vehicles' },
  { icon: Video, label: 'Live Detection', path: '/live-detection' },
];

export function Sidebar() {
  const location = useLocation();

  return (
    <div className="w-64 bg-[#1e3a8a] min-h-screen text-white flex flex-col">
      {/* Logo/Title */}
      <div className="p-6 border-b border-blue-700">
        <div className="flex items-center gap-3">
          <Video className="w-8 h-8 text-cyan-400" />
          <div>
            <h1 className="font-bold text-lg">CCTV Parking</h1>
            <p className="text-xs text-cyan-400">Management System</p>
          </div>
        </div>
      </div>

      {/* Menu Items */}
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            
            return (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-cyan-500 text-white shadow-lg'
                      : 'text-blue-100 hover:bg-blue-800'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Logout */}
      <div className="p-4 border-t border-blue-700">
        <button className="flex items-center gap-3 px-4 py-3 rounded-lg text-blue-100 hover:bg-blue-800 transition-colors w-full">
          <LogOut className="w-5 h-5" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
}
