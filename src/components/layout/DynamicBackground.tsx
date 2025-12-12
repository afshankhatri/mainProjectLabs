import { memo } from 'react';
import { motion } from 'motion/react';

// Reduce number of animated elements from 8+6+12=26 to 4+3+6=13
export const DynamicBackground = memo(function DynamicBackground() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Animated Gradient Orbs - Reduced from 8 to 4 */}
      {[...Array(4)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full opacity-30 blur-3xl will-change-transform"
          style={{
            background: i % 2 === 0 
              ? 'radial-gradient(circle, rgba(99, 102, 241, 0.4) 0%, transparent 70%)'
              : 'radial-gradient(circle, rgba(6, 182, 212, 0.4) 0%, transparent 70%)',
            width: 300 + (i * 100),
            height: 300 + (i * 100),
            left: `${(i * 25)}%`,
            top: `${(i * 20)}%`,
          }}
          animate={{
            x: [0, Math.random() * 200 - 100, 0],
            y: [0, Math.random() * 200 - 100, 0],
            scale: [1, 0.9, 1],
            opacity: [0.1, 0.25, 0.1],
          }}
          transition={{
            duration: 25 + (i * 5),
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 3,
          }}
        />
      ))}

      {/* Geometric Shapes - Reduced from 6 to 3 */}
      {[...Array(3)].map((_, i) => (
        <motion.div
          key={`shape-${i}`}
          className="absolute border border-primary/10 will-change-transform"
          style={{
            width: 100 + (i * 40),
            height: 100 + (i * 40),
            left: `${(i * 30 + 10)}%`,
            top: `${(i * 25 + 15)}%`,
            borderRadius: i % 2 === 0 ? '50%' : '0%',
          }}
          animate={{
            rotate: [0, 360],
            scale: [1, 1.15, 1],
            opacity: [0.05, 0.12, 0.05],
          }}
          transition={{
            duration: 40 + (i * 10),
            repeat: Infinity,
            ease: "linear",
            delay: i * 4,
          }}
        />
      ))}

      {/* Floating Dots - Reduced from 12 to 6 */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={`dot-${i}`}
          className="absolute w-2 h-2 bg-primary/20 rounded-full will-change-transform"
          style={{
            left: `${(i * 15 + 5)}%`,
            top: `${(i * 16 + 10)}%`,
          }}
          animate={{
            y: [-30, 30, -30],
            x: [-15, 15, -15],
            opacity: [0.2, 0.5, 0.2],
            scale: [0.8, 1.1, 0.8],
          }}
          transition={{
            duration: 12 + (i * 2),
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.8,
          }}
        />
      ))}

      {/* Dynamic Grid */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.02] dark:opacity-[0.05]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="dynamic-grid"
            width="100"
            height="100"
            patternUnits="userSpaceOnUse"
          >
            <motion.path
              d="M 100 0 L 0 0 0 100"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              animate={{
                strokeDasharray: ["0 200", "100 100", "0 200"],
                opacity: [0.3, 0.8, 0.3],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#dynamic-grid)" />
      </svg>
    </div>
  );
});