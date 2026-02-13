import React, { useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { useRoom } from '../context/RoomContext';
import NoticeBanner from './NoticeBanner';
import SecurityModal from './SecurityModal';
import AddExpenseModal from './AddExpenseModal';
import Toast from './Toast';

export default function Layout() {
    const {
        dataSyncEnabled,
        enableSync,
        disableSync,
        resetData,
        deleteNote,
        notification,
        setNotification,
        settings // Get settings
    } = useRoom();

    // Feature Flags (default to true if undefined)
    const showAnalytics = settings?.features?.analytics ?? true;
    const showHistory = settings?.features?.history ?? true;
    const showSchedule = settings?.features?.schedule ?? true;

    const location = useLocation();
    const [authModal, setAuthModal] = useState({ isOpen: false, type: null, payload: null });
    const [showAddExpense, setShowAddExpense] = useState(false);

    const handleAuthAction = (code, callback) => {
        const { type, payload } = authModal;

        if (type === 'SYNC_ENABLE') {
            const success = enableSync(code); // enableSync handles notify
            if (success) {
                callback(true);
            } else {
                callback(false);
            }
        } else if (type === 'RESET_DATA') {
            resetData(code).then(success => {
                if (success) {
                    callback(true);
                } else {
                    callback(false);
                }
            });
        } else if (type === 'DELETE_NOTE') {
            deleteNote(payload, code).then(success => {
                if (success) {
                    callback(true);
                } else {
                    callback(false);
                }
            });
        }
    };

    // ... (rest of component)


    const handleReset = () => {
        setAuthModal({
            isOpen: true,
            type: 'RESET_DATA',
            title: 'Reset All Data',
            message: 'This action is protected. Enter the security code to continue.'
        });
    };

    return (
        <div className="min-h-screen bg-gray-50 font-sans pb-24 text-gray-900 selection:bg-green-100 selection:text-green-900">
            {/* Navbar */}
            <nav className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-gray-200 px-4 sm:px-6 py-3 flex justify-between items-center">
                <div className="flex items-center gap-2">
                    <span className="text-lg sm:text-xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-800 truncate max-w-[150px] sm:max-w-none">
                        Room Expense Manager
                    </span>
                    {/* Data Sync Toggle */}
                    <button
                        onClick={() => {
                            if (dataSyncEnabled) {
                                if (confirm("Turn OFF Data Sync? local changes won't be saved.")) disableSync();
                            } else {
                                setAuthModal({
                                    isOpen: true,
                                    type: 'SYNC_ENABLE',
                                    title: 'Authorize Data Sync',
                                    message: 'Authorization required to enable data synchronization on this device.'
                                });
                            }
                        }}
                        className={`text-[9px] sm:text-[10px] leading-tight px-1.5 py-0.5 sm:px-2 sm:py-1 rounded border font-bold uppercase tracking-wider transition-all whitespace-nowrap ${dataSyncEnabled
                            ? 'bg-green-100 text-green-700 border-green-200'
                            : 'bg-gray-100 text-gray-500 border-gray-200 hover:bg-gray-200'
                            }`}
                    >
                        {dataSyncEnabled ? '● Device Authorized' : '○ Sync OFF'}
                    </button>
                </div>
                {/* Desktop Nav Actions */}
                <div className="hidden md:flex gap-2">
                    <button
                        onClick={handleReset}
                        className="text-xs px-3 py-1.5 rounded-full border border-red-200 text-red-600 hover:bg-red-50 font-medium transition-colors"
                    >
                        Reset
                    </button>
                    {showHistory && (
                        <NavLink
                            to="/history"
                            className={({ isActive }) => `text-xs px-3 py-1.5 rounded-full font-bold transition-colors ${isActive ? 'bg-blue-100 text-blue-700' : 'bg-blue-50 text-blue-600 hover:bg-blue-100'}`}
                        >
                            History
                        </NavLink>
                    )}
                    {showAnalytics && (
                        <NavLink
                            to="/analytics"
                            className={({ isActive }) => `text-xs px-3 py-1.5 rounded-full font-bold transition-colors ${isActive ? 'bg-gray-200 text-gray-800' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                        >
                            Analytics
                        </NavLink>
                    )}
                    {showSchedule && (
                        <NavLink
                            to="/schedule"
                            className={({ isActive }) => `text-xs px-3 py-1.5 rounded-full font-bold flex items-center gap-1 transition-colors ${isActive ? 'bg-orange-200 text-orange-800' : 'bg-orange-100 text-orange-700 hover:bg-orange-200'}`}
                        >
                            🍳 Schedule
                        </NavLink>
                    )}
                </div>
                {/* Mobile Reset Only */}
                <div className="md:hidden">
                    <button
                        onClick={handleReset}
                        className="text-[10px] px-2 py-1 rounded border border-red-200 text-red-600 bg-red-50 font-medium"
                    >
                        Reset
                    </button>
                </div>
            </nav>

            <main className="max-w-5xl mx-auto px-4 sm:px-6 pt-4 sm:pt-6 space-y-6 sm:space-y-8 pb-32">
                <NoticeBanner />
                <Outlet context={{ setAuthModal }} />
            </main>

            {/* Primary Action Button (Bottom Right) */}
            <div className="fixed bottom-20 right-4 sm:bottom-8 sm:right-6 z-40">
                <button
                    onClick={() => setShowAddExpense(true)}
                    className="bg-gradient-to-br from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white px-5 py-3 sm:px-7 sm:py-4 rounded-full shadow-lg shadow-orange-500/40 flex items-center gap-2 transform transition-all hover:scale-105 active:scale-95 border-2 border-orange-100/20 backdrop-blur-sm group"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 sm:h-8 sm:w-8 transition-transform duration-300 group-hover:rotate-90" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    <span className="font-bold tracking-wide text-sm sm:text-lg">Expense</span>
                </button>
            </div>

            {/* Mobile Bottom Nav */}
            <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-2 flex justify-around items-center z-30 md:hidden shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] pb-6">
                <NavLink
                    to="/"
                    className={({ isActive }) => `flex flex-col items-center gap-1 min-w-[60px] ${isActive ? 'text-green-600' : 'text-gray-400'}`}
                >
                    <span className="text-xl">🏠</span>
                    <span className="text-[10px] font-medium">Home</span>
                </NavLink>
                {showHistory && (
                    <NavLink
                        to="/history"
                        className={({ isActive }) => `flex flex-col items-center gap-1 min-w-[60px] ${isActive ? 'text-blue-600' : 'text-gray-400'}`}
                    >
                        <span className="text-xl">📜</span>
                        <span className="text-[10px] font-medium">History</span>
                    </NavLink>
                )}
                {showAnalytics && (
                    <NavLink
                        to="/analytics"
                        className={({ isActive }) => `flex flex-col items-center gap-1 min-w-[60px] ${isActive ? 'text-purple-600' : 'text-gray-400'}`}
                    >
                        <span className="text-xl">📊</span>
                        <span className="text-[10px] font-medium">Analytics</span>
                    </NavLink>
                )}
                {showSchedule && (
                    <NavLink
                        to="/schedule"
                        className={({ isActive }) => `flex flex-col items-center gap-1 min-w-[60px] ${isActive ? 'text-orange-600' : 'text-gray-400'}`}
                    >
                        <span className="text-xl">👨‍🍳</span>
                        <span className="text-[10px] font-medium">Schedule</span>
                    </NavLink>
                )}
            </div>

            <SecurityModal
                isOpen={authModal.isOpen}
                onClose={() => setAuthModal({ ...authModal, isOpen: false })}
                title={authModal.title}
                message={authModal.message}
                onConfirm={handleAuthAction}
            />
            {showAddExpense && (
                <AddExpenseModal onClose={() => setShowAddExpense(false)} />
            )}

            <Toast
                notification={notification}
                onClose={() => setNotification(null)}
            />
        </div>
    );
}
