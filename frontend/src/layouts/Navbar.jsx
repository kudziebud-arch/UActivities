import { useState, useRef, useEffect } from 'react';
import { Bell, LogOut } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../features/auth/authSlice';

const Navbar = () => {
  const dispatch = useDispatch();
  const notifications = useSelector((state) => state.notifications.list);
  const [open, setOpen] = useState(false);
  const panelRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (panelRef.current && !panelRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    window.addEventListener('mousedown', handleClickOutside);
    return () => window.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="relative flex items-center justify-between gap-4 border-b border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-950 md:px-8">
      <div>
        <h1 className="text-lg font-semibold">UActivities Dashboard</h1>
        <p className="text-sm text-slate-500">Insights, events, and student progress in one place.</p>
      </div>
      <div className="flex items-center gap-4">
        <div className="relative" ref={panelRef}>
          <button onClick={() => setOpen((value) => !value)} className="relative inline-flex items-center rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2 text-slate-700 transition hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800">
            <Bell className="h-5 w-5" />
            {notifications.length > 0 && <span className="absolute -right-1 -top-1 inline-flex h-4 w-4 items-center justify-center rounded-full bg-brand-500 text-[10px] text-white">{notifications.length}</span>}
          </button>
          {open && (
            <div className="absolute right-0 top-14 z-20 w-80 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl dark:border-slate-800 dark:bg-slate-900">
              <div className="space-y-3 p-4">
                <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">Notifications</p>
                {notifications.length === 0 ? (
                  <p className="text-sm text-slate-500">No new notifications</p>
                ) : (
                  notifications.map((item) => (
                    <div key={item.id} className="rounded-3xl bg-slate-50 p-3 dark:bg-slate-950">
                      <p className="text-sm font-medium text-slate-900 dark:text-slate-100">{item.title}</p>
                      <p className="text-sm text-slate-500">{item.message}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
        <button onClick={() => dispatch(logout())} className="inline-flex items-center gap-2 rounded-2xl bg-brand-500 px-4 py-2 text-white transition hover:bg-brand-700">
          <LogOut className="h-4 w-4" /> Sign Out
        </button>
      </div>
    </header>
  );
};

export default Navbar;
