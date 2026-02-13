import React, { useEffect, useState } from 'react';

export default function Toast({ notification, onClose }) {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        if (notification) {
            setVisible(true);
            const timer = setTimeout(() => {
                setVisible(false);
                setTimeout(onClose, 300); // Wait for fade out animation
            }, 1500);
            return () => clearTimeout(timer);
        }
    }, [notification, onClose]);

    if (!notification && !visible) return null;

    const isSuccess = notification?.type === 'SUCCESS';

    return (
        <div
            className={`fixed top-4 left-1/2 transform -translate-x-1/2 z-[100] transition-all duration-300 ease-out 
                ${visible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 -translate-y-4 scale-95'}
            `}
        >
            <div className={`
                flex items-center gap-3 px-6 py-3 rounded-full shadow-2xl border 
                ${isSuccess
                    ? 'bg-white border-green-100 text-green-800'
                    : 'bg-white border-red-100 text-red-800'
                }
            `}>
                <div className={`
                    w-8 h-8 rounded-full flex items-center justify-center text-lg font-bold
                    ${isSuccess ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}
                `}>
                    {isSuccess ? '✓' : '✕'}
                </div>
                <div className="flex flex-col">
                    <span className="font-bold text-sm">
                        {isSuccess ? 'Success' : 'Error'}
                    </span>
                    <span className="text-xs font-medium opacity-90">
                        {notification?.message}
                    </span>
                </div>
            </div>
        </div>
    );
}
