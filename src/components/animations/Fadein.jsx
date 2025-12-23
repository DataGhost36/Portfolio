import React, { useEffect, useState, useRef } from 'react'; // أضفنا useState و useRef

const FadeIn = ({ children, delay = 0, duration = 500, threshold = 0.1 }) => {
    const [isVisible, setIsVisible] = useState(false);
    const elementRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    // بمجرد أن يظهر العنصر، نتوقف عن مراقبته لتحسين الأداء
                    if (elementRef.current) observer.unobserve(elementRef.current);
                }
            },
            {
                threshold: threshold,
                rootMargin: '0px 0px -50px 0px'
            }
        );

        if (elementRef.current) {
            observer.observe(elementRef.current);
        }

        return () => {
            if (elementRef.current) {
                observer.unobserve(elementRef.current);
            }
        };
    }, [threshold]); // أزلنا isVisible من هنا لضمان عمل الـ effect بشكل سليم

    return (
        <div
            ref={elementRef}
            // تأكد أن animate-fadeIn معرفة في ملف tailwind.config.js
            className={isVisible ? 'animate-fadeIn' : 'opacity-0'}
            style={{
                animationDelay: `${delay}ms`,
                animationDuration: `${duration}ms`,
                animationFillMode: 'both'
            }}
        >
            {children}
        </div>
    );
};

export default FadeIn;