import { Link } from 'react-router-dom';
import { ArrowRight, Award, CalendarDays, ShieldCheck } from 'lucide-react';

const LandingPage = () => {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-brand-900 text-white">
      <section className="container grid min-h-screen gap-12 py-16 lg:grid-cols-[1.3fr_0.8fr] lg:items-center">
        <div className="space-y-8">
          <div className="inline-flex items-center gap-3 rounded-full bg-white/10 px-5 py-2 text-sm text-slate-200 backdrop-blur">
            <ShieldCheck className="h-4 w-4 text-brand-300" /> Trusted event management for education
          </div>
          <div className="max-w-2xl space-y-6">
            <h1 className="text-5xl font-semibold tracking-tight sm:text-6xl">Automate participation, certificates, and student engagement.</h1>
            <p className="text-lg text-slate-300">UActivities gives schools, organizers, and learners a centralized dashboard for events, achievements, analytics, and verified certifications.</p>
            <div className="flex flex-wrap gap-4">
              <Link to="/register" className="rounded-full bg-brand-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-400">Get Started</Link>
              <Link to="/login" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white/90 transition hover:bg-white/10">Login <ArrowRight className="h-4 w-4" /></Link>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <p className="text-sm uppercase tracking-[0.2em] text-slate-300">Powered by</p>
              <p className="mt-3 text-2xl font-semibold">Realtime events</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <p className="text-sm uppercase tracking-[0.2em] text-slate-300">Built for</p>
              <p className="mt-3 text-2xl font-semibold">Certificate workflows</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <p className="text-sm uppercase tracking-[0.2em] text-slate-300">Designed for</p>
              <p className="mt-3 text-2xl font-semibold">Student achievement</p>
            </div>
          </div>
        </div>
        <div className="rounded-[2rem] bg-slate-900/80 p-10 shadow-2xl ring-1 ring-white/10">
          <div className="space-y-4 text-slate-100">
            <div className="flex items-center gap-3 text-brand-300"><Award className="h-5 w-5" /> <span className="font-semibold">Certification automation</span></div>
            <p>Streamline approvals, generate PDF certificates, and link them directly to a student portfolio.</p>
            <div className="rounded-3xl bg-slate-950 p-6 ring-1 ring-white/10">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Upcoming activity</p>
                  <h2 className="mt-3 text-2xl font-semibold">STEM Learning Jam</h2>
                  <p className="mt-2 text-sm text-slate-400">June 13 • Main Hall</p>
                </div>
                <CalendarDays className="h-8 w-8 text-brand-400" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default LandingPage;
