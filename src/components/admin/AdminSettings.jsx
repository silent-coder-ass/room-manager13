import React, { useState, useEffect } from 'react';
import { useRoom } from '../../context/RoomContext';
import { db } from '../../firebase';
import { doc, setDoc } from 'firebase/firestore';

export default function AdminSettings() {
    const { settings, resetData, notify } = useRoom();
    const [formData, setFormData] = useState({
        siteTitle: '',
        adminUsername: '',
        adminPassword: '',
        resetCode: '',
        deleteCode: '',
        syncCode: '',
        analytics: true,
        history: true,
        schedule: true
    });

    const [initialized, setInitialized] = useState(false);

    useEffect(() => {
        if (settings && !initialized) {
            setFormData({
                siteTitle: settings.siteTitle || 'Room Expense Manager',
                adminUsername: settings.adminCredentials?.username || 'SANUWAR60000',
                adminPassword: settings.adminCredentials?.password || '9365511094',
                resetCode: settings.securityCodes?.resetData || 'HUSSAIN456',
                deleteCode: settings.securityCodes?.deleteTx || '6000040312',
                syncCode: settings.securityCodes?.dataSync || '6000040312',
                analytics: settings.features?.analytics ?? true,
                history: settings.features?.history ?? true,
                schedule: settings.features?.schedule ?? true
            });
            setInitialized(true);
        }
    }, [settings, initialized]);

    const handleSave = async (e) => {
        e.preventDefault();
        try {
            await setDoc(doc(db, 'settings', 'config'), {
                siteTitle: formData.siteTitle,
                adminCredentials: {
                    username: formData.adminUsername,
                    password: formData.adminPassword
                },
                securityCodes: {
                    resetData: formData.resetCode,
                    deleteTx: formData.deleteCode,
                    dataSync: formData.syncCode
                },
                features: {
                    analytics: formData.analytics,
                    history: formData.history,
                    schedule: formData.schedule
                }
            }, { merge: true });
            notify('SUCCESS', 'System Settings Updated');
        } catch (err) {
            console.error(err);
            notify('ERROR', 'Failed to Update Settings');
        }
    };

    const handleFactoryReset = async () => {
        if (window.confirm("CRITICAL WARNING: This will WIPE ALL DATA immediately. Are you absolutely sure?")) {
            // Admin bypasses code check? No, let's use the code we just set or fallback
            // But this is admin panel. Admin has POWER.
            // We can call resetData but it asks for code.
            // We'll trust admin knows the code or we change resetData to accept a bypass flag?
            // RoomContext: resetData(code)
            // Let's prompt.
            const code = prompt("Enter RESET CODE to confirm destruction:");
            if (code) {
                await resetData(code);
            }
        }
    };

    return (
        <div className="max-w-4xl space-y-8">
            <h2 className="text-3xl font-bold text-white">System Settings</h2>

            {!settings ? (
                <div className="text-white text-center py-10">Loading Settings...</div>
            ) : (

                <form onSubmit={handleSave} className="space-y-8">
                    {/* General UI */}
                    <div className="bg-gray-800 p-6 rounded-2xl border border-gray-700">
                        <h3 className="text-xl font-bold text-blue-400 mb-4 border-b border-gray-700 pb-2">General & UI</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-gray-400 text-sm mb-1">Site Title</label>
                                <input
                                    type="text"
                                    value={formData.siteTitle}
                                    onChange={e => setFormData({ ...formData, siteTitle: e.target.value })}
                                    className="w-full bg-gray-700 text-white p-2 rounded border border-gray-600 outline-none focus:border-blue-500"
                                />
                            </div>
                        </div>
                        <div className="flex gap-4 mt-6">
                            {['analytics', 'history', 'schedule'].map(feat => (
                                <label key={feat} className="flex items-center gap-2 cursor-pointer bg-gray-700 px-4 py-2 rounded-lg hover:bg-gray-600">
                                    <input
                                        type="checkbox"
                                        checked={formData[feat]}
                                        onChange={e => setFormData({ ...formData, [feat]: e.target.checked })}
                                        className="accent-blue-500 w-5 h-5 bg-gray-900 border-gray-600 rounded focus:ring-blue-500"
                                    />
                                    <span className="text-white capitalize font-medium">{feat} Feature</span>
                                </label>
                            ))}
                        </div>
                    </div>

                    {/* Security */}
                    <div className="bg-gray-800 p-6 rounded-2xl border border-gray-700">
                        <h3 className="text-xl font-bold text-red-400 mb-4 border-b border-gray-700 pb-2">Security Codes</h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div>
                                <label className="block text-gray-400 text-sm mb-1">Data Reset Code</label>
                                <input
                                    type="text"
                                    value={formData.resetCode}
                                    onChange={e => setFormData({ ...formData, resetCode: e.target.value })}
                                    className="w-full bg-gray-700 text-white p-2 rounded border border-gray-600 outline-none focus:border-red-500 font-mono"
                                />
                            </div>
                            <div>
                                <label className="block text-gray-400 text-sm mb-1">Delete Transaction Code</label>
                                <input
                                    type="text"
                                    value={formData.deleteCode}
                                    onChange={e => setFormData({ ...formData, deleteCode: e.target.value })}
                                    className="w-full bg-gray-700 text-white p-2 rounded border border-gray-600 outline-none focus:border-red-500 font-mono"
                                />
                            </div>
                            <div>
                                <label className="block text-gray-400 text-sm mb-1">Data Sync Code</label>
                                <input
                                    type="text"
                                    value={formData.syncCode}
                                    onChange={e => setFormData({ ...formData, syncCode: e.target.value })}
                                    className="w-full bg-gray-700 text-white p-2 rounded border border-gray-600 outline-none focus:border-red-500 font-mono"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Admin Auth */}
                    <div className="bg-gray-800 p-6 rounded-2xl border border-gray-700">
                        <h3 className="text-xl font-bold text-purple-400 mb-4 border-b border-gray-700 pb-2">Admin Credentials</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-gray-400 text-sm mb-1">Admin Username</label>
                                <input
                                    type="text"
                                    value={formData.adminUsername}
                                    onChange={e => setFormData({ ...formData, adminUsername: e.target.value })}
                                    className="w-full bg-gray-700 text-white p-2 rounded border border-gray-600 outline-none focus:border-purple-500"
                                />
                            </div>
                            <div>
                                <label className="block text-gray-400 text-sm mb-1">Admin Password</label>
                                <input
                                    type="text"
                                    value={formData.adminPassword}
                                    onChange={e => setFormData({ ...formData, adminPassword: e.target.value })}
                                    className="w-full bg-gray-700 text-white p-2 rounded border border-gray-600 outline-none focus:border-purple-500"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="flex gap-6">
                        <button type="submit" className="flex-1 py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl shadow-lg shadow-blue-900/50 transition-all">
                            SAVE ALL SETTINGS
                        </button>
                        <button type="button" onClick={handleFactoryReset} className="px-8 py-4 bg-red-900/50 text-red-400 border border-red-800 hover:bg-red-800 hover:text-white font-bold rounded-xl transition-all">
                            FACTORY RESET
                        </button>
                    </div>
                </form>
            )}
        </div>
    );
}
