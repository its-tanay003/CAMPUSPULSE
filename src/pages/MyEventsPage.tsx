import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Bookmark,
  CheckCircle2,
  Trash2,
  Download,
  ChevronLeft,
  Ticket
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { generateICS } from '../lib/icsExport';
import { Button, EmptyState, Toast } from '../components/ui';

export const MyEventsPage: React.FC = () => {
  const {
    events,
    savedEvents,
    registrations,
    currentUser,
    toggleSaveEvent
  } = useApp();

  const [activeTab, setActiveTab] = useState<'saved' | 'registered'>('saved');
  const [toastMessage, setToastMessage] = useState<{ type: 'success' | 'warning' | 'error'; text: string } | null>(null);

  if (!currentUser) {
    return (
      <div className="min-h-screen text-[#0F172A] py-16 px-4">
        <EmptyState
          icon={Bookmark}
          title="Sign In Required"
          description="Your saved event bookmarks and confirmed passes are private to your campus account. Please sign in to view your schedule."
          actionLabel="Sign In with Campus ID"
          onAction={() => { window.location.href = '/login'; }}
        />
      </div>
    );
  }

  const userSaved = savedEvents
    .filter(s => s.user_id === currentUser.id)
    .map(s => events.find(e => e.id === s.event_id))
    .filter((e): e is NonNullable<typeof e> => Boolean(e));

  const userRegistered = registrations
    .filter(r => r.user_id === currentUser.id)
    .map(r => ({
      reg: r,
      event: events.find(e => e.id === r.event_id)
    }))
    .filter((item): item is { reg: typeof item.reg; event: NonNullable<typeof item.event> } => Boolean(item.event));

  const handleClearAllSaved = () => {
    userSaved.forEach(ev => toggleSaveEvent(ev.id));
    setToastMessage({ type: 'success', text: 'Cleared all saved events.' });
  };

  return (
    <div className="min-h-screen text-[#0F172A] py-8 sm:py-10">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Top Bar (Screen 6 Mockup Style) */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link
              to="/discover"
              aria-label="Back to discover"
              className="p-2 -ml-2 rounded-xl text-[#0F172A] hover:bg-white border border-transparent hover:border-[#E2E8F0] transition"
            >
              <ChevronLeft className="w-5 h-5" />
            </Link>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] tracking-tight">
              Saved Events
            </h1>
          </div>

          {activeTab === 'saved' && userSaved.length > 0 && (
            <button
              type="button"
              onClick={handleClearAllSaved}
              aria-label="Clear all saved events"
              title="Clear all saved"
              className="p-2.5 rounded-xl bg-white border border-[#E2E8F0] text-[#64748B] hover:text-rose-600 hover:border-rose-200 transition cursor-pointer"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Clean Pill Tabs: Saved vs Confirmed Passes */}
        <div className="flex bg-white p-1.5 rounded-2xl border border-[#E2E8F0] text-xs font-semibold shadow-xs w-fit">
          <button
            type="button"
            onClick={() => setActiveTab('saved')}
            className={`px-4 py-2 rounded-xl transition flex items-center gap-2 cursor-pointer ${
              activeTab === 'saved'
                ? 'bg-[#0F172A] text-white shadow-xs font-bold'
                : 'text-[#64748B] hover:text-[#0F172A]'
            }`}
          >
            <Bookmark className="w-3.5 h-3.5" />
            Saved ({userSaved.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('registered')}
            className={`px-4 py-2 rounded-xl transition flex items-center gap-2 cursor-pointer ${
              activeTab === 'registered'
                ? 'bg-[#0F172A] text-white shadow-xs font-bold'
                : 'text-[#64748B] hover:text-[#0F172A]'
            }`}
          >
            <Ticket className="w-3.5 h-3.5" />
            Confirmed Passes ({userRegistered.length})
          </button>
        </div>

        {/* TAB 1: SAVED EVENTS (Screen 6 Mockup Card List) */}
        {activeTab === 'saved' && (
          <div className="space-y-3.5">
            {userSaved.length > 0 ? (
              userSaved.map(event => {
                const start = new Date(event.start_time);
                const dateStr = start.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
                const timeStr = start.toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit', hour12: true });

                return (
                  <div
                    key={event.id}
                    className="bg-white border border-[#E2E8F0] hover:border-[#CBD5E1] rounded-2xl p-3.5 sm:p-4 flex items-center justify-between gap-4 shadow-xs hover:shadow-md transition-all"
                  >
                    <Link to={`/events/${event.id}`} className="flex items-center gap-3.5 min-w-0 flex-1 group">
                      <img
                        src={event.cover_image || 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=300&q=80'}
                        alt={event.title}
                        className="w-16 h-14 sm:w-20 sm:h-16 rounded-xl object-cover shrink-0 bg-[#0F172A]"
                      />
                      <div className="min-w-0 space-y-1">
                        <h3 className="font-bold text-sm sm:text-base text-[#0F172A] group-hover:text-[#2563EB] transition truncate">
                          {event.title}
                        </h3>
                        <p className="text-xs text-[#64748B] font-medium">
                          {dateStr} • {timeStr}
                        </p>
                      </div>
                    </Link>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          generateICS(event);
                          setToastMessage({ type: 'success', text: 'Exported .ics calendar file.' });
                        }}
                        aria-label={`Export ${event.title} to calendar`}
                        title="Add to Calendar (.ics)"
                        className="p-2.5 rounded-xl border border-[#E2E8F0] text-[#64748B] hover:text-[#0F172A] hover:bg-slate-50 transition cursor-pointer hidden sm:flex"
                      >
                        <Download className="w-4 h-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          toggleSaveEvent(event.id);
                          setToastMessage({ type: 'success', text: `Removed ${event.title} from saved events.` });
                        }}
                        aria-label={`Remove ${event.title} from saved`}
                        className="p-2.5 rounded-xl hover:bg-[#EFF6FF] text-[#0F172A] transition cursor-pointer"
                      >
                        <Bookmark className="w-5 h-5 fill-[#0F172A] text-[#0F172A]" />
                      </button>
                    </div>
                  </div>
                );
              })
            ) : (
              <EmptyState
                icon={Bookmark}
                title="No Saved Events Yet"
                description="Bookmark events from Discover to keep track of them here."
                actionLabel="Discover Events"
                onAction={() => { window.location.href = '/discover'; }}
              />
            )}
          </div>
        )}

        {/* TAB 2: CONFIRMED PASSES */}
        {activeTab === 'registered' && (
          <div className="space-y-3.5">
            {userRegistered.length > 0 ? (
              userRegistered.map(({ reg, event }) => {
                const start = new Date(event.start_time);
                const dateStr = start.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
                const timeStr = start.toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit', hour12: true });

                return (
                  <div
                    key={reg.id}
                    className="bg-white border border-[#E2E8F0] rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs"
                  >
                    <Link to={`/events/${event.id}`} className="flex items-center gap-3.5 min-w-0 flex-1 group">
                      <img
                        src={event.cover_image || 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=300&q=80'}
                        alt={event.title}
                        className="w-16 h-14 sm:w-20 sm:h-16 rounded-xl object-cover shrink-0 bg-[#0F172A]"
                      />
                      <div className="min-w-0 space-y-1">
                        <div className="inline-flex items-center gap-1 text-[10px] font-bold text-[#16A36A] bg-[#16A36A]/10 px-2 py-0.5 rounded-full">
                          <CheckCircle2 className="w-3 h-3" /> Confirmed Pass
                        </div>
                        <h3 className="font-bold text-sm sm:text-base text-[#0F172A] group-hover:text-[#2563EB] transition truncate">
                          {event.title}
                        </h3>
                        <p className="text-xs text-[#64748B] font-medium">
                          {dateStr} • {timeStr} · {event.venue?.name}
                        </p>
                      </div>
                    </Link>

                    <div className="flex items-center gap-2 shrink-0">
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => {
                          generateICS(event);
                          setToastMessage({ type: 'success', text: 'Exported .ics calendar file.' });
                        }}
                        className="gap-1.5 rounded-xl text-xs"
                      >
                        <Download className="w-3.5 h-3.5" /> .ics
                      </Button>
                      <Link
                        to={`/events/${event.id}`}
                        className="px-4 py-2 rounded-xl bg-[#0F172A] text-white text-xs font-bold hover:bg-[#1E293B] transition"
                      >
                        View Pass
                      </Link>
                    </div>
                  </div>
                );
              })
            ) : (
              <EmptyState
                icon={Ticket}
                title="No Confirmed Passes"
                description="Register for an event with 1-Click Pass to see your confirmed tickets here."
                actionLabel="Explore Events"
                onAction={() => { window.location.href = '/discover'; }}
              />
            )}
          </div>
        )}
      </div>

      {toastMessage && (
        <Toast
          message={toastMessage.text}
          type={toastMessage.type}
          onClose={() => setToastMessage(null)}
        />
      )}
    </div>
  );
};
export default MyEventsPage;
