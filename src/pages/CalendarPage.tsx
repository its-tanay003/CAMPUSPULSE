import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Calendar as CalendarIcon,
  SlidersHorizontal,
  ChevronLeft,
  ChevronRight,
  Download,
  AlertTriangle
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { detectPersonalScheduleConflicts } from '../lib/clashDetector';
import { exportScheduleToCalendar } from '../lib/calendarExport';
import { Button, Toast, EmptyState } from '../components/ui';

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const CATEGORY_DOT_COLORS: Record<string, string> = {
  Technology: 'bg-blue-600',
  Cultural: 'bg-purple-500',
  Sports: 'bg-emerald-500',
  Workshops: 'bg-amber-500',
  Music: 'bg-rose-500',
  Academic: 'bg-cyan-600',
  Research: 'bg-indigo-600',
};

export const CalendarPage: React.FC = () => {
  const { events, savedEvents, registrations, currentUser } = useApp();

  const [filterMode, setFilterMode] = useState<'my_agenda' | 'campus_master'>('campus_master');
  const [showFilters, setShowFilters] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Events saved or registered by this user
  const userEventIds = new Set([
    ...savedEvents.filter(s => s.user_id === currentUser?.id).map(s => s.event_id),
    ...registrations.filter(r => r.user_id === currentUser?.id).map(r => r.event_id)
  ]);

  const userScheduleEvents = events.filter(e => userEventIds.has(e.id));
  const personalOverlaps = detectPersonalScheduleConflicts(userScheduleEvents);

  const baseEvents = filterMode === 'my_agenda'
    ? userScheduleEvents
    : events.filter(e => e.status === 'published');

  const sortedEvents = useMemo(
    () => [...baseEvents].sort((a, b) => new Date(a.start_time).getTime() - new Date(b.start_time).getTime()),
    [baseEvents]
  );

  // Default calendar month to the first upcoming event's month (or current month)
  const initialDate = sortedEvents[0] ? new Date(sortedEvents[0].start_time) : new Date();
  const [viewYear, setViewYear] = useState(initialDate.getFullYear());
  const [viewMonth, setViewMonth] = useState(initialDate.getMonth());
  const [selectedDay, setSelectedDay] = useState<number | null>(null);

  const monthLabel = new Date(viewYear, viewMonth, 1).toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  });

  // Build calendar grid cells (Monday-first)
  const calendarDays = useMemo(() => {
    const firstDayOfMonth = new Date(viewYear, viewMonth, 1);
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    // getDay(): 0=Sun..6=Sat -> convert to Mon=0..Sun=6
    const startOffset = (firstDayOfMonth.getDay() + 6) % 7;
    const cells: (number | null)[] = [];
    for (let i = 0; i < startOffset; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) cells.push(d);
    return cells;
  }, [viewYear, viewMonth]);

  // Map day-of-month -> events in viewed month
  const eventsByDay = useMemo(() => {
    const map = new Map<number, typeof sortedEvents>();
    sortedEvents.forEach(ev => {
      const dt = new Date(ev.start_time);
      if (dt.getFullYear() === viewYear && dt.getMonth() === viewMonth) {
        const day = dt.getDate();
        const existing = map.get(day) || [];
        existing.push(ev);
        map.set(day, existing);
      }
    });
    return map;
  }, [sortedEvents, viewYear, viewMonth]);

  const displayedEvents = selectedDay
    ? (eventsByDay.get(selectedDay) || [])
    : sortedEvents;

  const handlePrevMonth = () => {
    setSelectedDay(null);
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear(y => y - 1);
    } else {
      setViewMonth(m => m - 1);
    }
  };

  const handleNextMonth = () => {
    setSelectedDay(null);
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear(y => y + 1);
    } else {
      setViewMonth(m => m + 1);
    }
  };

  return (
    <div className="min-h-screen text-[#0F172A] py-8 sm:py-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Header Bar (Screen 4 Mockup Style) */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white border border-[#E2E8F0] flex items-center justify-center shadow-xs">
              <CalendarIcon className="w-5 h-5 text-[#0F172A]" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] tracking-tight">
              Calendar
            </h1>
          </div>

          <div className="flex items-center gap-2">
            {userScheduleEvents.length > 0 && (
              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  exportScheduleToCalendar(userScheduleEvents, 'CampusPulse_My_Agenda');
                  setToastMessage('Exported agenda (.ics) for external calendar import.');
                }}
                className="gap-1.5 rounded-xl border-[#E2E8F0] text-xs"
              >
                <Download className="w-3.5 h-3.5 text-[#0F172A]" />
                <span className="hidden sm:inline">Export .ics</span>
              </Button>
            )}
            <button
              type="button"
              onClick={() => setShowFilters(!showFilters)}
              aria-label="Toggle calendar filters"
              className={`w-10 h-10 rounded-xl border flex items-center justify-center transition cursor-pointer ${
                showFilters
                  ? 'bg-[#0F172A] border-[#0F172A] text-white'
                  : 'bg-white border-[#E2E8F0] text-[#0F172A] hover:bg-slate-50'
              }`}
            >
              <SlidersHorizontal className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scope Switcher */}
        {showFilters && (
          <div className="bg-white border border-[#E2E8F0] rounded-2xl p-3 flex flex-wrap items-center justify-between gap-3 shadow-xs animate-page-enter">
            <div className="flex bg-[#F4F7FC] p-1 rounded-xl border border-[#E2E8F0] text-xs font-semibold">
              <button
                type="button"
                onClick={() => { setFilterMode('campus_master'); setSelectedDay(null); }}
                className={`px-4 py-2 rounded-lg transition cursor-pointer ${
                  filterMode === 'campus_master'
                    ? 'bg-[#0F172A] text-white shadow-xs'
                    : 'text-[#64748B] hover:text-[#0F172A]'
                }`}
              >
                All Campus Events ({events.filter(e => e.status === 'published').length})
              </button>
              <button
                type="button"
                onClick={() => { setFilterMode('my_agenda'); setSelectedDay(null); }}
                className={`px-4 py-2 rounded-lg transition cursor-pointer ${
                  filterMode === 'my_agenda'
                    ? 'bg-[#0F172A] text-white shadow-xs'
                    : 'text-[#64748B] hover:text-[#0F172A]'
                }`}
              >
                My Agenda ({userScheduleEvents.length})
              </button>
            </div>

            {selectedDay && (
              <button
                type="button"
                onClick={() => setSelectedDay(null)}
                className="text-xs font-semibold text-[#2563EB] hover:underline cursor-pointer"
              >
                Show full month
              </button>
            )}
          </div>
        )}

        {/* Personal Overlap Warning */}
        {personalOverlaps.length > 0 && (
          <div className="bg-[#FEF2F2] border border-[#FECACA] rounded-2xl p-4 flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-[#EA580C] shrink-0 mt-0.5" />
            <div className="text-xs text-[#7F1D1D]">
              <span className="font-bold">Personal Schedule Clash Detected:</span> You have {personalOverlaps.length} overlapping event(s) in your saved/registered agenda.
            </div>
          </div>
        )}

        {/* Month Grid Card (Screen 4 Mockup) */}
        <div className="bg-white border border-[#E2E8F0] rounded-3xl p-5 sm:p-7 shadow-[0_4px_20px_-4px_rgba(15,23,42,0.05)] space-y-5">
          {/* Month Navigation */}
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={handlePrevMonth}
              aria-label="Previous month"
              className="p-2 rounded-xl hover:bg-[#F4F7FC] text-[#0F172A] transition cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <h2 className="text-base sm:text-lg font-extrabold text-[#0F172A]">
              {monthLabel}
            </h2>
            <button
              type="button"
              onClick={handleNextMonth}
              aria-label="Next month"
              className="p-2 rounded-xl hover:bg-[#F4F7FC] text-[#0F172A] transition cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Weekday Labels */}
          <div className="grid grid-cols-7 text-center text-xs font-semibold text-[#64748B]">
            {WEEKDAYS.map(day => (
              <div key={day} className="py-1.5">{day}</div>
            ))}
          </div>

          {/* Day Cells */}
          <div className="grid grid-cols-7 gap-y-2 text-center">
            {calendarDays.map((day, idx) => {
              if (day === null) {
                return <div key={`empty-${idx}`} className="h-10" />;
              }
              const hasEvents = eventsByDay.has(day);
              const isSelected = selectedDay === day;

              return (
                <div key={day} className="flex items-center justify-center">
                  <button
                    type="button"
                    onClick={() => setSelectedDay(isSelected ? null : day)}
                    className={`w-10 h-10 rounded-full text-sm font-semibold flex items-center justify-center transition-all cursor-pointer relative ${
                      isSelected
                        ? 'bg-[#0F172A] text-white shadow-sm'
                        : hasEvents
                        ? 'bg-[#DBEAFE] text-[#1D4ED8] hover:bg-[#BFDBFE] font-bold rounded-xl'
                        : 'text-[#0F172A] hover:bg-[#F4F7FC]'
                    }`}
                  >
                    {day}
                    {hasEvents && !isSelected && (
                      <span className="absolute bottom-1 w-1 h-1 rounded-full bg-[#2563EB]" />
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Upcoming Events List (Screen 4 Mockup) */}
        <div className="space-y-3.5">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-extrabold text-[#0F172A]">
              {selectedDay ? `Events on ${selectedDay} ${monthLabel.split(' ')[0]}` : 'Upcoming Events'}
            </h2>
            {selectedDay && (
              <button
                type="button"
                onClick={() => setSelectedDay(null)}
                className="text-xs font-semibold text-[#2563EB] hover:underline cursor-pointer"
              >
                View all
              </button>
            )}
          </div>

          {displayedEvents.length > 0 ? (
            <div className="space-y-3">
              {displayedEvents.map(event => {
                const start = new Date(event.start_time);
                const dateStr = start.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
                const timeStr = start.toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit', hour12: true });
                const dotColor = CATEGORY_DOT_COLORS[event.category] || 'bg-blue-600';

                return (
                  <Link
                    key={event.id}
                    to={`/events/${event.id}`}
                    className="bg-white border border-[#E2E8F0] hover:border-[#CBD5E1] rounded-2xl p-4 sm:p-5 flex items-center justify-between gap-4 shadow-xs hover:shadow-md transition-all group"
                  >
                    <div className="flex items-start gap-3.5 min-w-0">
                      <span className={`w-2.5 h-2.5 rounded-full ${dotColor} mt-1.5 shrink-0`} />
                      <div className="min-w-0 space-y-0.5">
                        <h3 className="font-bold text-sm sm:text-base text-[#0F172A] group-hover:text-[#2563EB] transition truncate">
                          {event.title}
                        </h3>
                        <p className="text-xs text-[#64748B] font-medium">
                          {dateStr} • {timeStr}
                        </p>
                        <p className="text-xs text-[#94A3B8] truncate">
                          {event.venue?.name || 'On-campus venue'}
                        </p>
                      </div>
                    </div>

                    <ChevronRight className="w-5 h-5 text-[#94A3B8] group-hover:text-[#0F172A] shrink-0 transition" />
                  </Link>
                );
              })}
            </div>
          ) : (
            <EmptyState
              title="No events scheduled"
              description={selectedDay ? 'No events on this selected date.' : 'Switch to All Campus Events or explore Discover to add events.'}
              actionLabel="Discover Events"
              onAction={() => { window.location.href = '/discover'; }}
            />
          )}
        </div>
      </div>

      {toastMessage && (
        <Toast
          message={toastMessage}
          type="success"
          onClose={() => setToastMessage(null)}
        />
      )}
    </div>
  );
};
export default CalendarPage;
