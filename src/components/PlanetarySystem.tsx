import React from 'react';
import { motion } from 'framer-motion';

type PlanetarySystemProps = {
  className?: string;
  delay?: number;
};

export function PlanetarySystem({ className = '', delay = 0 }: PlanetarySystemProps) {
  const centerX = 250;
  const centerY = 250;

  // Planets orbiting around AI center
  const planets = [
    {
      name: 'Гроші',
      icon: '💰',
      orbitRadius: 110,
      size: 45,
      color: '#10b981',
      duration: 6,
      startAngle: 0
    },
    {
      name: 'Час',
      icon: '⚡',
      orbitRadius: 150,
      size: 40,
      color: '#f59e0b',
      duration: 8,
      startAngle: 72
    },
    {
      name: 'Дані',
      icon: '📊',
      orbitRadius: 185,
      size: 42,
      color: '#3b82f6',
      duration: 10,
      startAngle: 144
    },
    {
      name: 'Якість',
      icon: '⭐',
      orbitRadius: 135,
      size: 38,
      color: '#a855f7',
      duration: 7,
      startAngle: 216
    },
    {
      name: 'Ріст',
      icon: '📈',
      orbitRadius: 165,
      size: 41,
      color: '#ec4899',
      duration: 9,
      startAngle: 288
    },
  ];

  return (
    <div className={`relative ${className}`}>
      <svg
        viewBox="0 0 500 500"
        className="w-full h-full"
        style={{ maxHeight: '500px' }}
      >
        <defs>
          {/* Glow filters */}
          <filter id="planetGlow" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="8" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="centerGlow" x="-150%" y="-150%" width="400%" height="400%">
            <feGaussianBlur stdDeviation="12" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Gradients */}
          <radialGradient id="aiCenterGradient">
            <stop offset="0%" stopColor="rgba(147, 197, 253, 1)" />
            <stop offset="50%" stopColor="rgba(96, 165, 250, 1)" />
            <stop offset="100%" stopColor="rgba(59, 130, 246, 1)" />
          </radialGradient>

          <radialGradient id="orbitGradient">
            <stop offset="0%" stopColor="rgba(59, 130, 246, 0.4)" />
            <stop offset="50%" stopColor="rgba(59, 130, 246, 0.1)" />
            <stop offset="100%" stopColor="rgba(59, 130, 246, 0)" />
          </radialGradient>
        </defs>

        {/* Background pulsing circle */}
        <motion.circle
          cx={centerX}
          cy={centerY}
          r="210"
          fill="url(#orbitGradient)"
          initial={{ scale: 0, opacity: 0 }}
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            delay: delay,
            ease: "easeInOut",
          }}
        />

        {/* Orbit paths */}
        {planets.map((planet, i) => (
          <motion.circle
            key={`orbit-${i}`}
            cx={centerX}
            cy={centerY}
            r={planet.orbitRadius}
            fill="none"
            stroke="rgba(96, 165, 250, 0.2)"
            strokeWidth="1"
            strokeDasharray="4 4"
            initial={{ opacity: 0 }}
            animate={{
              opacity: [0.2, 0.4, 0.2],
            }}
            transition={{
              opacity: { duration: 3, repeat: Infinity, ease: "easeInOut" },
              delay: delay + 0.5 + i * 0.1
            }}
          />
        ))}

        {/* Orbiting planets */}
        {planets.map((planet, i) => {
          const angleRad = (planet.startAngle * Math.PI) / 180;
          const planetX = centerX + planet.orbitRadius * Math.cos(angleRad);
          const planetY = centerY + planet.orbitRadius * Math.sin(angleRad);

          return (
            <g key={`planet-${i}`}>
              <motion.g
                initial={{ opacity: 0, scale: 0 }}
                animate={{
                  opacity: 1,
                  scale: 1,
                }}
                transition={{
                  delay: delay + 1 + i * 0.2,
                  duration: 0.5
                }}
              >
                {/* Rotating group around center using SVG transform */}
                <motion.g
                  animate={{
                    rotate: [0, 360],
                  }}
                  transition={{
                    duration: planet.duration,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  // SVG transform origin - no units!
                  style={{
                    transformOrigin: `${centerX} ${centerY}`,
                    transformBox: 'fill-box',
                  }}
                >
                  {/* Planet glow trail */}
                  <circle
                    cx={planetX}
                    cy={planetY}
                    r={planet.size / 2 + 8}
                    fill={planet.color}
                    opacity="0.2"
                    filter="url(#planetGlow)"
                  />

                  {/* Planet outer ring */}
                  <motion.circle
                    cx={planetX}
                    cy={planetY}
                    r={planet.size / 2 + 3}
                    fill="none"
                    stroke={planet.color}
                    strokeWidth="2"
                    animate={{
                      opacity: [0.6, 0.9, 0.6],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />

                  {/* Planet body */}
                  <motion.circle
                    cx={planetX}
                    cy={planetY}
                    r={planet.size / 2}
                    fill={planet.color}
                    filter="url(#planetGlow)"
                    animate={{
                      scale: [1, 1.08, 1],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    style={{
                      transformOrigin: `${planetX} ${planetY}`,
                    }}
                  />

                  {/* Counter-rotating group to keep icon and text upright */}
                  <motion.g
                    animate={{
                      rotate: [0, -360],
                    }}
                    transition={{
                      duration: planet.duration,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    style={{
                      transformOrigin: `${planetX} ${planetY}`,
                    }}
                  >
                    {/* Icon */}
                    <text
                      x={planetX}
                      y={planetY}
                      fontSize="20"
                      textAnchor="middle"
                      dominantBaseline="central"
                    >
                      {planet.icon}
                    </text>

                    {/* Planet label */}
                    <text
                      x={planetX}
                      y={planetY + planet.size / 2 + 15}
                      fontSize="11"
                      fontWeight="600"
                      fill={planet.color}
                      textAnchor="middle"
                      fontFamily="monospace"
                      opacity="0.9"
                    >
                      {planet.name.toUpperCase()}
                    </text>
                  </motion.g>
                </motion.g>
              </motion.g>
            </g>
          );
        })}

        {/* Central AI core */}
        <g>
          {/* Outer pulsing rings */}
          {[0, 1, 2].map((index) => (
            <motion.circle
              key={`ring-${index}`}
              cx={centerX}
              cy={centerY}
              r="50"
              fill="none"
              stroke="rgba(96, 165, 250, 0.4)"
              strokeWidth="2"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{
                scale: [0.9, 1.4, 0.9],
                opacity: [0, 0.6, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: delay + 1 + index * 1,
                ease: "easeOut",
              }}
              style={{
                transformOrigin: `${centerX} ${centerY}`,
              }}
            />
          ))}

          {/* Core glow background */}
          <motion.circle
            cx={centerX}
            cy={centerY}
            r="45"
            fill="url(#aiCenterGradient)"
            filter="url(#centerGlow)"
            initial={{ scale: 0, opacity: 0 }}
            animate={{
              scale: [1, 1.05, 1],
              opacity: 1,
            }}
            transition={{
              scale: { duration: 3, repeat: Infinity, ease: "easeInOut" },
              opacity: { duration: 0.5, delay: delay + 0.5 }
            }}
            style={{
              transformOrigin: `${centerX} ${centerY}`,
            }}
          />

          {/* Core inner circle */}
          <motion.circle
            cx={centerX}
            cy={centerY}
            r="40"
            fill="rgba(59, 130, 246, 0.9)"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.6, delay: delay + 0.7 }}
            style={{
              transformOrigin: `${centerX} ${centerY}`,
            }}
          />

          {/* Core border */}
          <motion.circle
            cx={centerX}
            cy={centerY}
            r="40"
            fill="none"
            stroke="rgba(255, 255, 255, 0.5)"
            strokeWidth="2"
            strokeDasharray="4 4"
            initial={{ scale: 0 }}
            animate={{
              scale: 1,
              rotate: 360
            }}
            transition={{
              scale: { duration: 0.6, delay: delay + 0.7 },
              rotate: { duration: 20, repeat: Infinity, ease: "linear" }
            }}
            style={{
              transformOrigin: `${centerX} ${centerY}`,
            }}
          />

          {/* AI Text */}
          <motion.text
            x={centerX}
            y={centerY}
            fontSize="32"
            fontWeight="bold"
            fill="white"
            textAnchor="middle"
            dominantBaseline="central"
            fontFamily="monospace"
            initial={{ opacity: 0, scale: 0 }}
            animate={{
              opacity: 1,
              scale: [1, 1.05, 1]
            }}
            transition={{
              opacity: { duration: 0.5, delay: delay + 1 },
              scale: { duration: 2, repeat: Infinity, ease: "easeInOut", delay: delay + 1 }
            }}
          >
            AI
          </motion.text>

          {/* Rotating particles around center */}
          {[...Array(8)].map((_, i) => {
            const particleAngle = (i * 45) * (Math.PI / 180);
            const radius = 65;
            const particleX = centerX + radius * Math.cos(particleAngle);
            const particleY = centerY + radius * Math.sin(particleAngle);

            return (
              <motion.circle
                key={`particle-${i}`}
                cx={particleX}
                cy={particleY}
                r="2"
                fill="rgba(147, 197, 253, 1)"
                filter="url(#planetGlow)"
                initial={{ opacity: 0 }}
                animate={{
                  opacity: [0, 1, 0],
                  r: [2, 3, 2],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: delay + 2 + i * 0.2,
                  ease: "easeInOut",
                }}
              />
            );
          })}
        </g>
      </svg>
    </div>
  );
}
