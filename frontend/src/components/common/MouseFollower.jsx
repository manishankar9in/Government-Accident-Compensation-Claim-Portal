import React, { useEffect, useRef } from 'react';

/**
 * MouseFollower — ultra-lightweight real-time cursor accent ring.
 * Uses RAF + direct DOM transform to avoid any lag or shadow blur.
 * No framer-motion springs, no box-shadow glow.
 */
const MouseFollower = () => {
  const outerRef = useRef(null);
  const innerRef = useRef(null);

  useEffect(() => {
    let mouseX = -200;
    let mouseY = -200;

    // Outer ring lags slightly for effect
    let outerX = -200;
    let outerY = -200;

    let rafId;

    const onMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const animate = () => {
      // Inner dot follows instantly
      if (innerRef.current) {
        innerRef.current.style.transform = `translate(${mouseX - 5}px, ${mouseY - 5}px)`;
      }

      // Outer ring lerps with 0.18 factor (smooth but not laggy)
      outerX += (mouseX - outerX) * 0.18;
      outerY += (mouseY - outerY) * 0.18;
      if (outerRef.current) {
        outerRef.current.style.transform = `translate(${outerX - 20}px, ${outerY - 20}px)`;
      }

      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    rafId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      {/* Outer ring */}
      <div
        ref={outerRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '40px',
          height: '40px',
          borderRadius: '50%',
          border: '2px solid rgba(26,115,232,0.45)',
          pointerEvents: 'none',
          zIndex: 99999,
          willChange: 'transform',
          mixBlendMode: 'normal',
          transition: 'border-color 0.3s ease',
        }}
      />
      {/* Inner dot */}
      <div
        ref={innerRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '10px',
          height: '10px',
          borderRadius: '50%',
          background: 'rgba(26,115,232,0.7)',
          pointerEvents: 'none',
          zIndex: 99999,
          willChange: 'transform',
        }}
      />
    </>
  );
};

export default MouseFollower;
