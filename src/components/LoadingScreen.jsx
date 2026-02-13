import React from 'react';

const LoadingScreen = () => {
    return (
        <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center relative overflow-hidden">
            {/* Background Decoration */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-400 via-emerald-500 to-teal-600 animate-pulse"></div>

            <div className="relative z-10 flex flex-col items-center gap-6">
                {/* Logo / Icon Animation */}
                <div className="relative">
                    <div className="w-16 h-16 bg-white rounded-2xl shadow-xl flex items-center justify-center animate-bounce border border-gray-100">
                        <span className="text-3xl">🏠</span>
                    </div>
                    {/* Ripple Effect */}
                    <div className="absolute top-0 left-0 w-16 h-16 bg-green-400 rounded-2xl opacity-20 animate-ping"></div>
                </div>

                {/* Text Animation */}
                <div className="text-center space-y-2">
                    <h1 className="text-xl font-bold text-gray-800 tracking-tight animate-pulse">
                        Room Expense Manager
                    </h1>
                    <div className="flex items-center gap-2 justify-center">
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-bounce delay-75"></div>
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-bounce delay-150"></div>
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-bounce delay-300"></div>
                    </div>
                </div>
            </div>

            {/* Subtext */}
            <div className="absolute bottom-10 text-xs text-gray-400 font-medium tracking-wide animate-pulse">
                Syncing Data...
            </div>
        </div>
    );
};

export default LoadingScreen;
