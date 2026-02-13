import React, { useState } from 'react';
import { useRoom } from '../context/RoomContext';
import AddMoneyModal from './AddMoneyModal';
import AddExpenseModal from './AddExpenseModal'; // Need to create this
import TransactionHistory from './TransactionHistory'; // Need to create this
import AnalyticsView from './AnalyticsView'; // Need to create this

// Icon placeholders (SVG)
const PlusIcon = () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg>;

export default function Dashboard() {
    const {
        totalAdded,
        totalExpense,
        currentBalance,
        memberStats,
        resetData
    } = useRoom();

    const [view, setView] = useState('dashboard'); // 'dashboard', 'history', 'analytics'
    const [showAddMoney, setShowAddMoney] = useState(null); // Member object or null
    const [showAddExpense, setShowAddExpense] = useState(false);

    const MEMBERS = ['SANUWAR HUSSAIN', 'NOOR ALAM', 'INAMUL HAQUE', 'ASRAFUL ALAM'];

    // Handle Reset Logic
    const handleReset = async () => {
        const code = prompt("Enter Security Code to RESET ALL DATA:");
        if (code) {
            const success = await resetData(code);
            if (success) alert("Data Reset Successfully");
            else alert("Invalid Code");
        }
    };

    // Calculate Settlement for Display
    const perPersonShare = totalExpense / 4;

    const renderMemberCard = (name) => {
        const stats = memberStats[name] || { totalAdded: 0, personalPaid: 0 };
        const totalPaid = stats.totalAdded + stats.personalPaid;
        const balance = totalPaid - perPersonShare;
        const status = balance >= 0 ? 'Will Receive' : 'Needs to Pay';
        const statusColor = balance >= 0 ? 'text-green-400' : 'text-red-400';

        return (
            <div key={name} className="bg-gray-800 p-4 rounded-xl border border-gray-700 shadow-lg relative overflow-hidden group">
                <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-lg text-white">{name}</h3>
                    <button
                        onClick={() => setShowAddMoney({ name })}
                        className="bg-green-600 hover:bg-green-500 text-white p-1.5 rounded-full transition-colors flex items-center justify-center"
                        title="Add Money"
                    >
                        <PlusIcon />
                    </button>
                </div>

                <div className="space-y-1 text-sm text-gray-300">
                    <div className="flex justify-between">
                        <span>Added:</span>
                        <span className="font-mono text-white">₹{stats.totalAdded}</span>
                    </div>
                    <div className="flex justify-between">
                        <span>Personal:</span>
                        <span className="font-mono text-white">₹{stats.personalPaid}</span>
                    </div>
                    <div className="mt-3 pt-2 border-t border-gray-700 flex justify-between items-center font-bold">
                        <span className={statusColor}>{status}</span>
                        <span className={`font-mono ${statusColor}`}>
                            ₹{Math.abs(balance).toFixed(2)}
                        </span>
                    </div>
                </div>
            </div>
        );
    };

    if (view === 'history') {
        return <TransactionHistory onBack={() => setView('dashboard')} />;
    }

    if (view === 'analytics') {
        return <AnalyticsView onBack={() => setView('dashboard')} />;
    }

    return (
        <div className="min-h-screen bg-gray-900 pb-20 p-4">
            {/* Header */}
            <header className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
                        Room Manager
                    </h1>
                    <p className="text-xs text-gray-500">Private Expense Tracker</p>
                </div>
                <div className="flex gap-2">
                    <button
                        onClick={() => setView('analytics')}
                        className="text-xs bg-indigo-600 px-3 py-1 rounded text-white"
                    >
                        Analytics
                    </button>
                    <button
                        onClick={handleReset}
                        className="text-xs bg-red-900/30 text-red-500 px-2 py-1 rounded border border-red-900 hover:bg-red-900/50"
                    >
                        Reset
                    </button>
                </div>
            </header>

            {/* Summary Cards */}
            <div className="grid grid-cols-2 gap-3 mb-6">
                <div className="bg-gray-800 p-4 rounded-xl border border-gray-700">
                    <p className="text-gray-400 text-xs uppercase tracking-wider">Total Collection</p>
                    <p className="text-2xl font-bold text-green-400 mt-1">₹{totalAdded}</p>
                </div>
                <div className="bg-gray-800 p-4 rounded-xl border border-gray-700">
                    <p className="text-gray-400 text-xs uppercase tracking-wider">Total Expense</p>
                    <p className="text-2xl font-bold text-orange-400 mt-1">₹{totalExpense}</p>
                </div>
                <div className="col-span-2 bg-gray-800 p-5 rounded-xl border border-gray-700 items-center justify-between flex">
                    <div>
                        <p className="text-gray-400 text-xs uppercase tracking-wider">Room Balance</p>
                        <p className={`text-3xl font-extrabold mt-1 ${currentBalance < 0 ? 'text-red-500' : 'text-blue-400'}`}>
                            ₹{currentBalance}
                        </p>
                        {currentBalance < 0 && (
                            <span className="text-red-500 text-xs font-bold bg-red-900/20 px-2 py-0.5 rounded">
                                Room balance is negative
                            </span>
                        )}
                    </div>
                    <div>
                        <p className="text-gray-400 text-xs uppercase tracking-wider text-right">Per Person</p>
                        <p className="text-xl font-bold text-gray-200 text-right">₹{perPersonShare.toFixed(2)}</p>
                    </div>
                </div>
            </div>

            {/* Member Cards */}
            <div className="mb-4 flex justify-between items-center">
                <h2 className="text-lg font-bold text-gray-200">Members</h2>
            </div>
            <div className="grid grid-cols-1 gap-4 mb-20">
                {MEMBERS.map(member => renderMemberCard(member))}
            </div>

            {/* Floating Action Button for Expense & Views */}
            <div className="fixed bottom-6 right-6 flex flex-col gap-3 group z-40">
                <button
                    onClick={() => setShowAddExpense(true)}
                    className="bg-orange-600 hover:bg-orange-500 text-white p-4 rounded-full shadow-lg shadow-orange-900/50 transition-all transform hover:scale-105 flex items-center gap-2"
                >
                    <span className="font-bold text-lg">+ Expense</span>
                </button>
            </div>

            {/* Bottom Navigation (Alternative to FAB for Views) */}
            <div className="fixed bottom-0 left-0 right-0 bg-gray-800 border-t border-gray-700 p-3 flex justify-around items-center z-30">
                <button onClick={() => setView('dashboard')} className={`text-sm font-medium ${view === 'dashboard' ? 'text-blue-400' : 'text-gray-400'}`}>
                    Dashboard
                </button>
                <button onClick={() => setView('history')} className={`text-sm font-medium ${view === 'history' ? 'text-blue-400' : 'text-gray-400'}`}>
                    Transactions
                </button>
            </div>

            {/* Modals */}
            {showAddMoney && (
                <AddMoneyModal
                    member={showAddMoney}
                    onClose={() => setShowAddMoney(null)}
                />
            )}

            {showAddExpense && (
                <AddExpenseModal onClose={() => setShowAddExpense(false)} />
            )}
        </div>
    );
}
