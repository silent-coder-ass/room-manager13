import React, { useState } from 'react';
import { useRoom } from '../../context/RoomContext';

export default function AdminMembers() {
    const { settings, addMember, deleteMember } = useRoom();
    const [newMember, setNewMember] = useState('');

    const members = settings?.memberList || ['SANUWAR HUSSAIN', 'NOOR ALAM', 'INAMUL HAQUE', 'ASRAFUL ALAM'];

    const handleAdd = async (e) => {
        e.preventDefault();
        if (!newMember.trim()) return;
        const success = await addMember(newMember.trim().toUpperCase());
        if (success) setNewMember('');
    };

    const handleDelete = async (member) => {
        if (window.confirm(`CRITICAL: Removing member "${member}"? \n\nThis will remove them from the selection list. \nTheir past transactions will REMAIN in history but might show display issues if logic depends strictly on the list. \n\nAre you sure?`)) {
            await deleteMember(member);
        }
    };

    return (
        <div className="space-y-6">
            <h2 className="text-3xl font-bold text-white">Member Management</h2>

            <div className="bg-gray-800 p-6 rounded-2xl border border-gray-700">
                <div className="flex items-start justify-between mb-6">
                    <div>
                        <h3 className="text-xl font-bold text-purple-400">Room Members</h3>
                        <p className="text-gray-400 text-sm mt-1">Manage who lives in the room and shares expenses.</p>
                    </div>
                    <form onSubmit={handleAdd} className="flex gap-2">
                        <input
                            type="text"
                            value={newMember}
                            onChange={e => setNewMember(e.target.value)}
                            placeholder="New Member Name"
                            className="bg-gray-700 text-white p-2 px-4 rounded-xl border border-gray-600 focus:border-purple-500 outline-none w-64"
                        />
                        <button type="submit" className="bg-purple-600 hover:bg-purple-500 text-white px-4 py-2 rounded-xl font-bold transition-colors shadow-lg shadow-purple-900/40">
                            + Add Member
                        </button>
                    </form>
                </div>

                <div className="space-y-3">
                    {members.map((m, i) => (
                        <div key={m} className="bg-gray-700/50 p-4 rounded-xl flex justify-between items-center border border-gray-600 hover:bg-gray-700 transition-colors">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center text-white font-bold text-lg shadow-md">
                                    {m.charAt(0)}
                                </div>
                                <div>
                                    <p className="text-white font-bold text-lg">{m}</p>
                                    <p className="text-xs text-gray-400">Member ID: {i + 1}</p>
                                </div>
                            </div>
                            <button
                                onClick={() => handleDelete(m)}
                                className="bg-red-500/10 text-red-400 border border-red-500/50 px-3 py-1.5 rounded-lg text-sm font-bold hover:bg-red-500 hover:text-white transition-all"
                            >
                                Remove
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
