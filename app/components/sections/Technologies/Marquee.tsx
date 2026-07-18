'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

interface MarqueeProps {
  items: string[];
  direction?: 'left' | 'right';
  speed?: number;
  pauseOnHover?: boolean;
}

export const Marquee = ({
  items,
  direction = 'left',
  speed = 40,
  pauseOnHover = true,
}: MarqueeProps) => {
  const [isPaused, setIsPaused] = useState(false);

  const duplicatedItems = [...items, ...items, ...items];

  return (
    <div
      className="relative overflow-hidden py-2 sm:py-4"
      onMouseEnter={() => pauseOnHover && setIsPaused(true)}
      onMouseLeave={() => pauseOnHover && setIsPaused(false)}
    >
      <motion.div
        className="flex gap-6 sm:gap-8 md:gap-12 whitespace-nowrap"
        animate={{
          x: direction === 'left' ? ['0%', '-50%'] : ['-50%', '0%'],
        }}
        transition={{
          duration: speed,
          repeat: Infinity,
          ease: 'linear',
          repeatType: 'loop',
        }}
        style={{
          width: 'fit-content',
          animationPlayState: isPaused ? 'paused' : 'running',
        }}
      >
        {duplicatedItems.map((item, index) => (
          <div
            key={index}
            className="flex items-center gap-3 sm:gap-4 md:gap-6 text-gray-400 hover:text-white transition-colors duration-300"
          >
            <span className="text-[10px] sm:text-xs md:text-sm font-medium tracking-wider uppercase">
              {item}
            </span>
            {index < duplicatedItems.length - 1 && (
              <span className="text-gray-700">•</span>
            )}
          </div>
        ))}
      </motion.div>

      <div className="absolute inset-y-0 left-0 w-16 sm:w-24 md:w-32 bg-gradient-to-r from-gray-950 to-transparent pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-16 sm:w-24 md:w-32 bg-gradient-to-l from-gray-950 to-transparent pointer-events-none" />
    </div>
  );
};