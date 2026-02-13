import React, { useState } from 'react';
import { useRoom } from '../context/RoomContext';

export default function AddExpenseModal({ onClose }) {
    const { addTransaction, currentBalance, settings } = useRoom();

    const [amount, setAmount] = useState('');
    const [category, setCategory] = useState('Grocery');
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
    const [paidBy, setPaidBy] = useState('SANUWAR HUSSAIN');
    const [paymentMode, setPaymentMode] = useState('AUTO'); // AUTO, ROOM_BALANCE, PERSONAL
    const [note, setNote] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const MEMBERS = settings?.memberList || ['SANUWAR HUSSAIN', 'NOOR ALAM', 'INAMUL HAQUE', 'ASRAFUL ALAM'];
    const CATEGORIES = settings?.categoryList || ['Rent', 'Electricity', 'Grocery', 'Rice', 'Eggs', 'Dal', 'Masala', 'Vegetables', 'Gas', 'Custom'];

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!amount) return;
        setIsSubmitting(true);

        let finalPaymentMode = paymentMode;
        const expenseAmount = parseFloat(amount);

        // Auto Logic
        if (paymentMode === 'AUTO') {
            // If room has enough balance, use it. Otherwise, default to PERSONAL.
            // Requirement says "System decides". 
            // Reasonable logic: Prioritize Room Fund if positive.
            if (currentBalance >= expenseAmount) {
                finalPaymentMode = 'ROOM_BALANCE';
            } else {
                finalPaymentMode = 'PERSONAL';
            }
        }

        const data = {
            type: 'EXPENSE',
            amount: expenseAmount,
            date,
            category,
            paidBy,
            paymentMode: finalPaymentMode,
            note
        };

        const success = await addTransaction(data);
        setIsSubmitting(false);

        if (success) {
            onClose();
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-scale-in">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm max-h-[90vh] overflow-y-auto flex flex-col transform transition-all">
                <div className="bg-orange-600 px-6 py-4 flex justify-between items-center sticky top-0 z-10 shrink-0">
                    <h3 className="text-xl font-bold text-white tracking-wide">Add Expense</h3>
                    <button onClick={onClose} className="text-orange-100 hover:text-white transition-colors">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-5 flex-1 overflow-y-auto">
                    {/* Amount */}
                    <div className="relative">
                        <label className="block text-gray-500 text-xs font-bold uppercase tracking-wider mb-1 ml-1">Amount</label>
                        <div className="relative">
                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-bold text-lg">₹</span>
                            <input
                                type="number"
                                value={amount}
                                onChange={e => setAmount(e.target.value)}
                                className="w-full pl-10 pr-4 py-3 bg-gray-50 text-gray-900 font-bold text-xl rounded-xl border-2 border-transparent focus:border-orange-500 focus:bg-white outline-none transition-all placeholder-gray-300"
                                placeholder="0"
                                autoFocus
                                required
                            />
                        </div>
                    </div>

                    {/* Category */}
                    <div>
                        <label className="block text-gray-500 text-xs font-bold uppercase tracking-wider mb-2 ml-1">Category</label>
                        <div className="flex flex-wrap gap-2">
                            {CATEGORIES.map(cat => (
                                <button
                                    key={cat}
                                    type="button"
                                    onClick={() => setCategory(cat)}
                                    className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold border transition-all transform active:scale-95 ${category === cat
                                        ? 'bg-gradient-to-r from-orange-500 to-orange-600 text-white border-orange-600 shadow-lg shadow-orange-200 ring-2 ring-orange-200 scale-105'
                                        : 'bg-white text-gray-600 border-gray-200 hover:bg-orange-50 hover:border-orange-200 hover:text-orange-600'
                                        }`}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Paid By */}
                    <div>
                        <label className="block text-gray-500 text-xs font-bold uppercase tracking-wider mb-1 ml-1">Paid By</label>
                        <select
                            value={paidBy}
                            onChange={e => setPaidBy(e.target.value)}
                            className="w-full px-4 py-2.5 bg-gray-50 rounded-xl border border-gray-200 focus:border-orange-500 outline-none font-medium text-gray-800 text-sm appearance-none"
                        >
                            {MEMBERS.map(m => <option key={m} value={m}>{m}</option>)}
                        </select>
                    </div>

                    {/* Payment Mode */}
                    <div>
                        <label className="block text-gray-500 text-xs font-bold uppercase tracking-wider mb-2 ml-1">Deduct From</label>
                        <div className="grid grid-cols-3 gap-2">
                            <button
                                type="button"
                                onClick={() => setPaymentMode('AUTO')}
                                className={`py-2 rounded-lg text-[10px] sm:text-xs font-bold border transition-all flex flex-col items-center gap-1 ${paymentMode === 'AUTO'
                                    ? 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-200'
                                    : 'bg-white text-gray-500 border-gray-200 hover:bg-gray-50'
                                    }`}
                            >
                                <span>🤖 Auto</span>
                            </button>
                            <button
                                type="button"
                                onClick={() => setPaymentMode('ROOM_BALANCE')}
                                className={`py-2 rounded-lg text-[10px] sm:text-xs font-bold border transition-all flex flex-col items-center gap-1 ${paymentMode === 'ROOM_BALANCE'
                                    ? 'bg-orange-500 text-white border-orange-500 shadow-md shadow-orange-200'
                                    : 'bg-white text-gray-500 border-gray-200 hover:bg-gray-50'
                                    }`}
                            >
                                <span>🏠 Room</span>
                            </button>
                            <button
                                type="button"
                                onClick={() => setPaymentMode('PERSONAL')}
                                className={`py-2 rounded-lg text-[10px] sm:text-xs font-bold border transition-all flex flex-col items-center gap-1 ${paymentMode === 'PERSONAL'
                                    ? 'bg-green-600 text-white border-green-600 shadow-md shadow-green-200'
                                    : 'bg-white text-gray-500 border-gray-200 hover:bg-gray-50'
                                    }`}
                            >
                                <span>👤 Personal</span>
                            </button>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4">
                        <div>
                            <label className="block text-gray-500 text-xs font-bold uppercase tracking-wider mb-1 ml-1">Date</label>
                            <input
                                type="date"
                                value={date}
                                onChange={e => setDate(e.target.value)}
                                className="w-full px-3 py-2 bg-gray-50 rounded-lg border border-gray-200 focus:border-orange-500 outline-none font-medium text-gray-700 text-sm"
                            />
                        </div>
                        <div>
                            <label className="block text-gray-500 text-xs font-bold uppercase tracking-wider mb-1 ml-1">Note</label>
                            <input
                                type="text"
                                value={note}
                                onChange={e => setNote(e.target.value)}
                                className="w-full px-3 py-2 bg-gray-50 rounded-lg border border-gray-200 focus:border-orange-500 outline-none font-medium text-gray-700 text-sm"
                                placeholder="Optional..."
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className={`w-full py-4 rounded-xl font-bold text-white shadow-lg shadow-orange-200 transform transition-all active:scale-95 ${isSubmitting ? 'bg-gray-400 cursor-not-allowed' : 'bg-orange-600 hover:bg-orange-700 hover:shadow-orange-300'
                            }`}
                    >
                        {isSubmitting ? 'Adding Expense...' : 'Add Expense'}
                    </button>
                </form>
            </div>
        </div>
    );
}


