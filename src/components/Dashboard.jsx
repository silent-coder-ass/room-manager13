import React, { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { useRoom } from '../context/RoomContext';
import AddMoneyModal from './AddMoneyModal';
import CountUp from './CountUp';

const PlusIcon = () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4" />
    </svg>
);

// Gradient colors per member
const AVATAR_GRADIENTS = [
    'from-violet-500 to-purple-600',
    'from-blue-500 to-cyan-500',
    'from-emerald-500 to-teal-500',
    'from-orange-500 to-rose-500',
];

const AVATAR_SHADOWS = [
    'shadow-violet-300/50',
    'shadow-blue-300/50',
    'shadow-emerald-300/50',
    'shadow-orange-300/50',
];

export default function Dashboard() {
    const {
        totalAdded,
        totalExpense,
        currentBalance,
        memberStats,
        getCookForDate,
        settings
    } = useRoom();

    const { setAuthModal } = useOutletContext() || { setAuthModal: () => console.warn("setAuthModal not provided") };

    const [showAddMoney, setShowAddMoney] = useState(null);

    const MEMBERS = settings?.memberList || ['SANUWAR HUSSAIN', 'NOOR ALAM', 'INAMUL HAQUE', 'ASRAFUL ALAM'];

    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const safeGetCook = (d) => typeof getCookForDate === 'function' ? getCookForDate(d) : '...';
    const todaysCook = safeGetCook(today);
    const tomorrowsCook = safeGetCook(tomorrow);

    const safeTotalExpense = typeof totalExpense === 'number' ? totalExpense : 0;
    const perPersonShare = MEMBERS.length > 0 ? safeTotalExpense / MEMBERS.length : 0;

    return (
        <div className="space-y-5 sm:space-y-7">

            {/* ════════════════ COOKING HERO ════════════════ */}
            <section className="animate-fade-in-up">
                <div className="relative bg-gradient-to-br from-orange-500 via-rose-500 to-pink-600 rounded-2xl sm:rounded-3xl p-5 sm:p-7 text-white shadow-2xl shadow-orange-400/20 overflow-hidden">
                    {/* Animated decorative circles */}
                    <div className="absolute -top-10 -right-10 w-36 h-36 bg-white/10 rounded-full animate-glow-pulse" />
                    <div className="absolute -bottom-8 -left-8 w-28 h-28 bg-white/5 rounded-full animate-float" />
                    <div className="absolute top-1/2 right-1/4 w-16 h-16 bg-white/5 rounded-full animate-float" style={{ animationDelay: '1s' }} />

                    <div className="relative z-10 flex justify-between items-center">
                        <div>
                            <p className="text-white/60 text-[11px] sm:text-xs font-bold uppercase tracking-[0.25em] mb-1.5">🔥 Today's Chef</p>
                            <h2 className="text-2xl sm:text-4xl font-black tracking-tight leading-none mb-2 drop-shadow-sm">{todaysCook}</h2>
                            <div className="flex items-center gap-2">
                                <span className="text-white/40 text-xs font-medium">Tomorrow →</span>
                                <span className="font-bold text-sm bg-white/15 px-3 py-1 rounded-full backdrop-blur-sm border border-white/10 animate-fade-in" style={{ animationDelay: '600ms' }}>
                                    {tomorrowsCook}
                                </span>
                            </div>
                        </div>
                        <div className="text-5xl sm:text-7xl animate-float drop-shadow-lg select-none">👨‍🍳</div>
                    </div>
                </div>
            </section>

            {/* ════════════════ STATS OVERVIEW ════════════════ */}
            <section className="animate-fade-in-up" style={{ animationDelay: '100ms' }}>

                {/* ── Mobile: 3-card compact grid ── */}
                <div className="grid grid-cols-3 gap-2.5 sm:hidden">

                    {/* Balance */}
                    <div className={`relative rounded-2xl p-3.5 shadow-lg border overflow-hidden flex flex-col justify-between h-[120px] group transition-all duration-300 active:scale-[0.97] ${currentBalance < 0
                        ? 'bg-gradient-to-br from-red-50 to-red-100/80 border-red-200/70'
                        : 'bg-gradient-to-br from-white to-slate-50 border-slate-200/70'
                        }`}>
                        <div className="absolute -top-5 -right-5 w-16 h-16 rounded-full bg-slate-200/30 animate-glow-pulse" />
                        <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">Balance</p>
                        <h3 className={`text-2xl font-black tracking-tight leading-none number-highlight ${currentBalance < 0 ? 'text-red-600' : 'text-slate-900'}`}>
                            <CountUp end={currentBalance} prefix="₹" />
                        </h3>
                        {currentBalance < 0 && (
                            <span className="absolute bottom-1.5 right-2 text-xs animate-pulse">⚠️</span>
                        )}
                    </div>

                    {/* Expense */}
                    <div className="relative bg-gradient-to-br from-orange-50 to-amber-50/80 rounded-2xl p-3.5 shadow-lg border border-orange-200/70 overflow-hidden flex flex-col justify-between h-[120px] group transition-all duration-300 active:scale-[0.97]">
                        <div className="absolute -top-5 -right-5 w-16 h-16 rounded-full bg-orange-200/30 animate-glow-pulse" style={{ animationDelay: '0.5s' }} />
                        <p className="text-[11px] font-extrabold uppercase tracking-wider text-orange-400">Expense</p>
                        <h3 className="text-2xl font-black text-orange-600 tracking-tight leading-none number-highlight">
                            <CountUp end={totalExpense} prefix="₹" />
                        </h3>
                    </div>

                    {/* Collected */}
                    <div className="relative bg-gradient-to-br from-emerald-50 to-green-50/80 rounded-2xl p-3.5 shadow-lg border border-emerald-200/70 overflow-hidden flex flex-col justify-between h-[120px] group transition-all duration-300 active:scale-[0.97]">
                        <div className="absolute -top-5 -right-5 w-16 h-16 rounded-full bg-emerald-200/30 animate-glow-pulse" style={{ animationDelay: '1s' }} />
                        <p className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-400">Added</p>
                        <h3 className="text-2xl font-black text-emerald-600 tracking-tight leading-none number-highlight">
                            <CountUp end={totalAdded} prefix="₹" />
                        </h3>
                    </div>
                </div>

                {/* ── Desktop: Large 3-column layout ── */}
                <div className="hidden sm:grid grid-cols-3 gap-5">
                    {/* Balance */}
                    <div className={`relative rounded-3xl p-7 shadow-xl border overflow-hidden flex flex-col justify-between h-44 group hover:shadow-2xl transition-all duration-500 gradient-border ${currentBalance < 0
                        ? 'bg-gradient-to-br from-red-50 to-red-100 border-red-200/60'
                        : 'bg-gradient-to-br from-white to-slate-50 border-slate-100'
                        }`}>
                        <div className="absolute -top-8 -right-8 w-28 h-28 rounded-full bg-slate-200/30 group-hover:scale-125 transition-transform duration-500 animate-glow-pulse" />
                        <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-slate-400">Room Balance</p>
                        <h3 className={`text-5xl font-black tracking-tighter number-highlight ${currentBalance < 0 ? 'text-red-600' : 'text-slate-900'}`}>
                            <CountUp end={currentBalance} prefix="₹" />
                        </h3>
                        {currentBalance < 0 && (
                            <span className="text-xs text-red-600 font-bold bg-red-100 px-3 py-1 rounded-lg w-fit animate-pulse border border-red-200">
                                ⚠️ Negative Balance
                            </span>
                        )}
                    </div>

                    {/* Expense */}
                    <div className="relative bg-gradient-to-br from-white to-orange-50 rounded-3xl p-7 shadow-xl border border-orange-100 overflow-hidden flex flex-col justify-between h-44 group hover:shadow-2xl transition-all duration-500 gradient-border">
                        <div className="absolute -top-8 -right-8 w-28 h-28 rounded-full bg-orange-200/30 group-hover:scale-125 transition-transform duration-500 animate-glow-pulse" style={{ animationDelay: '0.5s' }} />
                        <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-orange-400">Total Expense</p>
                        <h3 className="text-5xl font-black text-orange-600 tracking-tighter number-highlight">
                            <CountUp end={totalExpense} prefix="₹" />
                        </h3>
                        <p className="text-sm text-orange-400 font-semibold">₹{perPersonShare.toFixed(0)} / person</p>
                    </div>

                    {/* Collected */}
                    <div className="relative bg-gradient-to-br from-emerald-50 to-green-100 rounded-3xl p-7 shadow-xl border border-emerald-200 overflow-hidden flex flex-col justify-between h-44 group hover:shadow-2xl transition-all duration-500 gradient-border">
                        <div className="absolute -top-8 -right-8 w-28 h-28 rounded-full bg-emerald-200/30 group-hover:scale-125 transition-transform duration-500 animate-glow-pulse" style={{ animationDelay: '1s' }} />
                        <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-emerald-500">Total Collected</p>
                        <h3 className="text-5xl font-black text-emerald-700 tracking-tighter number-highlight animate-count-glow">
                            <CountUp end={totalAdded} prefix="₹" />
                        </h3>
                    </div>
                </div>
            </section>

            {/* ════════════════ MEMBERS ════════════════ */}
            <section className="animate-fade-in-up" style={{ animationDelay: '200ms' }}>
                <div className="flex items-center justify-between mb-4 px-0.5">
                    <div className="flex items-center gap-2.5">
                        <h3 className="text-lg sm:text-xl font-black text-slate-900 tracking-tight">Members</h3>
                        <span className="text-[11px] font-bold text-slate-400 bg-slate-100 px-2.5 py-0.5 rounded-full border border-slate-200">{MEMBERS.length}</span>
                    </div>

                    {/* All Balanced badge */}
                    {(() => {
                        const addedValues = MEMBERS.map(m => (memberStats && memberStats[m]?.totalAdded) || 0);
                        const highestAdded = Math.max(...addedValues);
                        const allBalanced = MEMBERS.every(m => {
                            const s = (memberStats && memberStats[m]) || { totalAdded: 0, personalExtra: 0 };
                            return (s.totalAdded + s.personalExtra) >= highestAdded;
                        });
                        if (allBalanced && addedValues.length > 0) {
                            return (
                                <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 flex items-center gap-1.5 shadow-sm animate-badge-pop">
                                    <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                                    All Balanced
                                </span>
                            );
                        }
                        return null;
                    })()}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
                    {MEMBERS.map((member, idx) => {
                        const stats = (memberStats && memberStats[member]) || { totalAdded: 0, personalExtra: 0 };

                        // ── Contribution Logic (PRESERVED) ──
                        const allAdded = MEMBERS.map(m => (memberStats && memberStats[m]?.totalAdded) || 0);
                        const highestAdded = Math.max(...allAdded);
                        const myAdjusted = stats.totalAdded + stats.personalExtra;
                        const pending = Math.max(0, highestAdded - myAdjusted);
                        const isBalanced = pending <= 0;
                        const progressPercent = highestAdded > 0 ? Math.min((myAdjusted / highestAdded) * 100, 100) : 100;

                        const gradientClass = AVATAR_GRADIENTS[idx % AVATAR_GRADIENTS.length];
                        const shadowClass = AVATAR_SHADOWS[idx % AVATAR_SHADOWS.length];

                        return (
                            <div
                                key={member}
                                className={`
                                    relative rounded-2xl p-4 sm:p-5 shadow-sm hover:shadow-xl 
                                    transition-all duration-500 overflow-hidden group gradient-border
                                    animate-fade-in-up active:scale-[0.98]
                                    ${isBalanced
                                        ? 'bg-gradient-to-br from-white via-white to-emerald-50/40 border border-emerald-200/50 hover:border-emerald-300'
                                        : 'bg-gradient-to-br from-white via-white to-red-50/40 border border-red-200/50 hover:border-red-300'
                                    }
                                `}
                                style={{ animationDelay: `${250 + idx * 100}ms` }}
                            >
                                {/* Animated decorative blob */}
                                <div className={`
                                    absolute -top-8 -right-8 w-24 h-24 rounded-full opacity-15 
                                    blur-lg transition-all duration-700 group-hover:scale-150 group-hover:opacity-25
                                    ${isBalanced ? 'bg-emerald-400' : 'bg-red-400'}
                                `} />

                                {/* Shimmer overlay on hover */}
                                <div className="absolute inset-0 shimmer-bg opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-shimmer pointer-events-none rounded-2xl" />

                                <div className="relative z-10">
                                    {/* ── Row 1: Avatar + Name + Badge ── */}
                                    <div className="flex items-center justify-between mb-3">
                                        <div className="flex items-center gap-3">
                                            {/* Gradient Avatar with glow */}
                                            <div className={`
                                                w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br ${gradientClass}
                                                flex items-center justify-center text-white text-base sm:text-lg font-black 
                                                shadow-lg ${shadowClass} shrink-0
                                                transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-300
                                            `}>
                                                {member.charAt(0)}
                                            </div>
                                            <div>
                                                <h4 className="font-extrabold text-slate-900 text-base sm:text-lg leading-tight tracking-tight">
                                                    {member}
                                                </h4>
                                                <p className={`text-xs sm:text-sm font-medium mt-0.5 flex items-center gap-1 ${isBalanced ? 'text-emerald-500' : 'text-red-400'}`}>
                                                    <span className={`inline-block w-1.5 h-1.5 rounded-full ${isBalanced ? 'bg-emerald-400' : 'bg-red-400 animate-pulse'}`} />
                                                    {isBalanced ? 'Up to date' : 'Payment pending'}
                                                </p>
                                            </div>
                                        </div>

                                        {/* Status badge */}
                                        {isBalanced ? (
                                            <span className="bg-emerald-100 text-emerald-700 text-xs font-bold px-2.5 py-1 rounded-lg border border-emerald-200 flex items-center gap-1 shadow-sm animate-badge-pop" style={{ animationDelay: `${400 + idx * 100}ms` }}>
                                                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                                                </svg>
                                                Balanced
                                            </span>
                                        ) : (
                                            <span className="bg-gradient-to-r from-red-600 to-red-500 text-white text-xs font-bold px-2.5 py-1 rounded-lg shadow-lg shadow-red-200/50 animate-pulse flex items-center gap-1">
                                                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 9v2m0 4h.01" />
                                                </svg>
                                                ₹{pending} due
                                            </span>
                                        )}
                                    </div>

                                    {/* ── Row 2: Money stats ── */}
                                    <div className="flex items-center gap-2 mb-3 flex-wrap">
                                        <div className={`
                                            flex items-center gap-1.5 text-sm font-bold px-3 py-1.5 rounded-xl border
                                            transition-all duration-300 group-hover:shadow-sm
                                            ${isBalanced
                                                ? 'bg-emerald-50/80 text-emerald-700 border-emerald-200/80'
                                                : 'bg-red-50/80 text-red-600 border-red-200/80'
                                            }
                                        `}>
                                            <span className="text-xs text-slate-400 font-semibold">Added:</span>
                                            <span className="font-black text-sm"><CountUp end={myAdjusted} prefix="₹" /></span>
                                        </div>
                                        {stats.personalExtra > 0 && (
                                            <div className="flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-xl border border-amber-200 bg-amber-50/80 text-amber-700 animate-slide-in-right" style={{ animationDelay: `${500 + idx * 100}ms` }}>
                                                <span>🔸</span>
                                                Extra: ₹{stats.personalExtra}
                                            </div>
                                        )}
                                    </div>

                                    {/* ── Row 3: Progress bar + Add button ── */}
                                    <div className="flex items-center gap-3">
                                        <div className="flex-1 h-2.5 bg-slate-100 rounded-full overflow-hidden relative">
                                            {/* Background shimmer */}
                                            <div className="absolute inset-0 shimmer-bg animate-shimmer opacity-30" />
                                            {/* Actual progress */}
                                            <div
                                                className={`
                                                    h-full rounded-full relative overflow-hidden
                                                    animate-progress-fill
                                                    ${isBalanced
                                                        ? 'bg-gradient-to-r from-emerald-400 via-emerald-500 to-teal-500'
                                                        : 'bg-gradient-to-r from-red-400 via-red-500 to-rose-500'
                                                    }
                                                `}
                                                style={{
                                                    '--progress-width': `${progressPercent}%`,
                                                    width: `${progressPercent}%`,
                                                    animationDelay: `${600 + idx * 100}ms`
                                                }}
                                            >
                                                {/* Moving shine on progress bar */}
                                                <div className="absolute inset-0 shimmer-bg animate-shimmer" />
                                            </div>
                                        </div>

                                        {/* Add button */}
                                        <button
                                            onClick={() => setShowAddMoney({ name: member })}
                                            className={`
                                                bg-slate-900 hover:bg-slate-800 text-white p-2.5 rounded-xl
                                                shadow-lg shadow-slate-300/30 flex items-center justify-center
                                                transition-all duration-300 transform active:scale-90 hover:scale-110 hover:rotate-90
                                                shrink-0
                                            `}
                                            title={`Add money for ${member}`}
                                        >
                                            <PlusIcon />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </section>

            {showAddMoney && (
                <AddMoneyModal
                    member={showAddMoney}
                    onClose={() => setShowAddMoney(null)}
                />
            )}
        </div>
    );
}
