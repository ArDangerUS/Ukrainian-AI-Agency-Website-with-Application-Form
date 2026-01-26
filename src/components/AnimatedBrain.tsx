import React from 'react';
import { motion } from 'framer-motion';

type AnimatedBrainProps = {
  className?: string;
  delay?: number;
};

export function AnimatedBrain({ className = '', delay = 0 }: AnimatedBrainProps) {
  // Neuron positions spread across the brain
  const neurons = [
    { x: 100, y: 80, delay: 0, connections: [1, 2, 6] },
    { x: 150, y: 70, delay: 0.3, connections: [3, 6, 7] },
    { x: 200, y: 80, delay: 0.6, connections: [4, 7] },
    { x: 80, y: 120, delay: 0.9, connections: [6, 8] },
    { x: 220, y: 120, delay: 1.2, connections: [7, 9] },
    { x: 150, y: 100, delay: 0.15, connections: [6, 7] },
    { x: 120, y: 130, delay: 0.45, connections: [7, 8, 10] },
    { x: 180, y: 130, delay: 0.75, connections: [9, 10] },
    { x: 100, y: 170, delay: 1.05, connections: [10, 11] },
    { x: 200, y: 170, delay: 1.35, connections: [10, 12] },
    { x: 150, y: 160, delay: 0.6, connections: [11, 12] },
    { x: 120, y: 200, delay: 0.9, connections: [12] },
    { x: 180, y: 200, delay: 1.2, connections: [] },
    { x: 60, y: 100, delay: 0.3, connections: [3, 6] },
    { x: 240, y: 100, delay: 0.6, connections: [4, 7] },
    { x: 90, y: 150, delay: 0.8, connections: [8, 11] },
    { x: 210, y: 150, delay: 1.1, connections: [9, 12] },
  ];

  return (
    <motion.svg
      viewBox="0 0 300 280"
      className={`${className}`}
      initial="hidden"
      animate="visible"
    >
      <defs>
        {/* Extra strong glow filter for brain outline */}
        <filter id="brainGlow" x="-150%" y="-150%" width="400%" height="400%">
          <feGaussianBlur stdDeviation="12" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        {/* Strong glow for neurons */}
        <filter id="neuronGlow" x="-150%" y="-150%" width="400%" height="400%">
          <feGaussianBlur stdDeviation="6" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        {/* Medium glow for connections */}
        <filter id="connectionGlow" x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="3" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        {/* Bright radial gradient for neuron glow effect */}
        <radialGradient id="neuronRadial" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(255, 255, 255, 1)" />
          <stop offset="30%" stopColor="rgba(147, 197, 253, 1)" />
          <stop offset="60%" stopColor="rgba(96, 165, 250, 0.8)" />
          <stop offset="100%" stopColor="rgba(59, 130, 246, 0)" />
        </radialGradient>

        {/* Pulse gradient - very bright */}
        <radialGradient id="pulseGradient" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(255, 255, 255, 0.9)" />
          <stop offset="50%" stopColor="rgba(147, 197, 253, 0.6)" />
          <stop offset="100%" stopColor="rgba(59, 130, 246, 0)" />
        </radialGradient>

        {/* Brain outline gradient - bright cyan to blue */}
        <linearGradient id="brainGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="rgba(147, 197, 253, 1)" />
          <stop offset="50%" stopColor="rgba(96, 165, 250, 1)" />
          <stop offset="100%" stopColor="rgba(59, 130, 246, 1)" />
        </linearGradient>
      </defs>

      {/* Background glow layer */}
      <motion.ellipse
        cx="150"
        cy="130"
        rx="110"
        ry="100"
        fill="rgba(59, 130, 246, 0.15)"
        filter="url(#brainGlow)"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{
          scale: [0.8, 1.1, 0.8],
          opacity: [0.15, 0.3, 0.15],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          delay: delay,
          ease: "easeInOut",
        }}
      />

      {/* Main brain outline - realistic shape with bright colors */}
      <motion.path
        d="M150 40
           C120 40 95 55 85 75
           C75 70 65 75 60 85
           C50 95 50 110 55 125
           C50 135 50 145 55 155
           C60 170 70 180 85 185
           C95 195 110 205 125 210
           C135 215 145 215 150 215
           C155 215 165 215 175 210
           C190 205 205 195 215 185
           C230 180 240 170 245 155
           C250 145 250 135 245 125
           C250 110 250 95 240 85
           C235 75 225 70 215 75
           C205 55 180 40 150 40 Z"
        fill="none"
        stroke="url(#brainGradient)"
        strokeWidth="5"
        filter="url(#brainGlow)"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{
          pathLength: 1,
          opacity: 1,
          strokeWidth: [5, 6, 5]
        }}
        transition={{
          pathLength: { duration: 2, ease: "easeInOut", delay },
          opacity: { duration: 0.5, delay },
          strokeWidth: { duration: 2, repeat: Infinity, ease: "easeInOut" }
        }}
      />

      {/* Inner brain fill with subtle glow */}
      <motion.path
        d="M150 40
           C120 40 95 55 85 75
           C75 70 65 75 60 85
           C50 95 50 110 55 125
           C50 135 50 145 55 155
           C60 170 70 180 85 185
           C95 195 110 205 125 210
           C135 215 145 215 150 215
           C155 215 165 215 175 210
           C190 205 205 195 215 185
           C230 180 240 170 245 155
           C250 145 250 135 245 125
           C250 110 250 95 240 85
           C235 75 225 70 215 75
           C205 55 180 40 150 40 Z"
        fill="rgba(59, 130, 246, 0.05)"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0.05, 0.1, 0.05] }}
        transition={{
          duration: 3,
          repeat: Infinity,
          delay: delay + 0.5,
        }}
      />

      {/* Brain left hemisphere detail - brighter */}
      <motion.path
        d="M85 100 Q95 90 105 100 Q115 110 110 125 Q105 140 90 140"
        fill="none"
        stroke="rgba(147, 197, 253, 1)"
        strokeWidth="3"
        filter="url(#connectionGlow)"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 1.5, delay: delay + 0.5, ease: "easeInOut" }}
      />

      <motion.path
        d="M70 135 Q80 125 90 135 Q100 145 95 160"
        fill="none"
        stroke="rgba(147, 197, 253, 1)"
        strokeWidth="3"
        filter="url(#connectionGlow)"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 1.5, delay: delay + 0.7, ease: "easeInOut" }}
      />

      {/* Brain right hemisphere detail - brighter */}
      <motion.path
        d="M215 100 Q205 90 195 100 Q185 110 190 125 Q195 140 210 140"
        fill="none"
        stroke="rgba(147, 197, 253, 1)"
        strokeWidth="3"
        filter="url(#connectionGlow)"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 1.5, delay: delay + 0.6, ease: "easeInOut" }}
      />

      <motion.path
        d="M230 135 Q220 125 210 135 Q200 145 205 160"
        fill="none"
        stroke="rgba(147, 197, 253, 1)"
        strokeWidth="3"
        filter="url(#connectionGlow)"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 1.5, delay: delay + 0.8, ease: "easeInOut" }}
      />

      {/* Corpus callosum (center divide) - brighter */}
      <motion.path
        d="M150 60 L150 210"
        stroke="rgba(147, 197, 253, 0.8)"
        strokeWidth="2"
        strokeDasharray="4 4"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 1.5, delay: delay + 0.4, ease: "easeInOut" }}
      />

      {/* Additional brain folds for realism */}
      {[
        "M75 90 Q85 85 95 90",
        "M205 90 Q195 85 185 90",
        "M80 110 Q90 105 100 110",
        "M220 110 Q210 105 200 110",
        "M90 145 Q100 140 110 145",
        "M210 145 Q200 140 190 145",
        "M100 175 Q110 170 120 175",
        "M200 175 Q190 170 180 175",
      ].map((d, i) => (
        <motion.path
          key={`fold-${i}`}
          d={d}
          fill="none"
          stroke="rgba(96, 165, 250, 0.8)"
          strokeWidth="2"
          filter="url(#connectionGlow)"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.8 }}
          transition={{
            duration: 1,
            delay: delay + 1 + i * 0.1,
            ease: "easeInOut"
          }}
        />
      ))}

      {/* Neural connections between neurons - brighter */}
      {neurons.map((neuron, i) =>
        neuron.connections.map((targetIdx) => {
          const target = neurons[targetIdx];
          return (
            <motion.line
              key={`connection-${i}-${targetIdx}`}
              x1={neuron.x}
              y1={neuron.y}
              x2={target.x}
              y2={target.y}
              stroke="rgba(96, 165, 250, 0.7)"
              strokeWidth="2"
              filter="url(#connectionGlow)"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{
                pathLength: 1,
                opacity: [0.5, 1, 0.5]
              }}
              transition={{
                pathLength: { duration: 1, delay: delay + 1 + i * 0.05 },
                opacity: {
                  duration: 2,
                  repeat: Infinity,
                  delay: delay + neuron.delay,
                  ease: "easeInOut"
                }
              }}
            />
          );
        })
      )}

      {/* Animated signal pulses along connections - brighter and bigger */}
      {neurons.slice(0, 12).map((neuron, i) =>
        neuron.connections.slice(0, 1).map((targetIdx) => {
          const target = neurons[targetIdx];
          return (
            <motion.circle
              key={`pulse-${i}-${targetIdx}`}
              r="3"
              fill="rgba(255, 255, 255, 1)"
              filter="url(#neuronGlow)"
              initial={{ opacity: 0 }}
              animate={{
                x: [neuron.x, target.x],
                y: [neuron.y, target.y],
                opacity: [0, 1, 1, 0],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                delay: delay + 2 + i * 0.4,
                ease: "linear",
                repeatDelay: 0.5
              }}
            />
          );
        })
      )}

      {/* Neurons with firing animation - much brighter */}
      {neurons.map((neuron, i) => (
        <g key={`neuron-${i}`}>
          {/* Firing pulse ring - larger and brighter */}
          <motion.circle
            cx={neuron.x}
            cy={neuron.y}
            r="20"
            fill="url(#pulseGradient)"
            initial={{ scale: 0, opacity: 0 }}
            animate={{
              scale: [0.5, 3, 0.5],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: delay + 2 + neuron.delay,
              ease: "easeOut",
              repeatDelay: 1
            }}
          />

          {/* Neuron glow - bigger */}
          <motion.circle
            cx={neuron.x}
            cy={neuron.y}
            r="10"
            fill="url(#neuronRadial)"
            filter="url(#neuronGlow)"
            initial={{ scale: 0, opacity: 0 }}
            animate={{
              scale: 1,
              opacity: [0.8, 1, 0.8],
            }}
            transition={{
              scale: { duration: 0.4, delay: delay + 1.5 + i * 0.05 },
              opacity: {
                duration: 2,
                repeat: Infinity,
                delay: delay + neuron.delay,
                ease: "easeInOut"
              }
            }}
          />

          {/* Neuron core - brighter */}
          <motion.circle
            cx={neuron.x}
            cy={neuron.y}
            r="5"
            fill="rgba(255, 255, 255, 1)"
            initial={{ scale: 0, opacity: 0 }}
            animate={{
              scale: [1, 1.4, 1],
              opacity: 1,
            }}
            transition={{
              scale: {
                duration: 0.5,
                repeat: Infinity,
                delay: delay + 2 + neuron.delay,
                repeatDelay: 1
              },
              opacity: { duration: 0.3, delay: delay + 1.5 + i * 0.05 }
            }}
          />

          {/* Bright flash on fire */}
          <motion.circle
            cx={neuron.x}
            cy={neuron.y}
            r="3"
            fill="rgba(255, 255, 255, 1)"
            filter="url(#neuronGlow)"
            initial={{ scale: 0, opacity: 0 }}
            animate={{
              scale: [0, 3, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 0.5,
              repeat: Infinity,
              delay: delay + 2 + neuron.delay,
              ease: "easeOut",
              repeatDelay: 1.5
            }}
          />
        </g>
      ))}

      {/* Ambient particles floating around the brain - more visible */}
      {[...Array(15)].map((_, i) => {
        const angle = (i * 24) * Math.PI / 180;
        const radius = 115;
        const x = 150 + Math.cos(angle) * radius;
        const y = 130 + Math.sin(angle) * radius;

        return (
          <motion.circle
            key={`particle-${i}`}
            r="2"
            fill="rgba(147, 197, 253, 1)"
            filter="url(#neuronGlow)"
            initial={{ opacity: 0 }}
            animate={{
              cx: [x, x + (Math.random() - 0.5) * 25],
              cy: [y, y + (Math.random() - 0.5) * 25],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: delay + 2 + i * 0.15,
              ease: "easeInOut",
            }}
          />
        );
      })}

      {/* Electric arcs - brighter and more frequent */}
      {[
        { d: "M100 90 Q110 80 120 90", delay: 0 },
        { d: "M180 90 Q190 80 200 90", delay: 0.5 },
        { d: "M140 140 Q150 130 160 140", delay: 1 },
        { d: "M90 130 Q100 120 110 130", delay: 1.5 },
        { d: "M190 130 Q200 120 210 130", delay: 2 },
      ].map((arc, i) => (
        <motion.path
          key={`arc-${i}`}
          d={arc.d}
          fill="none"
          stroke="rgba(255, 255, 255, 1)"
          strokeWidth="3"
          filter="url(#brainGlow)"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{
            pathLength: [0, 1, 0],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 0.8,
            repeat: Infinity,
            delay: delay + 3 + arc.delay,
            ease: "easeInOut",
            repeatDelay: 2
          }}
        />
      ))}

      {/* Multiple pulsing auras around entire brain */}
      {[0, 1, 2].map((index) => (
        <motion.ellipse
          key={`aura-${index}`}
          cx="150"
          cy="130"
          rx="105"
          ry="95"
          fill="none"
          stroke="rgba(96, 165, 250, 0.4)"
          strokeWidth="3"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{
            scale: [0.9, 1.15, 0.9],
            opacity: [0, 0.6, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            delay: delay + 1 + index * 1,
            ease: "easeInOut",
          }}
        />
      ))}
    </motion.svg>
  );
}
