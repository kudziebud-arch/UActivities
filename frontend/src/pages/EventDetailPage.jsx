import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api/axios';
import Card from '../components/ui/Card';
import Sidebar from '../layouts/Sidebar';
import Navbar from '../layouts/Navbar';

const EventDetailPage = () => {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [status, setStatus] = useState('idle');
  const [message, setMessage] = useState('');

  useEffect(() => {
    api.get(`/events/${id}`).then((res) => setEvent(res.data)).catch(() => setMessage('Unable to load event.'));
  }, [id]);

  const handleRegister = async () => {
    setStatus('loading');
    setMessage('');
    try {
      await api.post(`/events/${id}/register`);
      setStatus('success');
      setMessage('Registration submitted successfully. Wait for approval.');
    } catch (error) {
      setStatus('error');
      setMessage(error.response?.data?.message || 'Registration failed.');
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <div className="container grid gap-6 py-8 lg:grid-cols-[280px_1fr]">
        <Sidebar />
        <div className="space-y-6">
          <Navbar />
          {event ? (
            <Card>
              <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
                <div>
                  <p className="text-sm uppercase tracking-[0.25em] text-slate-400">{event.category}</p>
                  <h1 className="mt-4 text-3xl font-semibold text-slate-900 dark:text-slate-100">{event.title}</h1>
                  <p className="mt-4 text-slate-600 dark:text-slate-300">{event.description}</p>
                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    <div className="rounded-3xl bg-slate-50 p-5 dark:bg-slate-900">
                      <p className="text-sm text-slate-500">Location</p>
                      <p className="mt-2 text-base font-semibold text-slate-900 dark:text-slate-100">{event.location}</p>
                    </div>
                    <div className="rounded-3xl bg-slate-50 p-5 dark:bg-slate-900">
                      <p className="text-sm text-slate-500">Dates</p>
                      <p className="mt-2 text-base font-semibold text-slate-900 dark:text-slate-100">{new Date(event.startDate).toLocaleDateString()} - {new Date(event.endDate).toLocaleDateString()}</p>
                    </div>
                  </div>
                </div>
                <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-900">
                  <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Event details</p>
                  <p className="mt-4 text-3xl font-semibold text-slate-900 dark:text-slate-100">{event.points} pts</p>
                  <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">Capacity: {event.capacity}</p>
                  <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Organized by {event.organizer.name}</p>
                  <button onClick={handleRegister} disabled={status === 'loading'} className="mt-6 w-full rounded-2xl bg-brand-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-brand-600 disabled:cursor-not-allowed disabled:bg-slate-400">
                    {status === 'loading' ? 'Registering…' : 'Register interest'}
                  </button>
                  {message && <p className={`mt-4 text-sm ${status === 'error' ? 'text-rose-500' : 'text-brand-500'}`}>{message}</p>}
                </div>
              </div>
            </Card>
          ) : (
            <p>Loading event details...</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default EventDetailPage;
