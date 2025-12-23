import React from 'react';

// أضفنا variant و gradients هنا كـ Props
const RadialGradientBackground = ({ variant = 'hero', gradients = [] }) => {

    const variants = {
        hero: [
            {
                position: 'absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2',
                size: 'w-[1000px] h-[1000px]', // حجم معقول
                colors: [
                    { color: 'rgba(141,255,105,0.15)', stop: '0%' },
                    { color: 'rgba(141,255,105,0.05)', stop: '50%' },
                    { color: 'transparent', stop: '100%' },
                ],
                blur: '80px', // الـ Blur مهم جداً لنعومة التدرج
                opacity: 0.6,
            },
            {
                position: 'absolute bottom-0 right-0 translate-x-1/4 translate-y-1/4',
                size: 'w-[800px] h-[800px]',
                colors: [
                    { color: 'rgba(141,255,105,0.1)', stop: '0%' },
                    { color: 'transparent', stop: '70%' },
                ],
                blur: '100px',
                opacity: 0.4,
            },
        ],
        about: [
            {
                position: 'absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2',
                size: 'w-[600px] h-[600px]',
                colors: [
                    { color: 'rgba(141,255,105,0.2)', stop: '0%' },
                    { color: 'transparent', stop: '100%' },
                ],
                blur: '120px',
                opacity: 0.5,
            },
        ],
    };

    // تحديد الجراديانت النشط
    const activeGradients = variant === 'custom' ? gradients : variants[variant] || variants.hero;

    const generateGradient = (colors) => {
        const colorStops = colors.map(({ color, stop }) => `${color} ${stop}`).join(', ');
        return `radial-gradient(circle at center, ${colorStops})`;
    };

    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
            {activeGradients.map((gradient, index) => (
                <div
                    key={index}
                    // دمجنا الـ position والـ size في الـ className
                    className={`${gradient.position} ${gradient.size} rounded-full`}
                    style={{
                        background: generateGradient(gradient.colors), // تعديل هنا ليكون colors
                        filter: `blur(${gradient.blur})`,
                        opacity: gradient.opacity,
                    }}
                />
            ))}
        </div>
    );
};

export default RadialGradientBackground;