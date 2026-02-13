import React from 'react';
import { useRoom } from '../context/RoomContext';
import { useNavigate } from 'react-router-dom';

export default function Schedule() {
    const { getCookForDate } = useRoom();
    const navigate = useNavigate();

    const days = [];
    for (let i = 0; i < 7; i++) {
        const d = new Date();
        d.setDate(d.getDate() + i);
        days.push({
            date: d.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' }),
            cook: getCookForDate(d),
            isToday: i === 0
        });
    }

    return (
        <div className="min-h-screen bg-gray-50 pb-20 font-sans">
            <nav className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-gray-200 px-4 py-4 flex items-center justify-between shadow-sm">
                <button
                    onClick={() => navigate(-1)}
                    className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors bg-gray-100 hover:bg-gray-200 px-3 py-1.5 rounded-full text-sm font-medium"
                >
                    &larr; Back
                </button>
                <h2 className="text-lg font-bold text-gray-900">Cooking Schedule</h2>
                <div className="w-16"></div>
            </nav>

            <div className="max-w-3xl mx-auto p-4 space-y-3">
                {days.map((day, idx) => (
                    <div key={idx} className={`p-5 rounded-2xl border flex justify-between items-center ${day.isToday ? 'bg-orange-50 border-orange-200 shadow-sm' : 'bg-white border-gray-100 shadow-sm'}`}>
                        <div>
                            <p className={`text-xs font-bold uppercase tracking-wider ${day.isToday ? 'text-orange-600' : 'text-gray-400'}`}>
                                {day.date} {day.isToday && '(Today)'}
                            </p>
                            <p className="text-lg font-bold text-gray-800 mt-1">{day.cook}</p>
                        </div>
                        {day.isToday && <span className="text-2xl">👨‍🍳</span>}
                    </div>
                ))}
                <div className="mt-6 p-4 bg-blue-50 text-blue-800 rounded-xl text-sm border border-blue-100">
                    <strong>Rule:</strong> Each member cooks for 2 consecutive days. Cycle repeats automatically.
                </div>
            </div>
        </div>
    );
}
