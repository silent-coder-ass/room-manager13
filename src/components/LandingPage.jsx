import React, { useState } from 'react';

export default function LandingPage({ onEnterApp }) {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const scrollToSection = (id) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
            setIsMenuOpen(false);
        }
    };

    return (
        <div className="min-h-screen bg-white text-gray-900 font-sans selection:bg-green-100 selection:text-green-900">
            {/* Navbar */}
            <nav className="fixed top-0 left-0 right-0 bg-white/90 backdrop-blur-md z-50 border-b border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <div className="flex items-center gap-2">
                            <span className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-800">
                                RoomSync
                            </span>
                        </div>

                        {/* Desktop Links */}
                        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
                            <button onClick={() => scrollToSection('features')} className="hover:text-green-600 transition-colors">Features</button>
                            <button onClick={() => scrollToSection('analytics')} className="hover:text-green-600 transition-colors">Analytics</button>
                            <button onClick={() => scrollToSection('cooking')} className="hover:text-green-600 transition-colors">Cooking Schedule</button>
                        </div>

                        {/* CTA Buttons */}
                        <div className="hidden md:flex items-center gap-3">
                            <button onClick={onEnterApp} className="text-sm font-medium text-gray-600 hover:text-gray-900">
                                Login
                            </button>
                            <button
                                onClick={onEnterApp}
                                className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-full text-sm font-bold transition-all shadow-lg shadow-green-200"
                            >
                                Open App
                            </button>
                        </div>

                        {/* Mobile Menu Button */}
                        <button className="md:hidden text-gray-600" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}></path></svg>
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {isMenuOpen && (
                    <div className="md:hidden bg-white border-t border-gray-100 p-4 space-y-4 shadow-xl">
                        <button onClick={() => scrollToSection('features')} className="block w-full text-left font-medium text-gray-600">Features</button>
                        <button onClick={() => scrollToSection('analytics')} className="block w-full text-left font-medium text-gray-600">Analytics</button>
                        <button onClick={() => scrollToSection('cooking')} className="block w-full text-left font-medium text-gray-600">Cooking Schedule</button>
                        <div className="pt-4 border-t border-gray-100 flex flex-col gap-3">
                            <button onClick={onEnterApp} className="w-full bg-green-600 text-white py-3 rounded-lg font-bold">Open App</button>
                        </div>
                    </div>
                )}
            </nav>

            {/* Hero Section */}
            <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
                <div className="text-center max-w-3xl mx-auto mb-12">
                    <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 tracking-tight mb-6 leading-tight">
                        Smart Expense & <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-emerald-700">Cooking Scheduler</span>
                        <br /> for Shared Rooms
                    </h1>
                    <p className="text-xl text-gray-500 mb-8 max-w-2xl mx-auto">
                        Stop fighting over bills and cooking duties. RoomSync automates your shared living expenses and schedules in one simple, secure app.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button
                            onClick={onEnterApp}
                            className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-full text-lg font-bold transition-all shadow-xl shadow-green-200 hover:scale-105 active:scale-95"
                        >
                            Start Tracking Now
                        </button>
                        <button className="bg-white border border-gray-200 text-gray-700 hover:border-gray-300 px-8 py-4 rounded-full text-lg font-bold transition-all flex items-center justify-center gap-2">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                            Watch Demo
                        </button>
                    </div>
                </div>

                {/* Dashboard Screenshot Mockup */}
                <div className="relative mt-12 mx-auto max-w-5xl">
                    <div className="absolute inset-0 bg-gradient-to-tr from-green-100 to-emerald-50 rounded-3xl transform rotate-1 scale-105 opacity-50 blur-3xl"></div>
                    <div className="relative bg-gray-900 rounded-2xl shadow-2xl border border-gray-800 p-2 overflow-hidden">
                        {/* Mockup styling to resemble the actual app */}
                        <div className="bg-gray-900 rounded-xl overflow-hidden aspect-[16/9] flex items-center justify-center relative">
                            {/* Abstract representation of dashboard */}
                            <div className="absolute inset-0 p-8 grid grid-cols-12 gap-6 opacity-90">
                                {/* Sidebar */}
                                <div className="col-span-2 bg-gray-800 rounded-lg hidden md:block"></div>
                                {/* Main */}
                                <div className="col-span-12 md:col-span-10 space-y-6">
                                    {/* Top Bar */}
                                    <div className="h-16 bg-gray-800 rounded-lg w-full flex items-center px-4 justify-between">
                                        <div className="w-32 h-4 bg-gray-700 rounded"></div>
                                        <div className="flex gap-2">
                                            <div className="w-8 h-8 bg-green-600 rounded-full"></div>
                                            <div className="w-8 h-8 bg-gray-700 rounded-full"></div>
                                        </div>
                                    </div>
                                    {/* Stats Grid */}
                                    <div className="grid grid-cols-3 gap-4">
                                        <div className="h-32 bg-gray-800 rounded-lg border-l-4 border-green-500"></div>
                                        <div className="h-32 bg-gray-800 rounded-lg border-l-4 border-orange-500"></div>
                                        <div className="h-32 bg-gray-800 rounded-lg border-l-4 border-blue-500"></div>
                                    </div>
                                    {/* Chart & List */}
                                    <div className="grid grid-cols-2 gap-4 h-64">
                                        <div className="bg-gray-800 rounded-lg"></div>
                                        <div className="bg-gray-800 rounded-lg"></div>
                                    </div>
                                </div>
                            </div>
                            <div className="absolute z-10 text-white text-center">
                                <p className="text-2xl font-bold mb-2">Live Dashboard Preview</p>
                                <button onClick={onEnterApp} className="text-green-400 hover:underline">Click to Open Real App</button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Grid */}
            <section id="features" className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-gray-900">Everything You Need</h2>
                        <p className="text-gray-500 mt-2">Packed with features to make shared living effortless.</p>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
                        {[
                            { label: "Real-Time Sync", icon: "⚡" },
                            { label: "Expense Tracking", icon: "💸" },
                            { label: "Analytics Report", icon: "📊" },
                            { label: "Cooking Schedule", icon: "🍳" },
                            { label: "Export to PDF", icon: "📄" },
                            { label: "Secure Reset", icon: "🔒" },
                        ].map((feature, idx) => (
                            <div key={idx} className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow text-center group border border-gray-100">
                                <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">{feature.icon}</div>
                                <h3 className="font-bold text-gray-900 text-sm">{feature.label}</h3>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-gray-900">How It Works</h2>
                    </div>
                    <div className="grid md:grid-cols-4 gap-8">
                        {[
                            { title: "Add Expense", desc: "Log daily expenses instantly with category & payer details.", icon: "📝" },
                            { title: "Track Balance", desc: "See live breakdown of who owes what in real-time.", icon: "⚖️" },
                            { title: "Cooking Roster", desc: "Auto-assigned cooking duties that rotate fairly.", icon: "👨‍🍳" },
                            { title: "Settle Up", desc: "Export reports and reset data securely each month.", icon: "🤝" },
                        ].map((step, idx) => (
                            <div key={idx} className="text-center relative">
                                <div className="w-16 h-16 mx-auto bg-green-50 rounded-2xl flex items-center justify-center text-3xl mb-4 text-green-600 font-bold">
                                    {step.icon}
                                </div>
                                <h3 className="font-bold text-lg mb-2">{step.title}</h3>
                                <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
                                {idx !== 3 && <div className="hidden md:block absolute top-8 left-1/2 w-full h-0.5 bg-gray-100 -z-10 transform translate-x-1/2"></div>}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Analytics Teaser */}
            <section id="analytics" className="py-20 bg-gray-900 text-white overflow-hidden relative">
                <div className="absolute top-0 right-0 w-1/2 h-full bg-green-900/10 skew-x-12 transform translate-x-1/4"></div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col md:flex-row items-center gap-12">
                    <div className="md:w-1/2">
                        <h2 className="text-3xl md:text-4xl font-bold mb-6">Deep Insights into Spending</h2>
                        <ul className="space-y-4">
                            {[
                                "Visual Breakdown by Category (Food, Utilities, etc.)",
                                "Per-Member Contribution Charts",
                                "Monthly Expenditure Trends",
                                "Exportable Reports for Transparency"
                            ].map((item, i) => (
                                <li key={i} className="flex items-center gap-3">
                                    <div className="w-6 h-6 rounded-full bg-green-500/20 text-green-400 flex items-center justify-center text-xs">✓</div>
                                    <span className="text-gray-300">{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="md:w-1/2">
                        {/* Abstract Chart Visual */}
                        <div className="bg-gray-800 rounded-xl p-6 border border-gray-700 shadow-2xl">
                            <div className="flex justify-between items-end h-48 gap-4 px-4 pb-2 border-b border-gray-700">
                                <div className="w-1/5 bg-green-500/80 rounded-t-lg h-[60%]"></div>
                                <div className="w-1/5 bg-blue-500/80 rounded-t-lg h-[80%]"></div>
                                <div className="w-1/5 bg-purple-500/80 rounded-t-lg h-[40%]"></div>
                                <div className="w-1/5 bg-orange-500/80 rounded-t-lg h-[90%]"></div>
                            </div>
                            <div className="mt-4 flex justify-between text-xs text-gray-400">
                                <span>Grocery</span>
                                <span>Rent</span>
                                <span>Bills</span>
                                <span>Food</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24 bg-white text-center">
                <div className="max-w-4xl mx-auto px-4">
                    <h2 className="text-4xl font-bold text-gray-900 mb-6">Ready to Manage Your Room Efficiently?</h2>
                    <p className="text-xl text-gray-500 mb-10">Join the smartest way to track expenses and schedules.</p>
                    <button
                        onClick={onEnterApp}
                        className="bg-green-600 hover:bg-green-700 text-white px-10 py-4 rounded-full text-xl font-bold shadow-xl shadow-green-200 hover:-translate-y-1 transition-transform"
                    >
                        Open App Now
                    </button>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-gray-50 py-12 border-t border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="flex items-center gap-2">
                        <span className="text-xl font-bold text-gray-900">RoomSync</span>
                        <span className="text-xs text-gray-500 px-2 py-1 bg-gray-200 rounded">v1.0</span>
                    </div>
                    <div className="flex gap-8 text-sm text-gray-500">
                        <a href="#" className="hover:text-gray-900">Privacy Policy</a>
                        <a href="#" className="hover:text-gray-900">Terms of Service</a>
                        <a href="#" className="hover:text-gray-900">Contact Support</a>
                    </div>
                    <div className="text-sm text-gray-400">
                        &copy; 2025 RoomSync Project. All rights reserved.
                    </div>
                </div>
            </footer>
        </div>
    );
}
