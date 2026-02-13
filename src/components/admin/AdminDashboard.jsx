import React from 'react';
import { useRoom } from '../../context/RoomContext';

export default function AdminDashboard() {
    const { totalAdded, totalExpense, currentBalance, memberStats, settings } = useRoom();

    // Stats Cards
    const stats = [
        { label: 'Total Money Added', value: `₹${totalAdded}`, color: 'bg-green-600' },
        { label: 'Total Expenses', value: `₹${totalExpense}`, color: 'bg-orange-600' },
        { label: 'Current Balance', value: `₹${currentBalance}`, color: 'bg-blue-600' },
        { label: 'Site Title', value: settings?.siteTitle || 'Loading...', color: 'bg-purple-600' }
    ];

    return (
        <div className="space-y-8">
            <h2 className="text-3xl font-bold text-white tracking-tight">System Overview</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, i) => (
                    <div key={i} className="bg-gray-800 p-6 rounded-2xl border border-gray-700 shadow-lg">
                        <p className="text-gray-400 text-sm font-bold uppercase tracking-wider">{stat.label}</p>
                        <p className={`text-2xl font-bold text-white mt-1`}>{stat.value}</p>
                        <div className={`h-1 w-12 mt-4 rounded-full ${stat.color}`}></div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-gray-800 p-6 rounded-2xl border border-gray-700">
                    <h3 className="text-xl font-bold text-white mb-4">Member Balances</h3>
                    <div className="space-y-4">
                        {Object.entries(memberStats).map(([name, stat]) => (
                            <div key={name} className="flex justify-between items-center p-3 bg-gray-700/50 rounded-xl">
                                <div>
                                    <p className="text-white font-bold">{name}</p>
                                    <p className="text-xs text-gray-400">Added: ₹{stat.totalAdded} | Paid: ₹{stat.personalPaid}</p>
                                </div>
                                <div className="text-right">
                                    <span className="text-green-400 font-mono font-bold">₹{stat.totalAdded}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="bg-gray-800 p-6 rounded-2xl border border-gray-700">
                    <h3 className="text-xl font-bold text-white mb-4">Quick Actions</h3>
                    <div className="grid grid-cols-2 gap-4">
                        <button disabled className="bg-gray-700 text-gray-400 p-4 rounded-xl font-bold text-left cursor-not-allowed opacity-50">
                            Reset All Data <br /><span className="text-[10px] font-normal">(Use Settings)</span>
                        </button>
                        <button disabled className="bg-gray-700 text-gray-400 p-4 rounded-xl font-bold text-left cursor-not-allowed opacity-50">
                            Manage Sync <br /><span className="text-[10px] font-normal">(Use Settings)</span>
                        </button>
                    </div>
                </div>

                {/* Notice Management */}
                <div className="md:col-span-2 bg-gray-800 p-6 rounded-2xl border border-gray-700">
                    <h3 className="text-xl font-bold text-white mb-4">📢 System Notice Board</h3>
                    <NoticeManager />
                </div>
            </div>
        </div>
    );
}

function NoticeManager() {
    const { notices, addNotice, deleteNotice } = useRoom();
    const [text, setText] = React.useState('');
    const [type, setType] = React.useState('INFO');
    const [isSubmitting, setIsSubmitting] = React.useState(false);

    const handlePost = async (e) => {
        e.preventDefault();
        if (!text.trim()) return;
        setIsSubmitting(true);
        await addNotice(text, type);
        setText('');
        setIsSubmitting(false);
    };

    return (
        <div className="space-y-6">
            <form onSubmit={handlePost} className="flex flex-col sm:flex-row gap-3">
                <select
                    value={type}
                    onChange={e => setType(e.target.value)}
                    className="bg-gray-700 text-white rounded-lg px-4 py-3 border border-gray-600 outline-none focus:border-blue-500"
                >
                    <option value="INFO">Info ℹ️</option>
                    <option value="WARNING">Warning ⚠️</option>
                    <option value="SUCCESS">Success 🎉</option>
                </select>
                <input
                    type="text"
                    value={text}
                    onChange={e => setText(e.target.value)}
                    placeholder="Enter notice message..."
                    className="flex-1 bg-gray-700 text-white rounded-lg px-4 py-3 border border-gray-600 outline-none focus:border-blue-500"
                />
                <button
                    disabled={isSubmitting}
                    className="bg-blue-600 hover:bg-blue-500 text-white font-bold px-6 py-3 rounded-lg transition-colors disabled:opacity-50"
                >
                    {isSubmitting ? 'Posting...' : 'Post Notice'}
                </button>
            </form>

            <div className="space-y-3">
                {notices.length === 0 && <p className="text-gray-500 text-center py-4">No active notices.</p>}
                {notices.map(notice => (
                    <div key={notice.id} className="bg-gray-700/50 p-3 rounded-xl flex justify-between items-center border border-gray-600">
                        <div className="flex items-center gap-3">
                            <span className="text-lg">
                                {notice.type === 'WARNING' ? '⚠️' : notice.type === 'SUCCESS' ? '🎉' : '📢'}
                            </span>
                            <div>
                                <p className="text-white font-medium">{notice.text}</p>
                                <p className="text-[10px] text-gray-400">
                                    {notice.createdAt?.toDate ? notice.createdAt.toDate().toLocaleString() : 'Just now'}
                                </p>
                            </div>
                        </div>
                        <button
                            onClick={() => deleteNotice(notice.id)}
                            className="text-red-400 hover:text-red-300 hover:bg-red-400/10 p-2 rounded-lg transition-colors text-sm font-bold"
                        >
                            Delete
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}
