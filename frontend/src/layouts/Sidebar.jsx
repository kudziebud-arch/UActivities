import { NavLink } from 'react-router-dom';
import {Home, LayoutDashboard, ShieldCheck, Users, CalendarDays, Trophy } from 'lucide-react';
import { useSelector } from 'react-redux';

const navItems = [
  { label: 'Dashboard', to: '/dashboard', icon: LayoutDashboard, roles: ['admin', 'faculty', 'student'] },
  { label: 'Activities', to: '/dashboard', icon: CalendarDays, roles: ['faculty', 'student'] },
  { label: 'Admin', to: '/admin', icon: ShieldCheck, roles: ['admin'] },
  { label: 'Faculty', to: '/faculty', icon: Users, roles: ['faculty'] },
  { label: 'Leaderboard', to: '/dashboard', icon: Trophy, roles: ['student'] },
];

const Sidebar = () => {
  const user = useSelector((state) => state.auth.user);

  return (
    <aside className="hidden md:flex md:w-72 md:flex-col md:gap-4 md:border-r md:border-slate-200 md:bg-white md:p-6 dark:md:border-slate-800 dark:md:bg-slate-900">
      <div className="mb-6 border-b border-slate-200 pb-4 dark:border-slate-800">
        <p className="text-sm uppercase tracking-wider text-slate-500">UActivities</p>
        <p className="mt-2 text-xl font-semibold">Welcome, {user?.name}</p>
      </div>
      <nav className="space-y-2">
        {navItems.filter((item) => item.roles.includes(user?.role)).map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${isActive ? 'bg-brand-500 text-white' : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800'}`
              }
            >
              <Icon className="h-5 w-5" />
              {item.label}
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
};

export default Sidebar;
