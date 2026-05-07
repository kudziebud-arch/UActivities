import { useEffect, useState } from 'react';
import { PlusCircle, UploadCloud, CheckCircle } from 'lucide-react';
import Sidebar from '../layouts/Sidebar';
import Navbar from '../layouts/Navbar';
import Card from '../components/ui/Card';
import api from '../api/axios';

const FacultyPage = () => {
  const [events, setEvents] = useState([]);
  const [selectedFile, setSelectedFile] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: '', description: '', category: 'General', location: '', startDate: '', endDate: '', capacity: 100, points: 10 });
  const [message, setMessage] = useState('');

  useEffect(() => {
    api.get('/events').then((res) => setEvents(res.data)).catch(console.error);
  }, []);

  const submitCsv = async (eventId) => {
    if (!selectedFile) {
      setMessage('Choose a CSV file first.');
      return;
    }
    const formData = new FormData();
    formData.append('file', selectedFile);
    try {
      await api.post(`/events/${eventId}/participants/upload`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setMessage('Participant list uploaded successfully.');
    } catch (error) {
      setMessage(error.response?.data?.message || 'Upload failed.');
    }
  };

  const createEvent = async () => {
    try {
      const response = await api.post('/events', form);
      setEvents((current) => [response.data, ...current]);
      setForm({ title: '', description: '', category: 'General', location: '', startDate: '', endDate: '', capacity: 100, points: 10 });
      setShowForm(false);
      setMessage('Event created successfully.');
    } catch (error) {
      setMessage(error.response?.data?.message || 'Unable to create event.');
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <div className="container grid gap-6 py-8 lg:grid-cols-[280px_1fr]">
        <Sidebar />
        <div className="space-y-6">
          <Navbar />
          <Card>
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Faculty console</p>
                <h2 className="mt-3 text-2xl font-semibold">Organize events and issue certificates</h2>
              </div>
              <button onClick={() => setShowForm((current) => !current)} className="inline-flex items-center gap-2 rounded-full bg-brand-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-600">
                <PlusCircle className="h-4 w-4" /> {showForm ? 'Hide form' : 'Create new event'}
              </button>
            </div>
            {showForm && (
              <div className="mt-6 space-y-4 rounded-3xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-900">
                <div className="grid gap-4 sm:grid-cols-2">
                  <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Title" className="rounded-3xl border border-slate-200 bg-white p-4 text-slate-900 outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100" />
                  <input value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} placeholder="Category" className="rounded-3xl border border-slate-200 bg-white p-4 text-slate-900 outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100" />
                  <input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} placeholder="Location" className="rounded-3xl border border-slate-200 bg-white p-4 text-slate-900 outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100" />
                  <input value={form.points} onChange={(e) => setForm({ ...form, points: Number(e.target.value) })} type="number" placeholder="Points" className="rounded-3xl border border-slate-200 bg-white p-4 text-slate-900 outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100" />
                </div>
                <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Description" rows="4" className="w-full rounded-3xl border border-slate-200 bg-white p-4 text-slate-900 outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100" />
                <div className="grid gap-4 sm:grid-cols-2">
                  <input value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })} type="date" className="rounded-3xl border border-slate-200 bg-white p-4 text-slate-900 outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100" />
                  <input value={form.endDate} onChange={(e) => setForm({ ...form, endDate: e.target.value })} type="date" className="rounded-3xl border border-slate-200 bg-white p-4 text-slate-900 outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100" />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <input value={form.capacity} onChange={(e) => setForm({ ...form, capacity: Number(e.target.value) })} type="number" placeholder="Capacity" className="rounded-3xl border border-slate-200 bg-white p-4 text-slate-900 outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100" />
                  <button onClick={createEvent} className="rounded-3xl bg-brand-500 px-5 py-4 text-sm font-semibold text-white transition hover:bg-brand-600">Create event</button>
                </div>
              </div>
            )}
            {message && <p className="mt-4 text-sm text-brand-500">{message}</p>}
          </Card>
          <div className="grid gap-6 xl:grid-cols-2">
            {events.slice(0, 4).map((event) => (
              <Card key={event._id}>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm uppercase tracking-[0.25em] text-slate-400">{event.category}</p>
                    <h3 className="mt-2 text-xl font-semibold text-slate-900 dark:text-slate-100">{event.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{event.description}</p>
                  </div>
                  <div className="rounded-3xl bg-brand-500 px-4 py-2 text-sm font-semibold text-white">{event.points} pts</div>
                </div>
                <div className="mt-6 space-y-3">
                  <label className="block text-sm font-medium text-slate-300">Upload participants</label>
                  <input type="file" accept=".csv" onChange={(e) => setSelectedFile(e.target.files?.[0] || null)} className="w-full rounded-3xl border border-slate-200 bg-slate-50 p-3 text-sm text-slate-900 outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100" />
                  <button onClick={() => submitCsv(event._id)} className="inline-flex items-center gap-2 rounded-2xl bg-brand-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-brand-600">
                    <UploadCloud className="h-4 w-4" /> Upload CSV
                  </button>
                </div>
                <div className="mt-6 flex items-center gap-2 text-sm text-slate-500">
                  <CheckCircle className="h-4 w-4" /> Ready to approve participation and generate certificates.
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FacultyPage;
