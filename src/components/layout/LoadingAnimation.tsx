import { useState, useEffect, memo } from 'react';
import { motion } from 'motion/react';

interface LoadingAnimationProps {
  onComplete: () => void;
}

export const LoadingAnimation = memo(function LoadingAnimation({ onComplete }: LoadingAnimationProps) {
  const [progress, setProgress] = useState(0);
  const [showLogo, setShowLogo] = useState(false);

  useEffect(() => {
    // Start logo animation after brief delay
    const logoTimer = setTimeout(() => setShowLogo(true), 300);
    
    // Simulate loading progress - faster completion
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          // Complete loading after progress reaches 100%
          setTimeout(onComplete, 600);
          return 100;
        }
        return prev + Math.random() * 20 + 10;
      });
    }, 200);

    return () => {
      clearTimeout(logoTimer);
      clearInterval(progressInterval);
    };
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-50 bg-gradient-to-br from-background via-card to-muted flex flex-col items-center justify-center overflow-hidden"
      initial={{ opacity: 1 }}
      exit={{ 
        opacity: 0,
        scale: 1.1,
        filter: "blur(10px)"
      }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
    >
      {/* Reduced Animated Background Elements - 6 to 2 */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(2)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full opacity-10 will-change-transform"
            style={{
              background: `linear-gradient(45deg, var(--primary), var(--accent))`,
              width: 300 + (i * 150),
              height: 300 + (i * 150),
              left: `${(i * 40 + 10)}%`,
              top: `${(i * 30 + 20)}%`,
            }}
            animate={{
              x: [0, Math.random() * 50 - 25],
              y: [0, Math.random() * 50 - 25],
              rotate: [0, 180],
              scale: [0.9, 1.1, 0.9],
            }}
            transition={{
              duration: 15 + (i * 5),
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Main Content */}
      <div className="relative z-10 text-center">
        {/* Logo/Company Name */}
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.8 }}
          animate={showLogo ? { 
            opacity: 1, 
            y: 0, 
            scale: 1,
          } : {}}
          transition={{ 
            duration: 1, 
            ease: "easeOut",
          }}
          className="mb-12"
        >
          <h1 className="font-display text-6xl lg:text-8xl mb-4">
            <span className="text-gradient relative">
              BarqLabs
              <motion.div
                className="absolute inset-0 bg-gradient-primary opacity-20 blur-xl will-change-transform"
                animate={{
                  scale: [1, 1.15, 1],
                  opacity: [0.2, 0.35, 0.2],
                }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
            </span>
          </h1>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="text-xl text-muted-foreground"
          >
            Transforming Ideas Into Digital Excellence
          </motion.p>
        </motion.div>

        {/* Progress Bar - Simplified */}
        <motion.div
          initial={{ opacity: 0, width: 0 }}
          animate={{ opacity: 1, width: "300px" }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mx-auto mb-8"
        >
          <div className="h-1 bg-border rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-primary rounded-full relative will-change-transform"
              initial={{ width: 0 }}
              animate={{ width: `${Math.min(progress, 100)}%` }}
              transition={{ duration: 0.2, ease: "easeOut" }}
            />
          </div>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.3, duration: 0.5 }}
            className="text-sm text-muted-foreground mt-4"
          >
            Loading {Math.round(progress)}%
          </motion.p>
        </motion.div>

        {/* Floating Elements */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-primary/30 rounded-full"
              style={{
                left: `${20 + i * 30}%`,
                top: `${60 + i * 10}%`,
              }}
              animate={{
                y: [-20, 20, -20],
                opacity: [0.3, 1, 0.3],
                scale: [0.8, 1.2, 0.8],
              }}
              transition={{
                duration: 2 + i * 0.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.3,
              }}
            />
          ))}
        </div>
      </div>

      {/* Pulse Effect */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        animate={{
          background: [
            "radial-gradient(circle at 50% 50%, rgba(99, 102, 241, 0.1) 0%, transparent 50%)",
            "radial-gradient(circle at 50% 50%, rgba(6, 182, 212, 0.1) 0%, transparent 50%)",
            "radial-gradient(circle at 50% 50%, rgba(99, 102, 241, 0.1) 0%, transparent 50%)",
          ]
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
    </motion.div>
  );
});