import React, { useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ArrowRight, Bookmark, Calendar as CalendarIcon } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { EventCard } from '../components/EventCard';
import { EmptyState } from '../components/ui';

const QUICK_CATEGORIES = ['All', 'Technology', 'Cultural', 'Sports', 'Workshops', 'Music', 'Academic'];

export const StudentHomePage: React.FC = () => {
  const { currentUser, events, savedEvents, searchQuery, setSearchQuery } = useApp();
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [localSearch, setLocalSearch] = useState(searchQuery || '');

  const publishedEvents = events.filter(e => e.status === 'published');

  const userSavedEventIds = savedEvents
    .filter(s => s.user_id === currentUser?.id)
    .map(s => s.event_id);

  const userInterests = currentUser?.interests || ['Technology', 'Workshops'];

  const filteredEvents = useMemo(() => {
    return publishedEvents
      .filter(e => {
        if (selectedCategory !== 'All' && e.category !== selectedCategory) return false;
        if (localSearch.trim() !== '') {
          const q = localSearch.toLowerCase();
          return (
            e.title.toLowerCase().includes(q) ||
            e.category.toLowerCase().includes(q) ||
            (e.venue?.name || '').toLowerCase().includes(q) ||
            (e.organization?.name || '').toLowerCase().includes(q)
          );
        }
        return true;
      })
      .sort((a, b) => {
        const aMatch = userInterests.includes(a.category) ? 1 : 0;
        const bMatch = userInterests.includes(b.category) ? 1 : 0;
        if (aMatch !== bMatch) return bMatch - aMatch;
        return new Date(a.start_time).getTime() - new Date(b.start_time).getTime();
      });
  }, [publishedEvents, selectedCategory, localSearch, userInterests]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchQuery(localSearch);
    if (localSearch.trim()) {
      navigate('/discover');
    }
  };

  return (
    <div className="min-h-screen py-8 sm:py-10 text-[#0F172A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-7">
        {/* Hero Greeting + Quick Actions */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A] leading-tight">
              Discover events<br className="sm:hidden" /> around you 👋
            </h1>
            <p className="text-sm text-[#64748B]">
              Personalized campus happenings for <span className="font-semibold text-[#0F172A]">{currentUser?.full_name || 'Student'}</span> · {userSavedEventIds.length} saved
            </p>
          </div>

          <div className="hidden sm:flex items-center gap-2.5">
            <Link
              to="/my-events"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-[#E2E8F0] hover:border-[#CBD5E1] text-xs font-bold text-[#0F172A] shadow-xs transition"
            >
              <Bookmark className="w-4 h-4 text-[#0F172A]" />
              Saved ({userSavedEventIds.length})
            </Link>
            <Link
              to="/calendar"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0F172A] hover:bg-[#1E293B] text-xs font-bold text-white shadow-xs transition"
            >
              <CalendarIcon className="w-4 h-4" />
              Calendar
            </Link>
          </div>
        </div>

        {/* Search Input (Mockup Style) */}
        <form onSubmit={handleSearchSubmit} className="relative max-w-2xl">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#64748B] pointer-events-none" />
          <input
            type="text"
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            placeholder="Search for events..."
            className="w-full pl-12 pr-4 py-3.5 bg-[#EEF2F7] hover:bg-[#E7ECF4] focus:bg-white border border-transparent focus:border-[#CBD5E1] rounded-2xl text-sm text-[#0F172A] placeholder-[#64748B] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 transition shadow-xs"
          />
        </form>

        {/* Horizontal Category Filter Pills */}
        <div className="flex items-center gap-2.5 overflow-x-auto pb-1 no-scrollbar">
          {QUICK_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            const label = cat === 'Technology' ? 'Tech' : cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-all cursor-pointer active:scale-95 ${
                  active
                    ? 'bg-[#0F172A] text-white shadow-sm'
                    : 'bg-white text-[#0F172A] border border-[#E2E8F0] hover:border-[#CBD5E1] hover:bg-slate-50'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* Section Header: Recommended for you + See all -> */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg sm:text-xl font-extrabold text-[#0F172A] tracking-tight">
              Recommended for you
            </h2>
            <Link
              to="/discover"
              className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-[#0F172A] hover:text-[#2563EB] transition"
            >
              <span>See all</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {filteredEvents.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredEvents.map(event => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          ) : (
            <EmptyState
              title="No matching events"
              description="Try switching category pills or clearing your search query."
              actionLabel="Reset Filters"
              onAction={() => {
                setSelectedCategory('All');
                setLocalSearch('');
              }}
            />
          )}
        </div>
      </div>
    </div>
  );
};
export default StudentHomePage;
