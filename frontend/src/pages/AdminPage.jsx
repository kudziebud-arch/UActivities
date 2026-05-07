import { useEffect, useState } from 'react';
import { ShieldCheck, Users, FileSearch } from 'lucide-react';
import api from '../api/axios';
import Sidebar from '../layouts/Sidebar';
import Navbar from '../layouts/Navbar';
import Card from '../components/ui/Card';

const AdminPage = () => {
  const [users, setUsers] = useState([]);
  const [stats, setStats] = useState(null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    api.get('/users').then((res) => setUsers(res.data)).catch(console.error);
    api.get('/users/statistics').then((res) => setStats(res.data)).catch(console.error);
  }, []);

  const deleteUser = async (userId) => {
    try {
      await api.delete(`/users/${userId}`);
      setUsers((current) => current.filter((user) => user._id !== userId));
      setMessage('User deleted successfully.');
    } catch (error) {
      setMessage(error.response?.data?.message || 'Unable to delete user.');
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <div className="container grid gap-6 py-8 lg:grid-cols-[280px_1fr]">
        <Sidebar />
        <div className="space-y-6">
          <Navbar />
          <Card>
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Admin panel</p>
                <h2 className="mt-3 text-2xl font-semibold">System overview</h2>
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-3xl bg-slate-50 p-5 dark:bg-slate-900">
                  <p className="text-sm text-slate-500">Total users</p>
                  <p className="mt-3 text-3xl font-semibold">{stats?.totalUsers ?? '—'}</p>
                </div>
                <div className="rounded-3xl bg-slate-50 p-5 dark:bg-slate-900">
                  <p className="text-sm text-slate-500">Active events</p>
                  <p className="mt-3 text-3xl font-semibold">{stats?.totalEvents ?? '—'}</p>
                </div>
                <div className="rounded-3xl bg-slate-50 p-5 dark:bg-slate-900">
                  <p className="text-sm text-slate-500">Approved participation</p>
                  <p className="mt-3 text-3xl font-semibold">{stats?.totalParticipation ?? '—'}</p>
                </div>
              </div>
            </div>
          </Card>
          <Card>
            <div className="mb-6 flex items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.25em] text-slate-400">User management</p>
                <h3 className="mt-2 text-xl font-semibold">Manage accounts</h3>
              </div>
              <div className="inline-flex items-center gap-2 rounded-full bg-brand-500 px-4 py-2 text-sm font-semibold text-white">
                <Users className="h-4 w-4" /> Users
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-slate-200 text-left text-sm dark:divide-slate-800">
                <thead className="bg-slate-50 text-slate-500 dark:bg-slate-900 dark:text-slate-400">
                  <tr>
                    <th className="px-4 py-3">Name</th>
                    <th className="px-4 py-3">Email</th>
                    <th className="px-4 py-3">Role</th>
                    <th className="px-4 py-3">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {users.map((user) => (
                    <tr key={user._id} className="hover:bg-slate-100 dark:hover:bg-slate-900">
                      <td className="px-4 py-3 font-semibold text-slate-900 dark:text-slate-100">{user.name}</td>
                      <td className="px-4 py-3 text-slate-600 dark:text-slate-300">{user.email}</td>
                      <td className="px-4 py-3 text-slate-500 dark:text-slate-400">{user.role}</td>
                      <td className="px-4 py-3">
                        <button onClick={() => deleteUser(user._id)} className="rounded-full bg-rose-500 px-4 py-2 text-xs font-semibold text-white transition hover:bg-rose-600">Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
          <Card>
            <div className="flex items-center gap-4">
              <ShieldCheck className="h-6 w-6 text-brand-500" />
              <div>
                <p className="text-sm text-slate-500">Reports</p>
                <p className="font-semibold">Export activity and audit logs to PDF or Excel any time.</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AdminPage;
