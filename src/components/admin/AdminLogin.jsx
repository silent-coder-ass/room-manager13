import React, { useState } from 'react';
import { useRoom } from '../../context/RoomContext';
import { useNavigate } from 'react-router-dom';

export default function AdminLogin() {
    const { settings, notify } = useRoom();
    const navigate = useNavigate();
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    if (!settings) {
        return <div className="min-h-screen bg-gray-900 flex items-center justify-center text-white">Loading System...</div>;
    }

    const handleLogin = (e) => {
        e.preventDefault();

        // Check against settings or hardcoded fallback
        const validUser = settings?.adminCredentials?.username || 'SANUWAR60000';
        const validPass = settings?.adminCredentials?.password || '9365511094';

        if (username === validUser && password === validPass) {
            sessionStorage.setItem('adminAuthenticated', 'true');
            notify('SUCCESS', 'Welcome Admin');
            navigate('/admin/dashboard');
        } else {
            setError('Invalid Credentials');
            notify('ERROR', 'Access Denied');
        }
    };

    return (
        <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4">
            <div className="bg-gray-800 p-8 rounded-2xl shadow-xl w-full max-w-sm border border-gray-700">
                <h2 className="text-2xl font-bold text-white mb-6 text-center tracking-wide">Admin Panel</h2>

                <form onSubmit={handleLogin} className="space-y-4">
                    <div>
                        <input
                            type="text"
                            placeholder="Username"
                            value={username}
                            onChange={e => setUsername(e.target.value)}
                            className="w-full p-3 bg-gray-700 text-white rounded-lg border border-gray-600 focus:border-blue-500 outline-none"
                        />
                    </div>
                    <div>
                        <input
                            type="password"
                            placeholder="Password"
                            value={password}
                            onChange={e => setPassword(e.target.value)}
                            className="w-full p-3 bg-gray-700 text-white rounded-lg border border-gray-600 focus:border-blue-500 outline-none"
                        />
                    </div>

                    {error && <p className="text-red-500 text-sm text-center">{error}</p>}

                    <button
                        type="submit"
                        className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-lg transition-colors shadow-lg"
                    >
                        Login
                    </button>
                </form>

                <div className="mt-6 text-center">
                    <button onClick={() => navigate('/')} className="text-gray-500 hover:text-white text-sm">
                        &larr; Return to Website
                    </button>
                </div>
            </div>
        </div>
    );
}
