import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Home,
  Bell,
  MessageSquare,
  BookOpen,
  Calendar,
  Users,
  ShoppingCart,
  Briefcase,
  Map,
  Vote,
  Zap
} from 'lucide-react';

const Sidebar: React.FC = () => {
  const location = useLocation();

  const menuItems = [
    { name: 'Dashboard', path: '/dashboard', icon: Home },
    { name: 'Notices', path: '/notices', icon: Bell },
    { name: 'Forums', path: '/forums', icon: MessageSquare },
    { name: 'Resources', path: '/resources', icon: BookOpen },
    { name: 'Events', path: '/events', icon: Calendar },
    { name: 'Clubs', path: '/clubs', icon: Users },
    { name: 'Marketplace', path: '/marketplace', icon: ShoppingCart },
    { name: 'Placements', path: '/placements', icon: Briefcase },
    { name: 'Campus Map', path: '/map', icon: Map },
    { name: 'Voting', path: '/voting', icon: Vote },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 lg:pt-16 lg:bg-white lg:border-r lg:border-gray-200">
      <div className="flex flex-col flex-grow pt-5 pb-4 overflow-y-auto">
        <nav className="mt-5 flex-1 px-2 space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.name}
                to={item.path}
                className={cn(
                  'group flex items-center px-2 py-2 text-sm font-medium rounded-md transition-colors',
                  isActive(item.path)
                    ? 'bg-blue-50 text-blue-600'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                )}
              >
                <Icon
                  className={cn(
                    'mr-3 flex-shrink-0 h-5 w-5',
                    isActive(item.path) ? 'text-blue-500' : 'text-gray-400 group-hover:text-gray-500'
                  )}
                />
                {item.name}
              </Link>
            );
          })}
        </nav>

        {/* Quick Stats */}
        <div className="flex-shrink-0 px-2 mt-6">
          <div className="bg-gradient-to-r from-blue-500 to-teal-600 rounded-lg p-4 text-white">
            <div className="flex items-center">
              <Zap className="h-5 w-5" />
              <span className="ml-2 text-sm font-medium">Your Stats</span>
            </div>
            <div className="mt-2 space-y-1">
              <div className="flex justify-between text-xs">
                <span>Posts</span>
                <span className="font-semibold">24</span>
              </div>
              <div className="flex justify-between text-xs">
                <span>Points</span>
                <span className="font-semibold">1,247</span>
              </div>
              <div className="flex justify-between text-xs">
                <span>Rank</span>
                <span className="font-semibold">#156</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}

export default Sidebar;