import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchEvents, fetchLeaderboard } from '../features/events/eventSlice';
import Sidebar from '../layouts/Sidebar';
import Navbar from '../layouts/Navbar';
import EventCard from '../components/events/EventCard';
import Card from '../components/ui/Card';

const DashboardPage = () => {
  const dispatch = useDispatch();
  const { events, leaderboard, status } = useSelector((state) => state.events);
  const user = useSelector((state) => state.auth.user);

  useEffect(() => {
    dispatch(fetchEvents());
    dispatch(fetchLeaderboard());
  }, [dispatch]);

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <div className="container grid gap-6 py-8 lg:grid-cols-[280px_1fr]">
        <Sidebar />
        <div className="space-y-6">
          <Navbar />
          <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
            <Card>
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Welcome back</p>
                  <h2 className="mt-3 text-2xl font-semibold">{user?.role === 'student' ? 'Your learning summary' : 'Your activity center'}</h2>
                </div>
              </div>
              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                <div className="rounded-3xl bg-slate-50 p-5 dark:bg-slate-900">
                  <p className="text-sm text-slate-500">Events available</p>
                  <p className="mt-4 text-3xl font-bold text-slate-900 dark:text-slate-50">{events.length}</p>
                </div>
                <div className="rounded-3xl bg-slate-50 p-5 dark:bg-slate-900">
                  <p className="text-sm text-slate-500">Leaderboard rank</p>
                  <p className="mt-4 text-3xl font-bold text-slate-900 dark:text-slate-50">{user?.rank || 'Learner'}</p>
                </div>
                <div className="rounded-3xl bg-slate-50 p-5 dark:bg-slate-900">
                  <p className="text-sm text-slate-500">Points earned</p>
                  <p className="mt-4 text-3xl font-bold text-slate-900 dark:text-slate-50">{user?.points || 0}</p>
                </div>
              </div>
            </Card>
            <Card>
              <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Top performers</p>
              <div className="mt-6 space-y-4">
                {leaderboard.slice(0, 5).map((student) => (
                  <div key={student._id} className="flex items-center justify-between gap-3 rounded-3xl bg-slate-100 p-4 dark:bg-slate-900">
                    <div>
                      <p className="font-semibold text-slate-900 dark:text-slate-100">{student.name}</p>
                      <p className="text-sm text-slate-500 dark:text-slate-400">{student.rank}</p>
                    </div>
                    <span className="rounded-full bg-brand-500 px-3 py-1 text-xs font-semibold text-white">{student.points} pts</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>
          <Card>
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Featured activities</p>
                <h3 className="mt-3 text-xl font-semibold">Popular events</h3>
              </div>
            </div>
            <div className="mt-6 grid gap-4 xl:grid-cols-2">
              {status === 'loading' ? <p>Loading events...</p> : events.slice(0, 4).map((event) => <EventCard key={event._id} event={event} />)}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
