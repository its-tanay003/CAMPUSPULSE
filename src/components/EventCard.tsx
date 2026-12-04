import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, MapPin, Bookmark, CheckCircle2 } from 'lucide-react';
import { CampusEvent } from '../types';
import { useApp } from '../context/AppContext';

interface EventCardProps {
  event: CampusEvent;
  compact?: boolean;
}

export const EventCard: React.FC<EventCardProps> = ({ event, compact = false }) => {
  const { toggleSaveEvent, isEventSaved, isEventRegistered } = useApp();
  const saved = isEventSaved(event.id);
  const registered = isEventRegistered(event.id);

  const startDate = new Date(event.start_time);
  const dateFormatted = startDate.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
  });
  const timeFormatted = startDate.toLocaleTimeString('en-IN', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });

  const shortCategory = event.category === 'Technology' ? 'Tech' : event.category;

  return (
    <article
      className={`group bg-white border border-[#E2E8F0] rounded-2xl overflow-hidden shadow-[0_4px_20px_-4px_rgba(15,23,42,0.06)] hover:shadow-[0_12px_28px_-6px_rgba(15,23,42,0.12)] hover:-translate-y-0.5 transition-all duration-300 flex flex-col relative ${
        compact ? 'p-3.5' : 'p-0'
      }`}
    >
      {/* Cover Image with Overlaid Title & Frosted Category Pill */}
      {!compact && (
        <Link to={`/events/${event.id}`} className="relative h-40 sm:h-44 w-full bg-[#0F172A] overflow-hidden block">
          <img
            src={event.cover_image || 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80'}
            alt={`Poster for ${event.title}`}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/90 via-[#0F172A]/35 to-transparent pointer-events-none" />

          {/* Top-right frosted category pill */}
          <div className="absolute top-3 right-3 z-10 flex items-center gap-1.5">
            {registered && (
              <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-emerald-500/90 backdrop-blur-md text-white flex items-center gap-1 shadow-xs">
                <CheckCircle2 className="w-3 h-3" /> Registered
              </span>
            )}
            <span className="text-[11px] font-semibold px-3 py-1 rounded-full bg-[#0F172A]/60 backdrop-blur-md text-white border border-white/20 shadow-xs">
              {shortCategory}
            </span>
          </div>

          {/* Overlaid bold white title at bottom-left */}
          <div className="absolute bottom-3 left-3.5 right-3.5 z-10">
            <span className="text-white font-extrabold text-base sm:text-lg leading-tight drop-shadow-sm line-clamp-2 block">
              {event.title}
            </span>
          </div>
        </Link>
      )}

          {/* Body Content */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-[#64748B]">
            <span className="truncate">{event.organization?.name || 'Campus Chapter'}</span>
            <span className={`shrink-0 px-2 py-0.5 rounded-full text-[10px] font-bold ${
              event.cost === 'Free'
                ? 'bg-[#ECFDF5] text-[#16A36A]'
                : 'bg-[#FFF7ED] text-[#EA580C]'
            }`}>
              {event.cost}
            </span>
          </div>

          <h3 className="font-bold text-[#0F172A] group-hover:text-[#2563EB] transition-colors line-clamp-1 text-base leading-snug">
            <Link to={`/events/${event.id}`}>
              {event.title}
            </Link>
          </h3>

          {/* Date, Time & Venue inline metadata */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#64748B] font-medium">
            <div className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#64748B] shrink-0" />
              <span>{dateFormatted} • {timeFormatted}</span>
            </div>

            <div className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#64748B] shrink-0" />
              <span className="truncate max-w-[160px]">{event.venue?.name || 'On-campus venue'}</span>
            </div>
          </div>
        </div>

        {/* Bottom Action Row: Dark Navy "View Details" + Square Bookmark */}
        <div className="flex items-center gap-2.5">
          <Link
            to={`/events/${event.id}`}
            className="flex-1 bg-[#0F172A] hover:bg-[#1E293B] text-white font-bold text-xs sm:text-sm py-2.5 px-4 rounded-xl text-center transition-all active:scale-[0.98] shadow-xs"
          >
            View Details
          </Link>

          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              toggleSaveEvent(event.id);
            }}
            aria-label={saved ? `Remove ${event.title} from saved events` : `Save ${event.title}`}
            aria-pressed={saved}
            className={`w-10 h-10 rounded-xl border flex items-center justify-center transition-all cursor-pointer shrink-0 active:scale-95 ${
              saved
                ? 'bg-[#EFF6FF] border-[#2563EB]/30 text-[#0F172A]'
                : 'bg-white border-[#E2E8F0] text-[#64748B] hover:border-[#CBD5E1] hover:text-[#0F172A]'
            }`}
          >
            <Bookmark className={`w-4 h-4 ${saved ? 'fill-[#0F172A] text-[#0F172A]' : ''}`} aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
};

export default EventCard;
