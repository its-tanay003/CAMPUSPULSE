import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Compass, Calendar, Bookmark, User } from 'lucide-react';

export const MobileBottomNav: React.FC = () => {
  const location = useLocation();
  const path = location.pathname;

  // Hide on organizer/admin dedicated studio or auth pages if desired, or show on main student routes
  const isDiscover = path === '/' || path === '/home' || path === '/discover' || path.startsWith('/events');
  const isCalendar = path === '/calendar';
  const isSaved = path === '/my-events' || path === '/saved';
  const isProfile = path === '/profile';

  const items = [
    { to: '/discover', label: 'Discover', icon: Compass, active: isDiscover },
    { to: '/calendar', label: 'Calendar', icon: Calendar, active: isCalendar },
    { to: '/my-events', label: 'Saved', icon: Bookmark, active: isSaved },
    { to: '/profile', label: 'Profile', icon: User, active: isProfile },
  ];

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-lg border-t border-[#E2E8F0] px-4 py-2 flex items-center justify-around shadow-[0_-4px_20px_-4px_rgba(15,23,42,0.06)]"
    >
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <Link
            key={item.to}
            to={item.to}
            className={`flex flex-col items-center justify-center gap-1 py-1 px-3 rounded-xl transition-colors min-w-[64px] ${
              item.active
                ? 'text-[#2563EB] font-bold'
                : 'text-[#64748B] hover:text-[#0F172A] font-medium'
            }`}
          >
            <Icon className={`w-5 h-5 ${item.active ? 'stroke-[2.5]' : 'stroke-[1.75]'}`} />
            <span className="text-[11px] leading-none">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
};
