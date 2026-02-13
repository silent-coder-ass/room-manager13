import React, { useEffect } from 'react';
import { Outlet, useNavigate, useLocation, NavLink } from 'react-router-dom';
import { useRoom } from '../../context/RoomContext';
import Toast from '../Toast';

export default function AdminLayout() {
    const navigate = useNavigate();
    const location = useLocation();
    const { settings, notification, setNotification } = useRoom();

    useEffect(() => {
        const isAuth = sessionStorage.getItem('adminAuthenticated');
        if (!isAuth) {
            navigate('/admin/login');
        }
    }, [location, navigate]);

    const handleLogout = () => {
        sessionStorage.removeItem('adminAuthenticated');
        navigate('/admin/login');
    };

    return (
        <div className="min-h-screen bg-gray-900 text-white flex">
            {/* Sidebar */}
            <aside className="w-64 bg-gray-800 border-r border-gray-700 flex flex-col fixed h-full z-20 overflow-y-auto">
                <div className="p-6 border-b border-gray-700">
                    <h1 className="text-xl font-bold tracking-wider text-blue-400">ADMIN CONTROL</h1>
                    <p className="text-xs text-gray-400 mt-1">v2.0 System Master</p>
                </div>

                <nav className="flex-1 p-4 space-y-2">
                    <NavLink to="/admin/dashboard" className={({ isActive }) => `block px-4 py-3 rounded-lg transition-colors font-medium ${isActive ? 'bg-blue-600 text-white' : 'text-gray-400 hover:bg-gray-700 hover:text-white'}`}>
                        Dashboard
                    </NavLink>
                    <NavLink to="/admin/transactions" className={({ isActive }) => `block px-4 py-3 rounded-lg transition-colors font-medium ${isActive ? 'bg-blue-600 text-white' : 'text-gray-400 hover:bg-gray-700 hover:text-white'}`}>
                        Transactions Manager
                    </NavLink>
                    <NavLink to="/admin/members" className={({ isActive }) => `block px-4 py-3 rounded-lg transition-colors font-medium ${isActive ? 'bg-blue-600 text-white' : 'text-gray-400 hover:bg-gray-700 hover:text-white'}`}>
                        Members & Roster
                    </NavLink>
                    <NavLink to="/admin/categories" className={({ isActive }) => `block px-4 py-3 rounded-lg transition-colors font-medium ${isActive ? 'bg-blue-600 text-white' : 'text-gray-400 hover:bg-gray-700 hover:text-white'}`}>
                        Expense Categories
                    </NavLink>
                    <NavLink to="/admin/settings" className={({ isActive }) => `block px-4 py-3 rounded-lg transition-colors font-medium ${isActive ? 'bg-blue-600 text-white' : 'text-gray-400 hover:bg-gray-700 hover:text-white'}`}>
                        System Settings
                    </NavLink>
                </nav>

                <div className="p-4 border-t border-gray-700">
                    <button
                        onClick={handleLogout}
                        className="w-full py-2 bg-red-600/20 text-red-400 border border-red-600/50 rounded-lg hover:bg-red-600 hover:text-white transition-all font-bold"
                    >
                        Logout
                    </button>
                    <button
                        onClick={() => navigate('/')}
                        className="w-full mt-2 py-2 text-gray-500 hover:text-white text-xs text-center"
                    >
                        View Live Site
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 ml-64 p-8 overflow-y-auto h-screen">
                <Outlet />
            </main>

            <Toast
                notification={notification}
                onClose={() => setNotification(null)}
            />
        </div>
    );
}
