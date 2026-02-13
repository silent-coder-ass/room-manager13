import React, { useState, useEffect } from 'react';

const CreditMessage = () => {
    const [visible, setVisible] = useState(true);
    const [mounted, setMounted] = useState(true);

    useEffect(() => {
        // Disappear after 1 second
        const timer = setTimeout(() => {
            setVisible(false);
            // Unmount after fade out animation (500ms)
            setTimeout(() => setMounted(false), 500);
        }, 1000);

        return () => clearTimeout(timer);
    }, []);

    if (!mounted) return null;

    return (
        <div
            className={`fixed bottom-24 left-1/2 transform -translate-x-1/2 z-[60] 
            transition-all duration-500 ease-out pointer-events-none
            ${visible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-8 scale-95'}
            `}
        >
            <div className="bg-gradient-to-r from-violet-600 to-indigo-600 shadow-2xl rounded-full px-6 py-2 text-center ring-4 ring-white/30 backdrop-blur-md border border-white/20">
                <p className="text-[10px] text-white/80 font-medium tracking-widest uppercase mb-0.5">
                    Designed By
                </p>
                <p className="text-sm font-extrabold text-white tracking-wider drop-shadow-md">
                    SANUWAR HUSSAIN
                </p>
            </div>
        </div>
    );
};

export default CreditMessage;
