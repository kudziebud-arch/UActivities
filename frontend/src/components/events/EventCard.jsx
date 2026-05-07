import { CalendarDays, MapPin, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

const EventCard = ({ event }) => {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.25em] text-brand-600">{event.category}</p>
          <h3 className="mt-3 text-xl font-semibold text-slate-900 dark:text-slate-100">{event.title}</h3>
        </div>
        <Sparkles className="h-8 w-8 text-brand-500" />
      </div>
      <p className="mt-4 text-sm leading-6 text-slate-600 dark:text-slate-300">{event.description}</p>
      <div className="mt-6 flex flex-wrap gap-3 text-sm text-slate-500 dark:text-slate-400">
        <span className="inline-flex items-center gap-2"><CalendarDays className="h-4 w-4" />{new Date(event.startDate).toLocaleDateString()}</span>
        <span className="inline-flex items-center gap-2"><MapPin className="h-4 w-4" />{event.location}</span>
      </div>
      <Link to={`/events/${event._id}`} className="mt-6 inline-flex items-center rounded-full bg-brand-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-600">
        View Details
      </Link>
    </div>
  );
};

export default EventCard;
