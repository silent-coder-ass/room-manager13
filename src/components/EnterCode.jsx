import React, { useState } from 'react';
import { useRoom } from '../context/RoomContext';

export default function EnterCode() {
    const { login } = useRoom();
    const [code, setCode] = useState('');
    const [error, setError] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (login(code)) {
            setError(false);
        } else {
            setError(true);
            setCode('');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white p-4">
            <div className="w-full max-w-sm bg-gray-800 p-8 rounded-lg shadow-xl border border-gray-700">
                <h2 className="text-2xl font-bold mb-6 text-center text-blue-400">Room Manager</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium mb-1 text-gray-300">Access Code</label>
                        <input
                            type="password"
                            value={code}
                            onChange={(e) => setCode(e.target.value)}
                            className="w-full p-3 bg-gray-700 rounded border border-gray-600 focus:border-blue-500 focus:outline-none text-white text-center tracking-widest text-xl"
                            placeholder="Enter 5-digit code"
                            autoFocus
                        />
                    </div>
                    {error && <p className="text-red-500 text-sm text-center">Incorrect code. Try again.</p>}
                    <button
                        type="submit"
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded font-semibold transition-colors"
                    >
                        Enter App
                    </button>
                </form>
            </div>
        </div>
    );
}
