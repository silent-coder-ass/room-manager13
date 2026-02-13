import React, { useState, useEffect, useRef } from 'react';

export default function CountUp({ end, duration = 2000, prefix = '', suffix = '' }) {
    const [count, setCount] = useState(0);
    const prevEndRef = useRef(0);
    const hasAnimatedOnce = useRef(false);

    useEffect(() => {
        const startValue = hasAnimatedOnce.current ? prevEndRef.current : 0;
        prevEndRef.current = end;
        hasAnimatedOnce.current = true;

        let startTime = null;
        let animFrame;

        const animate = (timestamp) => {
            if (!startTime) startTime = timestamp;
            const progress = timestamp - startTime;
            const percentage = Math.min(progress / duration, 1);

            // Easing function: easeOutQuart
            const easeOutQuart = 1 - Math.pow(1 - percentage, 4);

            const currentCount = Math.floor(easeOutQuart * (end - startValue) + startValue);
            setCount(currentCount);

            if (progress < duration) {
                animFrame = requestAnimationFrame(animate);
            } else {
                setCount(end); // Ensure exact end value
            }
        };

        // Calculate delay to ensure we start at ~4100ms absolute time
        // regardless of when this component/data loaded.
        const now = performance.now();
        const targetTime = 4100; // 1.5s after loader (2600ms)
        const timeUntilTarget = Math.max(0, targetTime - now);

        // Only apply the big delay if we haven't animated yet AND we are early
        const delay = (startValue === 0 && end !== 0 && timeUntilTarget > 0) ? timeUntilTarget : 50;

        const timer = setTimeout(() => {
            animFrame = requestAnimationFrame(animate);
        }, delay);

        return () => {
            clearTimeout(timer);
            if (animFrame) cancelAnimationFrame(animFrame);
        };
    }, [end, duration]);

    return (
        <span>
            {prefix}{count}{suffix}
        </span>
    );
}

