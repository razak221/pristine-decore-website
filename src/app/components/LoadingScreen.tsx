import { motion } from "motion/react";
import { useEffect, useState } from "react";
import logoImg from "../../assets/logo.png";

export function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 200);
          return 100;
        }
        return prev + 2;
      });
    }, 36);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#030305] overflow-hidden"
    >
      {/* Subtle background glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] animate-pulse" />
      </div>

      <div className="text-center relative z-10">
        <motion.div
          className="w-48 md:w-64 h-auto mx-auto mb-12 flex items-center justify-center relative"
          animate={{
            scale: [1, 1.05, 1],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <img src={logoImg} alt="Pristine Decore Logo" className="w-[150%] max-w-none object-contain drop-shadow-[0_0_30px_rgba(212,175,55,0.2)]" />
        </motion.div>
        
        <div className="w-64 h-1.5 bg-white/10 rounded-full mx-auto overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            className="h-full bg-gradient-to-r from-amber-600 via-primary to-yellow-300 rounded-full shadow-[0_0_10px_rgba(212,175,55,0.5)]"
          />
        </div>
        
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-primary mt-6 tracking-[0.2em] font-outfit uppercase text-xs font-semibold"
        >
          Loading Experience...
        </motion.p>
      </div>
    </motion.div>
  );
}