import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { RoomProvider, useRoom } from './context/RoomContext';
import Dashboard from './components/Dashboard';
import TransactionHistory from './components/TransactionHistory';
import AnalyticsView from './components/AnalyticsView';
import Schedule from './components/Schedule';
import Layout from './components/Layout';
import LoadingScreen from './components/LoadingScreen';
import EnterCode from './components/EnterCode';

import SiteLoader from './components/SiteLoader';
import CreditMessage from './components/CreditMessage';

// Admin Components
import AdminLogin from './components/admin/AdminLogin';
import AdminLayout from './components/admin/AdminLayout';
import AdminDashboard from './components/admin/AdminDashboard';
import AdminSettings from './components/admin/AdminSettings';
import AdminTransactions from './components/admin/AdminTransactions';
import AdminMembers from './components/admin/AdminMembers';
import AdminCategories from './components/admin/AdminCategories';

function AppContent() {
    const { loading } = useRoom();
    const [splashFinished, setSplashFinished] = useState(false);

    // Check if we are in admin route to skip splash
    const isAdminRoute = window.location.pathname.startsWith('/admin');

    // If admin, render immediately
    if (isAdminRoute) {
        return (
            <BrowserRouter>
                <Routes>
                    <Route path="/admin/login" element={<AdminLogin />} />
                    <Route path="/admin" element={<AdminLayout />}>
                        <Route index element={<AdminDashboard />} />
                        <Route path="dashboard" element={<AdminDashboard />} />
                        <Route path="settings" element={<AdminSettings />} />
                        <Route path="transactions" element={<AdminTransactions />} />
                        <Route path="members" element={<AdminMembers />} />
                        <Route path="categories" element={<AdminCategories />} />
                    </Route>
                </Routes>
            </BrowserRouter>
        );
    }

    return (
        <>
            {!splashFinished && (
                <SiteLoader onFinish={() => setSplashFinished(true)} />
            )}

            <div className={`transition-opacity duration-700 ease-in-out ${splashFinished ? 'opacity-100' : 'opacity-0'} ${!splashFinished ? 'h-0 overflow-hidden' : 'min-h-screen'}`}>
                {splashFinished && <CreditMessage />}
                {loading ? (
                    <LoadingScreen />
                ) : (
                    <BrowserRouter>
                        <Routes>
                            <Route path="/" element={<Layout />}>
                                <Route index element={<Dashboard />} />
                                <Route path="history" element={<TransactionHistory />} />
                                <Route path="analytics" element={<AnalyticsView />} />
                                <Route path="schedule" element={<Schedule />} />
                            </Route>
                        </Routes>
                    </BrowserRouter>
                )}
            </div>
        </>
    );
}

function App() {
    return (
        <RoomProvider>
            <AppContent />
        </RoomProvider>
    );
}

export default App;
