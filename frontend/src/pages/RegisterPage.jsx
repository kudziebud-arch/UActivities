import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Navigate, Link } from 'react-router-dom';
import { registerUser } from '../features/auth/authSlice';
import Button from '../components/ui/Button';

const RegisterPage = () => {
  const dispatch = useDispatch();
  const { user, status, error } = useSelector((state) => state.auth);
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'student' });

  if (user) return <Navigate to="/dashboard" replace />;

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <div className="container grid min-h-screen place-items-center px-4 py-12">
        <div className="w-full max-w-md rounded-[2rem] border border-slate-800 bg-slate-900/95 p-8 shadow-2xl ring-1 ring-white/10">
          <h1 className="text-3xl font-semibold">Create an account.</h1>
          <p className="mt-2 text-sm text-slate-400">Register to track events, claim certificates, and monitor your progress.</p>
          <form className="mt-8 space-y-6" onSubmit={(e) => { e.preventDefault(); dispatch(registerUser(form)); }}>
            <label className="block text-sm font-medium text-slate-300">Name</label>
            <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} type="text" required className="w-full rounded-3xl border border-slate-800 bg-slate-950 p-4 text-white outline-none transition focus:border-brand-500" />

            <label className="block text-sm font-medium text-slate-300">Email</label>
            <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} type="email" required className="w-full rounded-3xl border border-slate-800 bg-slate-950 p-4 text-white outline-none transition focus:border-brand-500" />

            <label className="block text-sm font-medium text-slate-300">Password</label>
            <input value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} type="password" required className="w-full rounded-3xl border border-slate-800 bg-slate-950 p-4 text-white outline-none transition focus:border-brand-500" />

            <label className="block text-sm font-medium text-slate-300">Role</label>
            <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} className="w-full rounded-3xl border border-slate-800 bg-slate-950 p-4 text-white outline-none transition focus:border-brand-500">
              <option value="student">Student</option>
              <option value="faculty">Faculty</option>
            </select>

            {error && <p className="text-sm text-rose-400">{error}</p>}
            <Button type="submit" className="w-full">{status === 'loading' ? 'Registering…' : 'Create account'}</Button>
          </form>
          <p className="mt-6 text-center text-sm text-slate-500">Already have an account? <Link to="/login" className="text-brand-400 hover:text-brand-200">Sign in</Link></p>
        </div>
      </div>
    </main>
  );
};

export default RegisterPage;
