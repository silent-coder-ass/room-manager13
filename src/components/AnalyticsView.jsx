import React, { useMemo } from 'react';
import { useRoom } from '../context/RoomContext';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title, PointElement, LineElement, Filler } from 'chart.js';
import { Doughnut, Line } from 'react-chartjs-2';
import { useNavigate } from 'react-router-dom';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title, PointElement, LineElement, Filler);

export default function AnalyticsView() {
    const navigate = useNavigate();
    const onBack = () => navigate(-1);
    const { transactions, totalExpense, loading, settings } = useRoom();

    const analyticsData = useMemo(() => {
        if (!transactions.length) return null;

        const categoryStats = {};

        // --- Line Graph Data Preparation ---
        // 1. Sort transactions by date ascending
        const sortedTxs = [...transactions].sort((a, b) => {
            const dateA = new Date(a.date || a.createdAt);
            const dateB = new Date(b.date || b.createdAt);
            return dateA - dateB;
        });

        // 2. Calculate Cumulative Totals
        let cumulativeAdded = 0;
        let cumulativeExpense = 0;
        const timeSeriesData = [];

        sortedTxs.forEach(tx => {
            const dateObj = new Date(tx.date || tx.createdAt);
            // Format Date: "DD MMM" (e.g., "12 Feb")
            const dateLabel = dateObj.toLocaleDateString('en-GB', { day: '2-digit', month: 'short' });

            if (tx.type === 'ADD_MONEY') {
                cumulativeAdded += Number(tx.amount);
            } else if (tx.type === 'EXPENSE') {
                cumulativeExpense += Number(tx.amount);

                // Category Logic matching previous
                const cat = tx.category || 'Uncategorized';
                categoryStats[cat] = (categoryStats[cat] || 0) + Number(tx.amount);
            }

            // Push point for this transaction's end state
            // Check if last point has same date label to avoid overcrowding
            const lastPoint = timeSeriesData[timeSeriesData.length - 1];
            if (lastPoint && lastPoint.date === dateLabel) {
                lastPoint.added = cumulativeAdded;
                lastPoint.expense = cumulativeExpense;
            } else {
                timeSeriesData.push({
                    date: dateLabel,
                    added: cumulativeAdded,
                    expense: cumulativeExpense
                });
            }
        });

        return { categoryStats, timeSeriesData };
    }, [transactions]);

    if (loading) return <div className="text-gray-500 text-center mt-10">Loading Data...</div>;

    // Chart Data Preparation
    const categoryLabels = Object.keys(analyticsData?.categoryStats || {});
    const categoryValues = Object.values(analyticsData?.categoryStats || {});

    const doughnutData = {
        labels: categoryLabels,
        datasets: [
            {
                data: categoryValues,
                backgroundColor: [
                    '#10B981', '#3B82F6', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899',
                    '#6B7280', '#14B8A6', '#F97316', '#6366F1'
                ],
                borderWidth: 0,
            },
        ],
    };

    // Line Graph Data
    const lineData = {
        labels: analyticsData?.timeSeriesData.map(d => d.date) || [],
        datasets: [
            {
                label: 'Total Collected',
                data: analyticsData?.timeSeriesData.map(d => d.added) || [],
                borderColor: '#10B981', // Green
                backgroundColor: 'rgba(16, 185, 129, 0.1)',
                fill: true,
                tension: 0.4, // Smooth curve
                pointRadius: 3,
                pointBackgroundColor: '#10B981',
            },
            {
                label: 'Total Expenses',
                data: analyticsData?.timeSeriesData.map(d => d.expense) || [],
                borderColor: '#EF4444', // Red
                backgroundColor: 'rgba(239, 68, 68, 0.1)',
                fill: true,
                tension: 0.4,
                pointRadius: 3,
                pointBackgroundColor: '#EF4444',
            }
        ]
    };

    const chartOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'bottom',
                labels: { color: '#374151', boxWidth: 10, padding: 20, font: { family: 'sans-serif', size: 11 } },
            },
            title: { display: false }
        },
    };

    const lineOptions = {
        responsive: true,
        maintainAspectRatio: false,
        interaction: {
            mode: 'index',
            intersect: false,
        },
        plugins: {
            legend: {
                position: 'top',
                align: 'end',
                labels: { boxWidth: 8, usePointStyle: true, font: { size: 10, family: 'sans-serif' } }
            },
            tooltip: {
                backgroundColor: 'rgba(255, 255, 255, 0.9)',
                titleColor: '#111827',
                bodyColor: '#4B5563',
                borderColor: '#E5E7EB',
                borderWidth: 1,
                padding: 10,
                displayColors: true,
                boxPadding: 4,
                titleFont: { size: 13, weight: 'bold' },
                bodyFont: { size: 12 }
            }
        },
        scales: {
            x: {
                grid: { display: false },
                ticks: {
                    color: '#9CA3AF',
                    font: { size: 10 },
                    maxRotation: 0,
                    autoSkip: true,
                    maxTicksLimit: 6
                }
            },
            y: {
                grid: { color: '#F3F4F6' },
                ticks: {
                    color: '#9CA3AF',
                    font: { size: 10 },
                    callback: (val) => `₹${val}`
                },
                beginAtZero: true
            }
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 pb-20 font-sans">
            <nav className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-gray-200 px-4 py-4 flex items-center justify-between shadow-sm">
                <button
                    onClick={onBack}
                    className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors bg-gray-100 hover:bg-gray-200 px-3 py-1.5 rounded-full text-sm font-medium"
                >
                    &larr; Back
                </button>
                <h2 className="text-lg font-bold text-gray-900">Analytics</h2>
                <div className="w-16"></div> {/* Spacer balance */}
            </nav>

            <div className="max-w-3xl mx-auto p-4 space-y-6">
                {/* Comparison Graph */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <h3 className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-2 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-green-500"></span> Collection vs
                        <span className="w-2 h-2 rounded-full bg-red-500 ml-1"></span> Expense
                    </h3>
                    <div className="h-64">
                        <Line data={lineData} options={lineOptions} />
                    </div>
                </div>

                {/* Category Breakdown */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <h3 className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-6 text-center">Category Breakdown</h3>
                    {totalExpense > 0 ? (
                        <div className="h-64 flex justify-center">
                            <Doughnut data={doughnutData} options={chartOptions} />
                        </div>
                    ) : (
                        <p className="text-gray-400 text-center py-10 italic">No expenses recorded yet.</p>
                    )}
                </div>

                {/* Stats List */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <h3 className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-4">Detailed Breakdown</h3>
                    <div className="space-y-3">
                        {categoryLabels.map((cat, i) => (
                            <div key={cat} className="flex justify-between items-center text-sm border-b border-gray-100 pb-2 last:border-0 hover:bg-gray-50 p-2 rounded-lg transition-colors">
                                <div className="flex items-center gap-3">
                                    <span className="w-3 h-3 rounded-full shadow-sm" style={{ backgroundColor: doughnutData.datasets[0].backgroundColor[i] }}></span>
                                    <span className="text-gray-700 font-medium">{cat}</span>
                                </div>
                                <span className="text-gray-900 font-bold font-mono">
                                    ₹{categoryValues[i]} <span className="text-gray-400 text-xs font-normal ml-1">({((categoryValues[i] / totalExpense) * 100).toFixed(1)}%)</span>
                                </span>
                            </div>
                        ))}
                        {categoryLabels.length === 0 && <p className="text-gray-400 text-center italic text-sm">No categories to display.</p>}
                    </div>
                </div>
            </div>
        </div>
    );
}
