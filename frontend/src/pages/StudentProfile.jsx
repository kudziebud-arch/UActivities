import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import Sidebar from '../layouts/Sidebar';
import Navbar from '../layouts/Navbar';
import Card from '../components/ui/Card';
import api from '../api/axios';

const StudentProfile = () => {
  const user = useSelector((state) => state.auth.user);
  const [certificates, setCertificates] = useState([]);

  useEffect(() => {
    if (user?.certificates?.length) {
      Promise.all(user.certificates.map((id) => api.get(`/certificates/${id}`))).then((results) => {
        setCertificates(results.map((res) => res.data));
      }).catch(console.error);
    }
  }, [user]);

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <div className="container grid gap-6 py-8 lg:grid-cols-[280px_1fr]">
        <Sidebar />
        <div className="space-y-6">
          <Navbar />
          <Card>
            <div className="grid gap-6 sm:grid-cols-3">
              <div className="rounded-3xl bg-slate-50 p-6 dark:bg-slate-900">
                <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Name</p>
                <p className="mt-4 text-xl font-semibold">{user?.name}</p>
              </div>
              <div className="rounded-3xl bg-slate-50 p-6 dark:bg-slate-900">
                <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Rank</p>
                <p className="mt-4 text-xl font-semibold">{user?.rank || 'Learner'}</p>
              </div>
              <div className="rounded-3xl bg-slate-50 p-6 dark:bg-slate-900">
                <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Points</p>
                <p className="mt-4 text-xl font-semibold">{user?.points || 0}</p>
              </div>
            </div>
          </Card>
          <Card>
            <h3 className="text-xl font-semibold">Certificates</h3>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {certificates.length === 0 ? (
                <p className="text-slate-500">You don't have any certificates yet.</p>
              ) : certificates.map((certificate) => (
                <div key={certificate._id} className="rounded-3xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-900">
                  <h4 className="text-lg font-semibold text-slate-900 dark:text-slate-100">{certificate.event.title}</h4>
                  <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Issued {new Date(certificate.issueDate).toLocaleDateString()}</p>
                  <a href={certificate.fileUrl} target="_blank" rel="noreferrer" className="mt-4 inline-flex rounded-full bg-brand-500 px-4 py-2 text-sm font-semibold text-white">Download PDF</a>
                </div>
              ))}
            </div>
          </Card>
          <Card>
            <h3 className="text-xl font-semibold">Achievements</h3>
            <div className="mt-4 flex flex-wrap gap-3">
              {user?.badges?.length ? user.badges.map((badge) => (
                <span key={badge} className="rounded-full bg-brand-100 px-4 py-2 text-sm text-brand-700 dark:bg-brand-500/20 dark:text-brand-200">{badge}</span>
              )) : <p className="text-slate-500">No badges earned yet.</p>}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default StudentProfile;
