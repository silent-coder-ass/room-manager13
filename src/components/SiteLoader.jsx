import React, { useState, useEffect, useRef, useCallback } from 'react';

const SiteLoader = ({ onFinish }) => {
    const [isFading, setIsFading] = useState(false);

    // DOM refs — update directly, no React re-renders during animation
    const sanuRef = useRef(null);
    const warRef = useRef(null);
    const counterRef = useRef(null);
    const percentRef = useRef(null);
    const barRef = useRef(null);
    const glow1Ref = useRef(null);
    const glow2Ref = useRef(null);
    const mergeGlowRef = useRef(null);

    useEffect(() => {
        let startTimestamp = null;
        const duration = 1800;

        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const elapsed = timestamp - startTimestamp;
            const rawProgress = Math.min(elapsed / duration, 1);

            // easeOutExpo
            const easeProgress = rawProgress === 1 ? 1 : 1 - Math.pow(2, -10 * rawProgress);
            const progress = easeProgress * 100;
            const slideAmount = 100 - progress;
            const isNearEnd = progress > 88;
            const displayProgress = Math.floor(progress);

            // Update DOM directly — zero React re-renders
            if (sanuRef.current) {
                sanuRef.current.style.transform = `translateX(calc(-${slideAmount}vw))`;
                sanuRef.current.style.filter = isNearEnd ? 'drop-shadow(0 0 20px rgba(52, 211, 153, 0.5))' : 'none';
            }
            if (warRef.current) {
                warRef.current.style.transform = `translateX(calc(${slideAmount}vw))`;
                warRef.current.style.filter = isNearEnd ? 'drop-shadow(0 0 20px rgba(139, 92, 246, 0.5))' : 'none';
            }
            if (counterRef.current) {
                counterRef.current.textContent = displayProgress;
                counterRef.current.parentElement.style.opacity = progress > 2 ? '1' : '0';
                counterRef.current.parentElement.style.transform = `scale(${isNearEnd ? 1.1 : 1})`;
                counterRef.current.parentElement.style.background = isNearEnd
                    ? 'linear-gradient(180deg, #fde047, #facc15)'
                    : 'linear-gradient(180deg, #eab308, #ca8a04)';
                counterRef.current.parentElement.style.WebkitBackgroundClip = 'text';
                counterRef.current.parentElement.style.backgroundClip = 'text';
            }
            if (barRef.current) {
                barRef.current.style.width = `${progress}%`;
            }
            if (glow1Ref.current) {
                glow1Ref.current.style.transform = `scale(${0.8 + progress * 0.004})`;
            }
            if (glow2Ref.current) {
                glow2Ref.current.style.transform = `scale(${0.8 + progress * 0.004})`;
            }
            if (mergeGlowRef.current) {
                mergeGlowRef.current.style.opacity = isNearEnd ? '0.7' : '0';
            }

            if (rawProgress < 1) {
                window.requestAnimationFrame(step);
            } else {
                // Ensure final state
                if (counterRef.current) counterRef.current.textContent = '100';
                setTimeout(() => {
                    setIsFading(true);
                    setTimeout(onFinish, 500);
                }, 300);
            }
        };

        window.requestAnimationFrame(step);
    }, []);

    return (
        <div
            className={`fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden
                transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]
                ${isFading ? 'opacity-0 scale-105 pointer-events-none' : 'opacity-100 scale-100'}`}
            style={{
                background: 'radial-gradient(ellipse at center, #111827 0%, #000000 100%)',
            }}
        >
            {/* Ambient background glows */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div
                    ref={glow1Ref}
                    className="absolute rounded-full blur-3xl"
                    style={{
                        width: '300px', height: '300px',
                        top: '30%', left: '20%',
                        background: 'rgba(52, 211, 153, 0.06)',
                        transform: 'scale(0.8)',
                        transition: 'transform 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                    }}
                />
                <div
                    ref={glow2Ref}
                    className="absolute rounded-full blur-3xl"
                    style={{
                        width: '350px', height: '350px',
                        bottom: '25%', right: '15%',
                        background: 'rgba(139, 92, 246, 0.06)',
                        transform: 'scale(0.8)',
                        transition: 'transform 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                    }}
                />
            </div>

            {/* ═══ Main Content ═══ */}
            <div className="relative flex flex-col items-center">

                {/* Text Row: SANU ←→ WAR */}
                <div className="flex items-center justify-center overflow-visible">
                    {/* SANU — slides from off-screen left */}
                    <span
                        ref={sanuRef}
                        className="text-5xl sm:text-7xl md:text-8xl font-black tracking-tighter select-none"
                        style={{
                            background: 'linear-gradient(135deg, #34d399, #06b6d4, #3b82f6)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backgroundClip: 'text',
                            transform: 'translateX(-100vw)',
                            willChange: 'transform',
                            transition: 'filter 0.5s ease',
                        }}
                    >
                        SANU
                    </span>

                    {/* WAR — slides from off-screen right */}
                    <span
                        ref={warRef}
                        className="text-5xl sm:text-7xl md:text-8xl font-black tracking-tighter select-none"
                        style={{
                            background: 'linear-gradient(135deg, #8b5cf6, #ec4899, #f97316)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backgroundClip: 'text',
                            transform: 'translateX(100vw)',
                            willChange: 'transform',
                            transition: 'filter 0.5s ease',
                        }}
                    >
                        WAR
                    </span>
                </div>

                {/* Counter BELOW the text */}
                <div className="mt-4 sm:mt-5 flex flex-col items-center">
                    <span
                        className="text-3xl sm:text-4xl md:text-5xl font-black tabular-nums select-none"
                        style={{
                            background: 'linear-gradient(180deg, #eab308, #ca8a04)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backgroundClip: 'text',
                            transition: 'transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.3s ease',
                            opacity: 0,
                        }}
                    >
                        <span ref={counterRef}>0</span><span className="text-xl sm:text-2xl md:text-3xl">%</span>
                    </span>
                </div>

                {/* Merge glow flash — appears when text meets */}
                <div
                    ref={mergeGlowRef}
                    className="absolute top-0 left-1/2 -translate-x-1/2 pointer-events-none"
                    style={{
                        opacity: 0,
                        transition: 'opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
                    }}
                >
                    <div className="w-[2px] h-16 sm:h-20 md:h-24 bg-gradient-to-b from-transparent via-white/40 to-transparent rounded-full blur-[1px]" />
                </div>
            </div>

            {/* Bottom progress bar */}
            <div className="absolute bottom-16 sm:bottom-20 left-1/2 -translate-x-1/2 w-52 sm:w-64">
                <div className="h-[2px] sm:h-[3px] bg-white/8 rounded-full overflow-hidden">
                    <div
                        ref={barRef}
                        className="h-full rounded-full"
                        style={{
                            width: '0%',
                            background: 'linear-gradient(90deg, #34d399, #06b6d4, #8b5cf6)',
                            willChange: 'width',
                        }}
                    />
                </div>
                <p className="text-center mt-3 text-[9px] sm:text-[11px] font-bold tracking-[0.3em] uppercase text-gray-600 select-none">
                    Loading
                </p>
            </div>
        </div>
    );
};

export default SiteLoader;
