import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Compass, 
  Calendar, 
  ArrowRight, 
  Clock, 
  Sparkles, 
  Building, 
  ShieldCheck,
  Zap,
  Search,
  Trophy,
  Users,
  CheckCircle2
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { EventCard } from '../components/EventCard';
import { Button, EmptyState } from '../components/ui';
import type { EventCategory } from '../types';

const CATEGORIES: { label: EventCategory; desc: string; icon: string }[] = [
  { label: 'Technology', desc: 'AI, coding, hackathons & robotics', icon: '💻' },
  { label: 'Workshops', desc: 'Hands-on practical skill sessions', icon: '🛠️' },
  { label: 'Cultural', desc: 'Theatre, poetry, drama & arts', icon: '🎭' },
  { label: 'Music', desc: 'Unplugged concerts & acoustic jams', icon: '🎵' },
  { label: 'Sports', desc: 'Hostel leagues, badminton & tournaments', icon: '🏸' },
  { label: 'Research', desc: 'Symposiums & tech paper presentations', icon: '🔬' },
  { label: 'Photography', desc: 'Visual media & exhibitions', icon: '📷' },
  { label: 'Volunteering', desc: 'Campus community drives', icon: '🤝' },
  { label: 'Academic', desc: 'Lectures and orientations', icon: '📚' }
];

export const LandingPage: React.FC = () => {
  const { events, currentUser, searchQuery, setSearchQuery } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const publishedEvents = events.filter(e => e.status === 'published');
  const featuredEvent = publishedEvents[0];
  const filteredEvents = selectedCategory === 'All'
    ? publishedEvents.slice(0, 6)
    : publishedEvents.filter(e => e.category === selectedCategory);

  return (
    <div className="min-h-screen text-[#0F172A] relative">
      {/* 1. Clean Hero Section */}
      <section className="relative overflow-hidden py-14 sm:py-20 border-b border-[#E2E8F0] bg-gradient-to-b from-white via-[#F4F7FC] to-[#EFF6FF]/40">
        <div className="absolute top-1/4 left-1/4 -translate-x-1/2 w-[560px] h-[320px] bg-[#2563EB]/5 rounded-full blur-3xl pointer-events-none -z-10" />
        <div className="absolute top-1/3 right-10 w-[460px] h-[280px] bg-[#F97316]/8 rounded-full blur-3xl pointer-events-none -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Hero Narrative */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#EFF6FF] border border-[#BFDBFE] text-[#1D4ED8] text-xs font-bold shadow-xs">
                <Sparkles className="w-3.5 h-3.5 text-[#F97316]" />
                <span>LPU Campus Hub · Fall 2026</span>
              </div>

              <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-[#0F172A] leading-[1.08]">
                Discover events around you, <span className="text-[#2563EB]">zero scheduling chaos.</span>
              </h1>

              <p className="text-base sm:text-lg text-[#64748B] leading-relaxed max-w-2xl font-normal">
                Explore hackathons, cultural fests, and hands-on workshops across campus—all in one place with instant registration, calendar sync, and clash-free venue booking.
              </p>

              {/* Instant Search Bar */}
              <div className="pt-2 max-w-xl">
                <form 
                  onSubmit={(e) => { 
                    e.preventDefault(); 
                    window.location.href = `/discover?q=${encodeURIComponent(searchQuery)}`; 
                  }} 
                  className="relative flex items-center"
                >
                  <Search className="absolute left-4 w-5 h-5 text-[#64748B] pointer-events-none" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search for events, clubs, or venues..."
                    className="w-full pl-12 pr-28 py-4 bg-[#EEF2F7] focus:bg-white border border-[#E2E8F0] rounded-2xl text-sm text-[#0F172A] placeholder-[#64748B] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/25 transition shadow-xs"
                  />
                  <button
                    type="submit"
                    className="absolute right-2 px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-[#0F172A] hover:bg-[#1E293B] transition shadow-xs cursor-pointer active-press"
                  >
                    Search
                  </button>
                </form>
              </div>

              {/* Primary CTAs */}
              <div className="pt-2 flex flex-wrap items-center gap-3.5">
                <Link to="/discover">
                  <Button variant="primary" size="lg" className="gap-2 text-sm shadow-md bg-[#0F172A] hover:bg-[#1E293B]">
                    <Compass className="w-4 h-4 text-[#F97316]" />
                    Explore Events
                  </Button>
                </Link>

                <Link to="/home">
                  <Button variant="secondary" size="lg" className="gap-2 text-sm border-[#E2E8F0] hover:border-[#CBD5E1]">
                    <Users className="w-4 h-4 text-[#2563EB]" />
                    For You
                  </Button>
                </Link>

                <Link to="/organizer/create" className="text-xs sm:text-sm font-bold text-[#64748B] hover:text-[#0F172A] px-3 py-2 flex items-center gap-1.5 transition">
                  <Building className="w-4 h-4 text-[#F97316]" />
                  Host an Event
                </Link>
              </div>

              {/* Value Highlights */}
              <div className="pt-6 border-t border-[#E2E8F0] grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-[#64748B] font-semibold">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#16A36A] shrink-0" />
                  <span>Verified Campus Clubs</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#2563EB] shrink-0" />
                  <span>Clash-Free Venues</span>
                </div>
                <div className="flex items-center gap-2">
                  <Zap className="w-4 h-4 text-[#F97316] shrink-0" />
                  <span>1-Click Registration</span>
                </div>
              </div>
            </div>

            {/* Right Column: Featured Event Spotlight Card */}
            <div className="lg:col-span-5">
              <div className="bg-white border border-[#E2E8F0] rounded-3xl p-6 shadow-[0_12px_36px_-10px_rgba(15,23,42,0.1)] relative space-y-5">
                <div className="flex items-center justify-between pb-3.5 border-b border-[#E2E8F0]">
                  <span className="inline-flex items-center gap-2 text-xs font-bold text-[#0F172A]">
                    <span className="w-2 h-2 rounded-full bg-[#16A36A] animate-pulse" />
                    Featured on Campus
                  </span>
                  <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#EFF6FF] text-[#2563EB]">
                    Trending
                  </span>
                </div>

                {featuredEvent && (
                  <div className="space-y-4">
                    <div className="relative h-48 rounded-2xl overflow-hidden bg-[#0F172A]">
                      <img 
                        src={featuredEvent.cover_image} 
                        alt={featuredEvent.title}
                        className="w-full h-full object-cover" 
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/85 via-transparent to-transparent" />
                      <div className="absolute top-3 right-3">
                        <span className="px-3 py-1 rounded-full bg-[#0F172A]/65 backdrop-blur-md text-[11px] font-semibold text-white border border-white/20">
                          {featuredEvent.category}
                        </span>
                      </div>
                      <div className="absolute bottom-3.5 left-4 right-4 text-white">
                        <div className="text-[11px] font-semibold text-slate-200">{featuredEvent.organization?.name}</div>
                        <h3 className="text-lg font-extrabold leading-snug line-clamp-1">{featuredEvent.title}</h3>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-xs text-[#64748B] bg-[#F4F7FC] p-3.5 rounded-xl border border-[#E2E8F0] font-medium">
                      <span>{new Date(featuredEvent.start_time).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })}</span>
                      <span className="truncate max-w-[160px]">{featuredEvent.venue?.name}</span>
                      <span className="text-[#16A36A] font-bold">{featuredEvent.cost}</span>
                    </div>

                    <Link to={`/events/${featuredEvent.id}`} className="block">
                      <Button variant="primary" size="md" className="w-full justify-center rounded-xl bg-[#0F172A] hover:bg-[#1E293B]">
                        View Details →
                      </Button>
                    </Link>
                  </div>
                )}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. Browse by Interest/Category */}
      <section className="bg-white py-16 border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">Curated Tracks</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] tracking-tight mt-0.5">Explore by Category</h2>
            </div>
            
            <div className="flex gap-2 flex-wrap">
              <button
                onClick={() => setSelectedCategory('All')}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  selectedCategory === 'All'
                    ? 'bg-[#0F172A] text-white shadow-xs'
                    : 'bg-[#F4F7FC] text-[#64748B] hover:text-[#0F172A] border border-[#E2E8F0]'
                }`}
              >
                All ({publishedEvents.length})
              </button>
              {CATEGORIES.slice(0, 6).map(c => (
                <button
                  key={c.label}
                  onClick={() => setSelectedCategory(c.label)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
                    selectedCategory === c.label
                      ? 'bg-[#0F172A] text-white shadow-xs'
                      : 'bg-[#F4F7FC] text-[#64748B] hover:text-[#0F172A] border border-[#E2E8F0]'
                  }`}
                >
                  <span>{c.icon}</span>
                  <span>{c.label}</span>
                </button>
              ))}
            </div>
          </div>

          {filteredEvents.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredEvents.map(event => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          ) : (
            <EmptyState
              title={`No ${selectedCategory} Events`}
              description={`There are currently no upcoming events in ${selectedCategory}. Try another category or check back soon.`}
              actionLabel="Show All Categories"
              onAction={() => setSelectedCategory('All')}
            />
          )}

          <div className="text-center mt-12">
            <Link to="/discover">
              <Button variant="secondary" size="md" className="gap-2 rounded-xl border-[#E2E8F0]">
                Browse All Events ({publishedEvents.length})
                <ArrowRight className="w-4 h-4 text-[#0F172A]" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* 3. How It Works */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">Seamless Experience</span>
          <h2 className="text-3xl font-extrabold text-[#0F172A] tracking-tight">Built for Students & Organizers</h2>
          <p className="text-sm text-[#64748B]">
            One connected platform for discovering campus life, booking venues, and managing attendance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white border border-[#E2E8F0] rounded-2xl p-7 space-y-3 shadow-xs">
            <div className="w-11 h-11 rounded-xl bg-[#EFF6FF] border border-[#BFDBFE] flex items-center justify-center font-extrabold text-base text-[#2563EB]">
              01
            </div>
            <h3 className="text-lg font-bold text-[#0F172A]">Discover & Personalize</h3>
            <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
              Explore events filtered by interests, dates, and campus blocks. Save events and export directly to your calendar.
            </p>
          </div>

          <div className="bg-white border border-[#E2E8F0] rounded-2xl p-7 space-y-3 shadow-xs">
            <div className="w-11 h-11 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] flex items-center justify-center font-extrabold text-base text-[#16A36A]">
              02
            </div>
            <h3 className="text-lg font-bold text-[#0F172A]">Book Without Clashes</h3>
            <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
              Organizers see live venue availability and automatic conflict alerts before submitting an event proposal.
            </p>
          </div>

          <div className="bg-white border border-[#E2E8F0] rounded-2xl p-7 space-y-3 shadow-xs">
            <div className="w-11 h-11 rounded-xl bg-[#FFF7ED] border border-[#FED7AA] flex items-center justify-center font-extrabold text-base text-[#EA580C]">
              03
            </div>
            <h3 className="text-lg font-bold text-[#0F172A]">Fast Campus Approvals</h3>
            <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
              Student affairs administrators review proposals with verified venue checks and publish approved events instantly.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Organizer Call-to-Action Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="bg-[#0F172A] text-white rounded-3xl p-8 sm:p-14 shadow-xl relative overflow-hidden">
          <div className="max-w-2xl relative z-10 space-y-4">
            <span className="text-[11px] font-bold uppercase tracking-wider bg-[#F97316]/20 text-[#FB923C] border border-[#F97316]/30 px-3 py-1 rounded-full">
              For Campus Clubs & Societies
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold leading-tight text-white tracking-tight">
              Launch your next campus event with zero venue conflicts.
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Check auditorium availability in real time, track student registrations, and get faster clearances from student affairs.
            </p>

            <div className="pt-4 flex flex-wrap gap-3.5">
              <Link to="/organizer">
                <Button variant="primary" size="md" className="gap-2 rounded-xl bg-[#F97316] hover:bg-[#EA580C] border-[#F97316] text-white font-bold">
                  Open Organizer Studio →
                </Button>
              </Link>
              <Link to="/organizer/create">
                <Button variant="secondary" size="md" className="rounded-xl bg-white/10 hover:bg-white/20 text-white border-white/20">
                  Propose an Event
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
export default LandingPage;
