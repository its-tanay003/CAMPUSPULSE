import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  PlusCircle,
  AlertTriangle,
  Calendar,
  Users,
  Home,
  BarChart3,
  Settings,
  LogOut,
  MoreVertical,
  ArrowRight,
  Eye,
  Edit3,
  Clock
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { detectEventConflicts } from '../lib/clashDetector';
import { StatusTimeline } from '../components/StatusTimeline';
import { BrandLogo } from '../components/BrandLogo';
import type { EventStatus, CampusEvent } from '../types';

export const OrganizerDashboardPage: React.FC = () => {
  const {
    events,
    venues,
    registrations,
    currentUser,
    cancelEvent,
    getUserOrganizations,
    canManageEvent,
    approvals
  } = useApp();

  const [statusFilter, setStatusFilter] = useState<'all' | EventStatus>('all');
  const [selectedTimelineEvent, setSelectedTimelineEvent] = useState<CampusEvent | null>(null);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);

  const userOrgs = getUserOrganizations(currentUser?.id);
  const userOrgIds = userOrgs.map(o => o.id);

  const myEvents = events.filter(e => {
    if (currentUser?.role === 'admin') return true;
    return userOrgIds.includes(e.organization_id) || e.created_by === currentUser?.id;
  });

  const upcomingCount = myEvents.filter(e => ['published', 'pending_review'].includes(e.status)).length;
  const myEventIds = new Set(myEvents.map(e => e.id));
  const totalRegistrations = registrations.filter(r => myEventIds.has(r.event_id)).length;

  const conflictMap = new Map<string, number>();
  myEvents
    .filter(e => ['draft', 'pending_review', 'published', 'changes_requested'].includes(e.status))
    .forEach(event => {
      const activeClashes = detectEventConflicts(
        {
          start_time: event.start_time,
          end_time: event.end_time,
          venue_id: event.venue_id,
          category: event.category
        },
        events,
        venues,
        event.id
      );
      if (activeClashes.conflicts.length > 0) {
        conflictMap.set(event.id, activeClashes.conflicts.length);
      }
    });

  const unresolvedConflictCount = conflictMap.size;

  const filteredEvents = myEvents.filter(e => {
    if (statusFilter !== 'all' && e.status !== statusFilter) return false;
    return true;
  });

  const initials = currentUser?.full_name
    ? currentUser.full_name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()
    : 'JD';

  return (
    <div className="min-h-screen bg-[#F4F7FC] py-6 sm:py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Split Container matching Screen 5 Mockup */}
        <div className="bg-white rounded-3xl border border-[#E2E8F0] shadow-[0_10px_40px_-10px_rgba(15,23,42,0.08)] overflow-hidden flex flex-col lg:flex-row min-h-[640px]">
          
          {/* Left Dark Navy Sidebar (#0F172A) */}
          <aside className="lg:w-64 bg-[#0F172A] text-white p-6 flex flex-col justify-between shrink-0">
            <div className="space-y-8">
              <div className="pt-1">
                <BrandLogo size="md" dark />
              </div>

              <nav aria-label="Organizer sidebar" className="space-y-1.5">
                <Link
                  to="/organizer"
                  className="flex items-center gap-3 px-4 py-3 rounded-xl bg-[#1E293B] text-white font-semibold text-sm shadow-xs"
                >
                  <Home className="w-4 h-4 text-white" />
                  <span>Dashboard</span>
                </Link>
                <Link
                  to="/organizer/events"
                  className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-300 hover:text-white hover:bg-[#1E293B]/60 font-medium text-sm transition"
                >
                  <Calendar className="w-4 h-4" />
                  <span>My Events</span>
                </Link>
                <Link
                  to="/organizer/clashes"
                  className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-300 hover:text-white hover:bg-[#1E293B]/60 font-medium text-sm transition"
                >
                  <BarChart3 className="w-4 h-4" />
                  <span>Clash Radar</span>
                </Link>
                <Link
                  to="/organizer/create"
                  className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-300 hover:text-white hover:bg-[#1E293B]/60 font-medium text-sm transition"
                >
                  <PlusCircle className="w-4 h-4" />
                  <span>Propose Event</span>
                </Link>
                <Link
                  to="/profile"
                  className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-300 hover:text-white hover:bg-[#1E293B]/60 font-medium text-sm transition"
                >
                  <Settings className="w-4 h-4" />
                  <span>Settings</span>
                </Link>
              </nav>
            </div>

            <div className="pt-6 mt-6 border-t border-white/10">
              <Link
                to="/home"
                className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-slate-300 hover:text-white hover:bg-[#1E293B]/60 font-medium text-sm transition"
              >
                <LogOut className="w-4 h-4" />
                <span>Exit Studio</span>
              </Link>
            </div>
          </aside>

          {/* Right Main Content Area */}
          <div className="flex-1 p-6 sm:p-8 space-y-8 bg-white">
            {/* Top Header */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] tracking-tight">
                Organizer Dashboard
              </h1>

              <div className="flex items-center gap-3">
                <Link
                  to="/organizer/create"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0F172A] hover:bg-[#1E293B] text-white text-xs sm:text-sm font-bold shadow-xs transition"
                >
                  <PlusCircle className="w-4 h-4 text-[#F97316]" />
                  <span>Propose Event</span>
                </Link>

                <Link
                  to="/profile"
                  title={currentUser?.full_name || 'Organizer Profile'}
                  className="w-10 h-10 rounded-full bg-[#DBEAFE] text-[#1D4ED8] font-bold text-sm flex items-center justify-center shrink-0"
                >
                  {initials}
                </Link>
              </div>
            </div>

            {/* 3 KPI Summary Cards (Screen 5 Mockup) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {/* Card 1: Upcoming Events */}
              <div className="bg-[#F4F7FF] border border-[#E0E7FF] rounded-2xl p-5 space-y-2.5">
                <Calendar className="w-5 h-5 text-[#2563EB]" />
                <div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
                    {upcomingCount}
                  </div>
                  <div className="text-xs font-semibold text-[#64748B]">
                    Upcoming Events
                  </div>
                </div>
              </div>

              {/* Card 2: Total Registrations */}
              <div className="bg-[#F4F7FF] border border-[#E0E7FF] rounded-2xl p-5 space-y-2.5">
                <Users className="w-5 h-5 text-[#2563EB]" />
                <div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
                    {totalRegistrations > 0 ? `${totalRegistrations}+` : '0'}
                  </div>
                  <div className="text-xs font-semibold text-[#64748B]">
                    Total Registrations
                  </div>
                </div>
              </div>

              {/* Card 3: Potential Clash */}
              <Link
                to="/organizer/clashes"
                className="bg-[#FEF2F2] hover:bg-[#FEE2E2]/70 border border-[#FECACA] rounded-2xl p-5 space-y-2.5 transition block"
              >
                <AlertTriangle className="w-5 h-5 text-[#EA580C]" />
                <div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-[#EA580C]">
                    {unresolvedConflictCount}
                  </div>
                  <div className="text-xs font-semibold text-[#9A3412]">
                    Potential Clash
                  </div>
                </div>
              </Link>
            </div>

            {/* Status Filter Pills */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              {(
                [
                  { id: 'all', label: 'All' },
                  { id: 'published', label: 'Published' },
                  { id: 'pending_review', label: 'Pending Review' },
                  { id: 'draft', label: 'Drafts' },
                  { id: 'changes_requested', label: 'Needs Revision' },
                ] as const
              ).map(tab => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setStatusFilter(tab.id)}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
                    statusFilter === tab.id
                      ? 'bg-[#0F172A] text-white'
                      : 'bg-[#F4F7FC] text-[#64748B] hover:text-[#0F172A]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Your Events Section (Screen 5 Mockup) */}
            <div className="space-y-3.5">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-extrabold text-[#0F172A]">Your Events</h2>
                <Link
                  to="/organizer/events"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] hover:underline"
                >
                  <span>See all</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="space-y-3">
                {filteredEvents.map(event => {
                  const start = new Date(event.start_time);
                  const dateStr = start.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
                  const timeStr = start.toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit', hour12: true });
                  const hasClash = conflictMap.has(event.id);
                  const canManage = canManageEvent(event, currentUser?.id);

                  return (
                    <div
                      key={event.id}
                      className="bg-white border border-[#E2E8F0] hover:border-[#CBD5E1] rounded-2xl p-3.5 sm:p-4 flex items-center justify-between gap-4 shadow-xs transition relative"
                    >
                      <Link to={`/events/${event.id}`} className="flex items-center gap-3.5 min-w-0 flex-1 group">
                        <img
                          src={event.cover_image || 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=300&q=80'}
                          alt={event.title}
                          className="w-16 h-12 sm:w-20 sm:h-14 rounded-xl object-cover shrink-0 bg-[#0F172A]"
                        />
                        <div className="min-w-0 space-y-0.5">
                          <h3 className="font-bold text-sm sm:text-base text-[#0F172A] group-hover:text-[#2563EB] transition truncate">
                            {event.title}
                          </h3>
                          <p className="text-xs text-[#64748B] font-medium">
                            {dateStr} • {timeStr}
                          </p>
                        </div>
                      </Link>

                      <div className="flex items-center gap-2.5 shrink-0">
                        {hasClash && (
                          <Link
                            to="/organizer/clashes"
                            className="px-3 py-1 rounded-full bg-[#FFEDD5] text-[#C2410C] text-xs font-bold whitespace-nowrap"
                          >
                            Clash Alert
                          </Link>
                        )}

                        {!hasClash && event.status === 'pending_review' && (
                          <span className="px-3 py-1 rounded-full bg-[#EFF6FF] text-[#1D4ED8] text-xs font-semibold hidden sm:inline-block">
                            In Review
                          </span>
                        )}

                        <div className="relative">
                          <button
                            type="button"
                            onClick={() => setOpenMenuId(openMenuId === event.id ? null : event.id)}
                            aria-label={`Actions for ${event.title}`}
                            className="p-2 rounded-xl text-[#64748B] hover:text-[#0F172A] hover:bg-[#F4F7FC] transition cursor-pointer"
                          >
                            <MoreVertical className="w-4 h-4" />
                          </button>

                          {openMenuId === event.id && (
                            <div className="absolute right-0 mt-1 w-44 bg-white border border-[#E2E8F0] rounded-xl shadow-lg py-1.5 z-20 text-xs">
                              <Link
                                to={`/events/${event.id}`}
                                className="flex items-center gap-2 px-3.5 py-2 text-[#0F172A] hover:bg-[#F4F7FC]"
                              >
                                <Eye className="w-3.5 h-3.5" /> View Event
                              </Link>
                              {canManage && (
                                <Link
                                  to={`/organizer/edit/${event.id}`}
                                  className="flex items-center gap-2 px-3.5 py-2 text-[#0F172A] hover:bg-[#F4F7FC]"
                                >
                                  <Edit3 className="w-3.5 h-3.5" /> Edit Event
                                </Link>
                              )}
                              <button
                                type="button"
                                onClick={() => {
                                  setSelectedTimelineEvent(event);
                                  setOpenMenuId(null);
                                }}
                                className="w-full flex items-center gap-2 px-3.5 py-2 text-[#0F172A] hover:bg-[#F4F7FC] cursor-pointer text-left"
                              >
                                <Clock className="w-3.5 h-3.5" /> Status Timeline
                              </button>
                              {canManage && event.status !== 'cancelled' && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    cancelEvent(event.id);
                                    setOpenMenuId(null);
                                  }}
                                  className="w-full flex items-center gap-2 px-3.5 py-2 text-rose-600 hover:bg-rose-50 cursor-pointer text-left"
                                >
                                  Cancel Event
                                </button>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}

                {filteredEvents.length === 0 && (
                  <div className="text-center py-12 bg-[#F4F7FC] rounded-2xl border border-[#E2E8F0] text-sm text-[#64748B]">
                    No events in this status yet.{' '}
                    <Link to="/organizer/create" className="text-[#2563EB] font-bold hover:underline">
                      Propose an event
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Optional Status Timeline Modal */}
        {selectedTimelineEvent && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F172A]/50 backdrop-blur-sm">
            <div className="bg-white rounded-3xl max-w-lg w-full p-6 border border-[#E2E8F0] shadow-2xl space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-base text-[#0F172A]">
                  Status Timeline: {selectedTimelineEvent.title}
                </h3>
                <button
                  type="button"
                  onClick={() => setSelectedTimelineEvent(null)}
                  className="text-xs font-bold text-[#64748B] hover:text-[#0F172A] cursor-pointer"
                >
                  Close
                </button>
              </div>
              <StatusTimeline
                status={selectedTimelineEvent.status}
                createdAt={selectedTimelineEvent.created_at}
                updatedAt={selectedTimelineEvent.updated_at}
                approvalsHistory={approvals.filter(a => a.event_id === selectedTimelineEvent.id)}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
export default OrganizerDashboardPage;
