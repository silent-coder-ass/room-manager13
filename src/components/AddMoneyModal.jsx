import React, { useState } from 'react';
import { useRoom } from '../context/RoomContext';

export default function AddMoneyModal({ member, onClose }) {
    const { addTransaction } = useRoom();
    const [amount, setAmount] = useState('');
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
    const [paymentMode, setPaymentMode] = useState('CASH');
    const [note, setNote] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!amount) return;
        setIsSubmitting(true);

        const data = {
            type: 'ADD_MONEY',
            amount: parseFloat(amount),
            date,
            member: member.name,
            paymentMode,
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
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm overflow-hidden transform transition-all">
                <div className="bg-green-600 px-6 py-4 flex justify-between items-center">
                    <h3 className="text-xl font-bold text-white tracking-wide">Add Money</h3>
                    <button onClick={onClose} className="text-green-100 hover:text-white transition-colors">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                    </button>
                </div>

                <div className="p-6">
                    <div className="mb-4">
                        <p className="text-sm text-gray-500 font-medium uppercase tracking-wider mb-1">Member</p>
                        <p className="text-lg font-bold text-gray-900 flex items-center gap-2">
                            <span className="w-6 h-6 rounded-full bg-green-100 text-green-700 flex items-center justify-center text-xs">
                                {member.name.charAt(0)}
                            </span>
                            {member.name}
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div className="relative">
                            <label className="block text-gray-500 text-xs font-bold uppercase tracking-wider mb-1 ml-1">Amount</label>
                            <div className="relative">
                                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-bold text-lg">₹</span>
                                <input
                                    type="number"
                                    value={amount}
                                    onChange={e => setAmount(e.target.value)}
                                    className="w-full pl-10 pr-4 py-3 bg-gray-50 text-gray-900 font-bold text-xl rounded-xl border-2 border-transparent focus:border-green-500 focus:bg-white outline-none transition-all placeholder-gray-300"
                                    placeholder="0"
                                    autoFocus
                                    required
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-gray-500 text-xs font-bold uppercase tracking-wider mb-1 ml-1">Date</label>
                                <input
                                    type="date"
                                    value={date}
                                    onChange={e => setDate(e.target.value)}
                                    className="w-full px-3 py-2 bg-gray-50 rounded-lg border border-gray-200 focus:border-green-500 outline-none font-medium text-gray-700 text-sm"
                                />
                            </div>
                            <div>
                                <label className="block text-gray-500 text-xs font-bold uppercase tracking-wider mb-1 ml-1">Mode</label>
                                <select
                                    value={paymentMode}
                                    onChange={e => setPaymentMode(e.target.value)}
                                    className="w-full px-3 py-2 bg-gray-50 rounded-lg border border-gray-200 focus:border-green-500 outline-none font-medium text-gray-700 text-sm appearance-none"
                                >
                                    <option value="CASH">Cash</option>
                                    <option value="UPI">UPI</option>
                                    <option value="BANK">Bank</option>
                                </select>
                            </div>
                        </div>

                        <div>
                            <label className="block text-gray-500 text-xs font-bold uppercase tracking-wider mb-1 ml-1">Note (Optional)</label>
                            <textarea
                                value={note}
                                onChange={e => setNote(e.target.value)}
                                className="w-full px-4 py-2 bg-gray-50 rounded-xl border border-gray-200 focus:border-green-500 focus:bg-white outline-none transition-all text-sm min-h-[60px]"
                                placeholder="Add remarks..."
                            ></textarea>
                        </div>

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className={`w-full py-4 rounded-xl font-bold text-white shadow-lg shadow-green-200 transform transition-all active:scale-95 ${isSubmitting ? 'bg-gray-400 cursor-not-allowed' : 'bg-green-600 hover:bg-green-700 hover:shadow-green-300'
                                }`}
                        >
                            {isSubmitting ? (
                                <span className="flex items-center justify-center gap-2">
                                    <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                                    Adding...
                                </span>
                            ) : 'Add Money'}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}
