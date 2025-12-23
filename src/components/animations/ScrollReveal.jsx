import React, { Children } from 'react'
import { useScrollReveal } from '../../hooks/useScrollReveal'

const ScrollReveal = (
    Children,
    animation = 'fadeUp',
    delay=0,
    duration=700
) => {
    const { ref, isVisible } = useScrollReveal({ threshold:0.1});

    const animationClassess = {
        fadeUp: 'opacity-0 translate-y-8',
        fadeIn: 'opacity-0',
        slideLeft: 'opacity-0 -translate-x-12',
        slideRight: 'opacity-0 -translate-x-12',
        scaleIn: 'opacity-0 scale-90'
    };
    const visibleClasses = 'opacity-100 tranlate-y-0 translate-x-0 scale-100'
    return(
        <div
            ref={ref}
            className={`transition-all ease-out ${isVisible ? visibleClasses : animationClassess(animation)}`}
            style={{
                transitionDuration: `${duration}ms`,
                transitionDelay: `${delay}ms`
            }}>
                {Children}
            </div>
    );
};

export default ScrollReveal