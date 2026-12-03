import React, { useState } from 'react';
import {
  Check,
  ArrowRight,
  ChevronLeft,
  Laptop,
  Gamepad2,
  Drama,
  Trophy,
  TrendingUp,
  GraduationCap,
  Music,
  BookOpen,
  Users
} from 'lucide-react';
import { useApp } from '../context/AppContext';

interface OnboardingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const INTEREST_OPTIONS: {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  iconColor: string;
  iconBg: string;
}[] = [
  { id: 'Technology', label: 'Technology', icon: Laptop, iconColor: 'text-blue-600', iconBg: 'bg-blue-50' },
  { id: 'Gaming', label: 'Gaming', icon: Gamepad2, iconColor: 'text-purple-600', iconBg: 'bg-purple-50' },
  { id: 'Cultural', label: 'Cultural', icon: Drama, iconColor: 'text-indigo-600', iconBg: 'bg-indigo-50' },
  { id: 'Sports', label: 'Sports', icon: Trophy, iconColor: 'text-emerald-600', iconBg: 'bg-emerald-50' },
  { id: 'Entrepreneurship', label: 'Entrepreneurship', icon: TrendingUp, iconColor: 'text-amber-600', iconBg: 'bg-amber-50' },
  { id: 'Workshops', label: 'Workshops', icon: GraduationCap, iconColor: 'text-slate-700', iconBg: 'bg-slate-100' },
  { id: 'Music', label: 'Music', icon: Music, iconColor: 'text-rose-600', iconBg: 'bg-rose-50' },
  { id: 'Academic', label: 'Academic', icon: BookOpen, iconColor: 'text-cyan-600', iconBg: 'bg-cyan-50' },
];

export const OnboardingModal: React.FC<OnboardingModalProps> = ({ isOpen, onClose }) => {
  const { currentUser, updateUserInterests, switchRole } = useApp();
  const [step, setStep] = useState<1 | 2>(1);
  const [selectedInterests, setSelectedInterests] = useState<string[]>(
    currentUser?.interests && currentUser.interests.length > 0
      ? currentUser.interests
      : ['Technology']
  );

  if (!isOpen) return null;

  const toggleInterest = (interest: string) => {
    if (selectedInterests.includes(interest)) {
      setSelectedInterests(selectedInterests.filter(i => i !== interest));
    } else {
      setSelectedInterests([...selectedInterests, interest]);
    }
  };

  const handleFinish = () => {
    updateUserInterests(selectedInterests);
    localStorage.setItem('cp_onboarding_completed', 'true');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F172A]/50 backdrop-blur-sm animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="onboarding-title"
    >
      <div className="bg-[#F8FAFC] rounded-3xl max-w-md w-full p-6 sm:p-7 border border-[#E2E8F0] relative overflow-hidden shadow-2xl">
        {/* Subtle decorative soft blue wave */}
        <div className="absolute -top-16 -right-16 w-48 h-48 bg-[#DBEAFE]/60 rounded-full blur-2xl pointer-events-none" />

        {/* Top Bar: Back / Skip */}
        <div className="flex items-center justify-between mb-4 relative z-10">
          {step === 2 ? (
            <button
              type="button"
              onClick={() => setStep(1)}
              aria-label="Back to interests"
              className="p-1.5 -ml-1.5 rounded-full text-[#0F172A] hover:bg-slate-200/70 transition cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleFinish}
              aria-label="Close onboarding"
              className="p-1.5 -ml-1.5 rounded-full text-[#0F172A] hover:bg-slate-200/70 transition cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          )}

          <button
            type="button"
            onClick={handleFinish}
            className="text-xs font-semibold text-[#64748B] hover:text-[#0F172A] transition cursor-pointer"
          >
            Skip
          </button>
        </div>

        {/* Step 1: What are you interested in? */}
        {step === 1 && (
          <div className="space-y-5 relative z-10 animate-page-enter">
            <div className="space-y-1.5">
              <h2 id="onboarding-title" className="text-2xl font-extrabold text-[#0F172A] tracking-tight leading-snug">
                What are you<br />interested in?
              </h2>
              <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
                Choose your interests to get personalized recommendations.
              </p>
            </div>

            <div className="space-y-2.5 max-h-[340px] overflow-y-auto pr-1">
              {INTEREST_OPTIONS.map((item) => {
                const active = selectedInterests.includes(item.id);
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleInterest(item.id)}
                    aria-pressed={active}
                    className={`w-full px-4 py-3 rounded-2xl border transition-all flex items-center justify-between cursor-pointer active:scale-[0.99] ${
                      active
                        ? 'bg-[#EFF6FF] border-[#93C5FD] shadow-xs'
                        : 'bg-white border-[#E2E8F0] hover:border-[#CBD5E1]'
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <div className={`w-9 h-9 rounded-xl ${item.iconBg} flex items-center justify-center shrink-0`}>
                        <Icon className={`w-5 h-5 ${item.iconColor}`} />
                      </div>
                      <span className="font-semibold text-sm text-[#0F172A]">
                        {item.label}
                      </span>
                    </div>

                    {active ? (
                      <div className="w-6 h-6 rounded-full bg-[#0F172A] text-white flex items-center justify-center shrink-0">
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </div>
                    ) : (
                      <div className="w-6 h-6 rounded-full border border-[#CBD5E1] shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setStep(2)}
              className="w-full py-3.5 px-6 rounded-full bg-[#0F172A] hover:bg-[#1E293B] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer active:scale-[0.98]"
            >
              <span>Continue</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Step 2: Workspace Role Selection */}
        {step === 2 && (
          <div className="space-y-5 relative z-10 animate-page-enter">
            <div className="space-y-1.5">
              <div className="w-11 h-11 rounded-2xl bg-[#EFF6FF] border border-[#BFDBFE] flex items-center justify-center text-[#2563EB] mb-2">
                <Users className="w-5 h-5" />
              </div>
              <h2 id="onboarding-title" className="text-2xl font-extrabold text-[#0F172A] tracking-tight">
                Choose your role
              </h2>
              <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
                Switch personas anytime from the top navigation bar.
              </p>
            </div>

            <div className="space-y-2.5">
              {[
                {
                  id: 'student' as const,
                  title: 'Student Explorer',
                  desc: 'Discover, register, bookmark, and sync to calendar',
                },
                {
                  id: 'organizer' as const,
                  title: 'Club & Society Organizer',
                  desc: 'Propose events, check venue clashes, and track approvals',
                },
                {
                  id: 'admin' as const,
                  title: 'Dean & Campus Admin',
                  desc: 'Review submissions, manage venues, and audit governance',
                },
              ].map((roleOption) => {
                const active = currentUser?.role === roleOption.id;
                return (
                  <button
                    key={roleOption.id}
                    type="button"
                    onClick={() => switchRole(roleOption.id)}
                    className={`w-full p-4 rounded-2xl text-left border transition-all flex items-center justify-between cursor-pointer ${
                      active
                        ? 'bg-[#EFF6FF] border-[#93C5FD] shadow-xs'
                        : 'bg-white border-[#E2E8F0] hover:border-[#CBD5E1]'
                    }`}
                  >
                    <div>
                      <div className="font-bold text-sm text-[#0F172A]">{roleOption.title}</div>
                      <div className="text-xs text-[#64748B] mt-0.5">{roleOption.desc}</div>
                    </div>
                    {active && (
                      <div className="w-6 h-6 rounded-full bg-[#0F172A] text-white flex items-center justify-center shrink-0">
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleFinish}
              className="w-full py-3.5 px-6 rounded-full bg-[#0F172A] hover:bg-[#1E293B] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer active:scale-[0.98]"
            >
              <span>Get Started</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
