import React, { useEffect, useRef, useState } from 'react';

export interface ScrollRevealProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  className?: string;
  delay?: number; // Delay in milliseconds for staggered animations
  variant?: 'default' | 'blur'; // 'blur' uses gentle Gaussian blur dissipation for poetic quotes
  as?: React.ElementType;
  rootMargin?: string;
  threshold?: number;
}

/**
 * ScrollReveal Component
 * 
 * Provides an organic, restrained, breathing scroll-reveal entrance animation
 * mimicking Apple product pages, editorial publications, and meditative apps.
 * 
 * Key Features:
 * - Native IntersectionObserver with zero heavyweight animation libraries
 * - 0.85s cubic-bezier(0.16, 1, 0.3, 1) ease-out curve for gentle deceleration
 * - Subtly displaced translateY(22px) -> translateY(0)
 * - Optional Gaussian blur dissipation (blur(4.5px) -> blur(0)) for quotes
 * - Stagger support via `delay` prop (e.g. 0, 100ms, 200ms)
 * - First-screen gentle 40ms emergence to prevent white flash
 * - Graceful degradation for `prefers-reduced-motion: reduce`
 */
export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  className = '',
  delay = 0,
  variant = 'default',
  as: Component = 'div',
  rootMargin = '0px 0px -50px 0px',
  threshold = 0.05,
  style,
  ...props
}) => {
  const elementRef = useRef<HTMLElement>(null);
  const [isRevealed, setIsRevealed] = useState(false);

  useEffect(() => {
    const el = elementRef.current;
    if (!el) return;

    // 1. Accessibility: Check if user prefers reduced motion
    if (typeof window !== 'undefined' && window.matchMedia) {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) {
        setIsRevealed(true);
        return;
      }
    }

    // 2. Fallback for environments lacking IntersectionObserver
    if (typeof IntersectionObserver === 'undefined') {
      setIsRevealed(true);
      return;
    }

    let timeoutId: number | undefined;

    // 3. Native IntersectionObserver with rootMargin: 0px 0px -50px 0px
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Gentle 40ms delay for in-viewport elements avoids flash-of-white
            timeoutId = window.setTimeout(() => {
              setIsRevealed(true);
            }, 40);

            // Once revealed, unobserve to maintain stability
            observer.unobserve(entry.target);
          }
        });
      },
      {
        rootMargin,
        threshold,
      }
    );

    observer.observe(el);

    return () => {
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
      observer.disconnect();
    };
  }, [rootMargin, threshold]);

  const variantClass = variant === 'blur' ? 'reveal-on-scroll-blur' : 'reveal-on-scroll';
  const revealedClass = isRevealed ? 'is-revealed' : '';

  const dynamicStyle: React.CSSProperties = {
    ...style,
    ...(delay > 0 ? { transitionDelay: `${delay}ms` } : {}),
  };

  return (
    <Component
      ref={elementRef}
      className={`${variantClass} ${revealedClass} ${className}`.trim()}
      style={dynamicStyle}
      {...props}
    >
      {children}
    </Component>
  );
};
