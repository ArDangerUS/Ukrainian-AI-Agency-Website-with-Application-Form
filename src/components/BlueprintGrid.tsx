import React from 'react';
import { motion } from 'framer-motion';
export function BlueprintGrid() {
  const horizontalLines = Array.from(
    {
      length: 20
    },
    (_, i) => i
  );
  const verticalLines = Array.from(
    {
      length: 30
    },
    (_, i) => i
  );
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern
            id="smallGrid"
            width="40"
            height="40"
            patternUnits="userSpaceOnUse">

            <motion.path
              d="M 40 0 L 0 0 0 40"
              fill="none"
              stroke="rgba(255,255,255,0.05)"
              strokeWidth="0.5"
              initial={{
                pathLength: 0,
                opacity: 0
              }}
              animate={{
                pathLength: 1,
                opacity: 1
              }}
              transition={{
                duration: 2,
                ease: 'easeOut'
              }} />

          </pattern>
          <pattern
            id="grid"
            width="200"
            height="200"
            patternUnits="userSpaceOnUse">

            <rect width="200" height="200" fill="url(#smallGrid)" />
            <motion.path
              d="M 200 0 L 0 0 0 200"
              fill="none"
              stroke="rgba(255,255,255,0.1)"
              strokeWidth="1"
              initial={{
                pathLength: 0,
                opacity: 0
              }}
              animate={{
                pathLength: 1,
                opacity: 1
              }}
              transition={{
                duration: 2.5,
                ease: 'easeOut',
                delay: 0.5
              }} />

          </pattern>
        </defs>

        <motion.rect
          width="100%"
          height="100%"
          fill="url(#grid)"
          initial={{
            opacity: 0
          }}
          animate={{
            opacity: 1
          }}
          transition={{
            duration: 1.5
          }} />


        {/* Animated horizontal accent lines */}
        {horizontalLines.map((i) =>
        <motion.line
          key={`h-${i}`}
          x1="0"
          y1={`${(i + 1) * 5}%`}
          x2="100%"
          y2={`${(i + 1) * 5}%`}
          stroke="rgba(37, 99, 235, 0.1)"
          strokeWidth="0.5"
          initial={{
            pathLength: 0,
            opacity: 0
          }}
          animate={{
            pathLength: 1,
            opacity: 1
          }}
          transition={{
            duration: 1.5,
            delay: i * 0.05,
            ease: 'easeOut'
          }} />

        )}

        {/* Corner markers */}
        <motion.g
          initial={{
            opacity: 0,
            scale: 0.8
          }}
          animate={{
            opacity: 1,
            scale: 1
          }}
          transition={{
            duration: 0.8,
            delay: 1
          }}>

          {/* Top left corner */}
          <path
            d="M 20 50 L 20 20 L 50 20"
            fill="none"
            stroke="rgba(37, 99, 235, 0.4)"
            strokeWidth="2" />

          {/* Top right corner */}
          <path
            d="M calc(100% - 20) 50 L calc(100% - 20) 20 L calc(100% - 50) 20"
            fill="none"
            stroke="rgba(37, 99, 235, 0.4)"
            strokeWidth="2"
            style={{
              transform: 'translateX(-20px)'
            }} />

        </motion.g>
      </svg>

      {/* Gradient overlays for depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0A1628]/50" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0A1628]/30 via-transparent to-[#0A1628]/30" />
    </div>);

}