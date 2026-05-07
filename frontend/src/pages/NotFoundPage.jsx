import { Link } from 'react-router-dom';

const NotFoundPage = () => (
  <main className="min-h-screen bg-slate-950 text-slate-100">
    <div className="container grid min-h-screen place-items-center px-4 py-16">
      <div className="rounded-3xl bg-slate-900 p-10 text-center shadow-2xl ring-1 ring-white/10">
        <h1 className="text-5xl font-semibold">404</h1>
        <p className="mt-4 text-lg text-slate-400">Page not found.</p>
        <Link to="/" className="mt-6 inline-flex rounded-full bg-brand-500 px-6 py-3 text-sm font-semibold text-white">Back to home</Link>
      </div>
    </div>
  </main>
);

export default NotFoundPage;
