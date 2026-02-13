import React, { useEffect, useState } from 'react';
import { useRoom } from '../context/RoomContext';

export default function NoticeBanner() {
    const { notices } = useRoom();
    const [currentIndex, setCurrentIndex] = useState(0);
    const [visible, setVisible] = useState(true);

    // Filter active notices
    const activeNotices = notices.filter(n => n.active);

    useEffect(() => {
        if (activeNotices.length > 0) {
            setVisible(true);
            const timer = setInterval(() => {
                setCurrentIndex(prev => (prev + 1) % activeNotices.length);
            }, 5000); // Rotate every 5 seconds
            return () => clearInterval(timer);
        } else {
            setVisible(false);
        }
    }, [activeNotices.length]);

    if (!visible || activeNotices.length === 0) return null;

    const currentNotice = activeNotices[currentIndex];
    const isWarning = currentNotice.type === 'WARNING';
    const isSuccess = currentNotice.type === 'SUCCESS';

    return (
        <div className={`
            relative px-4 py-3 text-sm font-medium text-center shadow-md transition-colors duration-500
            ${isWarning ? 'bg-orange-100 text-orange-800 border-b border-orange-200' :
                isSuccess ? 'bg-green-100 text-green-800 border-b border-green-200' :
                    'bg-blue-100 text-blue-800 border-b border-blue-200'}
        `}>
            <div className="container mx-auto flex items-center justify-center gap-2">
                <span className="text-lg">
                    {isWarning ? '⚠️' : isSuccess ? '🎉' : '📢'}
                </span>
                <p className="flex-1 truncate md:overflow-visible md:whitespace-normal">
                    {currentNotice.text}
                </p>
                {activeNotices.length > 1 && (
                    <span className="text-xs opacity-60 bg-black/10 px-2 py-0.5 rounded-full ml-2">
                        {currentIndex + 1}/{activeNotices.length}
                    </span>
                )}
            </div>


        </div>
    );
}
