import { useState, useEffect, useRef, memo } from 'react';
import { motion } from 'motion/react';

export const MouseTracker = memo(function MouseTracker() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const cursorRef = useRef<HTMLDivElement>(null);
  const lastUpdateRef = useRef({ x: 0, y: 0, time: 0 });
  const throttleDelayRef = useRef(16); // ~60fps throttle

  // --- Detect mobile/touch device ---
  const isTouchDevice = typeof window !== "undefined" && (
    "ontouchstart" in window || navigator.maxTouchPoints > 0
  );

  useEffect(() => {
    if (isTouchDevice) return; // ⭐ STOP everything on mobile

    const updateMousePosition = (e: MouseEvent) => {
      const now = performance.now();
      const timeSinceLastUpdate = now - lastUpdateRef.current.time;
      
      // Throttle updates to ~60fps
      if (timeSinceLastUpdate >= throttleDelayRef.current) {
        const x = e.clientX;
        const y = e.clientY;
        
        // Only update if position has changed significantly (debounce)
        const distance = Math.sqrt(
          Math.pow(x - lastUpdateRef.current.x, 2) + 
          Math.pow(y - lastUpdateRef.current.y, 2)
        );
        
        if (distance > 2) {
          setMousePosition({ x, y });
          lastUpdateRef.current = { x, y, time: now };
          if (!isVisible) setIsVisible(true);
        }
      }
    };

    const handleMouseEnter = () => setIsHovering(true);
    const handleMouseLeave = () => setIsHovering(false);

    // Use passive event listeners for better performance
    window.addEventListener('mousemove', updateMousePosition, { passive: true });

    // Optimize hover detection - delegate instead of attaching to many elements
    const hoverElements = document.querySelectorAll(
      'button, a, [role="button"], .hover-target'
    );

    hoverElements.forEach((el) => {
      el.addEventListener('mouseenter', handleMouseEnter, { passive: true });
      el.addEventListener('mouseleave', handleMouseLeave, { passive: true });
    });

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);

      hoverElements.forEach((el) => {
        el.removeEventListener('mouseenter', handleMouseEnter);
        el.removeEventListener('mouseleave', handleMouseLeave);
      });
    };
  }, [isVisible, isTouchDevice]);

  // ⭐ DO NOT render cursor UI on mobile
  if (isTouchDevice) return null;

  return (
    <>
      {/* Custom Cursor - using transform only for better performance */}
      {/* <motion.div
        ref={cursorRef}
        className="fixed pointer-events-none z-50 mix-blend-difference will-change-transform"
        style={{
          translateX: mousePosition.x,
          translateY: mousePosition.y,
        }}
        animate={{
          scale: isHovering ? 2 : 1,
          opacity: isVisible ? 1 : 0,
        }}
        transition={{
          type: "spring",
          stiffness: 500,
          damping: 28,
        }}
      >
        <div className="w-4 h-4 bg-white rounded-full transform -translate-x-1/2 -translate-y-1/2" />
      </motion.div> */}

      {/* Cursor Trail - using transform only */}
      {/* <motion.div
        className="fixed pointer-events-none z-40 will-change-transform"
        style={{
          translateX: mousePosition.x,
          translateY: mousePosition.y,
        }}
        animate={{
          scale: isHovering ? 1.5 : 0.8,
          opacity: isVisible ? 0.6 : 0,
        }}
        transition={{
          type: "spring",
          stiffness: 200,
          damping: 20,
        }}
      >
        <div className="w-8 h-8 border border-primary rounded-full transform -translate-x-1/2 -translate-y-1/2" />
      </motion.div> */}
    </>
  );
});


interface FloatingElementProps {
  children: React.ReactNode;
  intensity?: number;
  className?: string;
}

export function FloatingElement({ children, intensity = 1, className = "" }: FloatingElementProps) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!elementRef.current) return;

      const rect = elementRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const deltaX = (e.clientX - centerX) * intensity * 0.1;
      const deltaY = (e.clientY - centerY) * intensity * 0.1;

      setMousePosition({ x: deltaX, y: deltaY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [intensity]);

  return (
    <motion.div
      ref={elementRef}
      className={className}
      animate={{
        x: mousePosition.x,
        y: mousePosition.y,
      }}
      transition={{
        type: "spring",
        stiffness: 100,
        damping: 15,
      }}
    >
      {children}
    </motion.div>
  );
}

interface ParallaxElementProps {
  children: React.ReactNode;
  speed?: number;
  className?: string;
}

export function ParallaxElement({ children, speed = 0.5, className = "" }: ParallaxElementProps) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX - window.innerWidth / 2) * speed;
      const y = (e.clientY - window.innerHeight / 2) * speed;
      setMousePosition({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [speed]);

  return (
    <motion.div
      className={className}
      style={{
        transform: `translate(${mousePosition.x}px, ${mousePosition.y}px)`,
      }}
      transition={{
        type: "spring",
        stiffness: 50,
        damping: 20,
      }}
    >
      {children}
    </motion.div>
  );
}