import React, { useState } from 'react';
import { useRoom } from '../../context/RoomContext';
import { db } from '../../firebase';
import { doc, deleteDoc, updateDoc } from 'firebase/firestore';

export default function AdminTransactions() {
    const { transactions, notify, settings } = useRoom();
    const [editingId, setEditingId] = useState(null);
    const [editForm, setEditForm] = useState({});

    const startEdit = (tx) => {
        setEditingId(tx.id);
        setEditForm({ ...tx });
    };

    const cancelEdit = () => {
        setEditingId(null);
        setEditForm({});
    };

    const saveEdit = async () => {
        const amount = parseFloat(editForm.amount);
        if (isNaN(amount)) {
            notify('ERROR', 'Invalid Amount');
            return;
        }

        try {
            const ref = doc(db, 'transactions', editingId);
            await updateDoc(ref, {
                amount: amount,
                description: editForm.description || '',
                note: editForm.note || '',
                date: editForm.date ? new Date(editForm.date) : new Date(), // Save as Date object
                category: editForm.category || '',
                paidBy: editForm.paidBy || '',
                member: editForm.member || '',
                type: editForm.type,
                paymentMode: editForm.paymentMode || ''
            });
            notify('SUCCESS', 'Transaction Updated');
            setEditingId(null);
        } catch (e) {
            console.error(e);
            notify('ERROR', 'Update Failed');
        }
    };

    const adminDelete = async (id) => {
        if (window.confirm("ADMIN OVERRIDE: Delete this transaction immediately?")) {
            try {
                await deleteDoc(doc(db, 'transactions', id));
                notify('SUCCESS', 'Transaction Deleted');
            } catch (e) {
                console.error(e);
                notify('ERROR', 'Delete Failed');
            }
        }
    };

    return (
        <div className="space-y-6">
            <h2 className="text-3xl font-bold text-white">Transaction Manager</h2>

            <div className="bg-gray-800 rounded-2xl border border-gray-700 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm text-gray-400">
                        <thead className="bg-gray-900 text-gray-200 uppercase font-bold text-xs">
                            <tr>
                                <th className="p-4">Date</th>
                                <th className="p-4">Type</th>
                                <th className="p-4">Amount</th>
                                <th className="p-4">Category</th>
                                <th className="p-4">Person</th>
                                <th className="p-4">Note/Desc</th>
                                <th className="p-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-700">
                            {transactions.map(tx => (
                                <tr key={tx.id} className="hover:bg-gray-700/50 transition-colors">
                                    {editingId === tx.id ? (
                                        <>
                                            <td className="p-4"><input type="date" value={editForm.date} onChange={e => setEditForm({ ...editForm, date: e.target.value })} className="bg-gray-600 text-white p-1 rounded w-full" /></td>
                                            <td className="p-4">{tx.type}</td>
                                            <td className="p-4"><input type="number" value={editForm.amount} onChange={e => setEditForm({ ...editForm, amount: e.target.value })} className="bg-gray-600 text-white p-1 rounded w-20" /></td>
                                            <td className="p-4">
                                                {tx.type === 'EXPENSE' ? (
                                                    <select value={editForm.category} onChange={e => setEditForm({ ...editForm, category: e.target.value })} className="bg-gray-600 text-white p-1 rounded w-full">
                                                        {(settings?.categoryList || ['Rent', 'Electricity', 'Grocery', 'Rice', 'Eggs', 'Dal', 'Masala', 'Vegetables', 'Gas', 'Custom']).map(c => <option key={c} value={c}>{c}</option>)}
                                                    </select>
                                                ) : '-'}
                                            </td>
                                            <td className="p-4">
                                                {tx.type === 'ADD_MONEY' ? (
                                                    <select
                                                        value={editForm.member}
                                                        onChange={e => setEditForm({ ...editForm, member: e.target.value })}
                                                        className="bg-gray-600 text-white p-1 rounded w-full"
                                                    >
                                                        {(settings?.memberList || ['SANUWAR HUSSAIN', 'NOOR ALAM', 'INAMUL HAQUE', 'ASRAFUL ALAM']).map(m => (
                                                            <option key={m} value={m}>{m}</option>
                                                        ))}
                                                    </select>
                                                ) : (
                                                    <select
                                                        value={editForm.paidBy}
                                                        onChange={e => setEditForm({ ...editForm, paidBy: e.target.value })}
                                                        className="bg-gray-600 text-white p-1 rounded w-full"
                                                    >
                                                        {(settings?.memberList || ['SANUWAR HUSSAIN', 'NOOR ALAM', 'INAMUL HAQUE', 'ASRAFUL ALAM']).map(m => (
                                                            <option key={m} value={m}>{m}</option>
                                                        ))}
                                                    </select>
                                                )}
                                            </td>
                                            <td className="p-4"><input type="text" value={editForm.note} onChange={e => setEditForm({ ...editForm, note: e.target.value })} className="bg-gray-600 text-white p-1 rounded w-full" /></td>
                                            <td className="p-4 text-right space-x-2">
                                                <button onClick={saveEdit} className="text-green-400 hover:text-green-300 font-bold">SAVE</button>
                                                <button onClick={cancelEdit} className="text-gray-400 hover:text-gray-300">CANCEL</button>
                                            </td>
                                        </>
                                    ) : (
                                        <>
                                            <td className="p-4 whitespace-nowrap">{tx.date}</td>
                                            <td className="p-4"><span className={`px-2 py-1 rounded text-xs font-bold ${tx.type === 'ADD_MONEY' ? 'bg-green-900 text-green-300' : 'bg-orange-900 text-orange-300'}`}>{tx.type}</span></td>
                                            <td className="p-4 font-mono font-bold text-white">₹{tx.amount}</td>
                                            <td className="p-4 text-sm text-gray-300">{tx.category || '-'}</td>
                                            <td className="p-4">{tx.type === 'ADD_MONEY' ? tx.member : tx.paidBy}</td>
                                            <td className="p-4 max-w-xs truncate">{tx.note || tx.description || '-'}</td>
                                            <td className="p-4 text-right space-x-3">
                                                <button onClick={() => startEdit(tx)} className="text-blue-400 hover:text-blue-300 font-bold text-xs">EDIT</button>
                                                <button onClick={() => adminDelete(tx.id)} className="text-red-400 hover:text-red-300 font-bold text-xs">DELETE</button>
                                            </td>
                                        </>
                                    )}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
