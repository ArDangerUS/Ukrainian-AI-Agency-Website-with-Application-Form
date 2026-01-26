import React from 'react';
import { motion } from 'framer-motion';

type PlanetarySystemProps = {
  className?: string;
  delay?: number;
};

export function PlanetarySystem({ className = '', delay = 0 }: PlanetarySystemProps) {
  // Planets orbiting around AI center
  const planets = [
    {
      name: 'Гроші',
      icon: '💰',
      orbitRadius: 80,
      size: 45,
      color: '#10b981',
      duration: 8,
      delay: 0
    },
    {
      name: 'Час',
      icon: '⚡',
      orbitRadius: 110,
      size: 40,
      color: '#f59e0b',
      duration: 12,
      delay: 0.3
    },
    {
      name: 'Дані',
      icon: '📊',
      orbitRadius: 140,
      size: 42,
      color: '#3b82f6',
      duration: 15,
      delay: 0.6
    },
    {
      name: 'Якість',
      icon: '⭐',
      orbitRadius: 105,
      size: 38,
      color: '#a855f7',
      duration: 10,
      delay: 0.9
    },
    {
      name: 'Ріст',
      icon: '📈',
      orbitRadius: 125,
      size: 41,
      color: '#ec4899',
      duration: 13,
      delay: 1.2
    },
  ];

  return (
    <div className={`relative ${className}`}>
      <svg
        viewBox="0 0 400 400"
        className="w-full h-full"
        style={{ maxHeight: '400px' }}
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
          cx="200"
          cy="200"
          r="160"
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
            cx="200"
            cy="200"
            r={planet.orbitRadius}
            fill="none"
            stroke="rgba(96, 165, 250, 0.2)"
            strokeWidth="1"
            strokeDasharray="4 4"
            initial={{ opacity: 0 }}
            animate={{
              opacity: [0.2, 0.4, 0.2],
              strokeDashoffset: [0, -8]
            }}
            transition={{
              opacity: { duration: 3, repeat: Infinity, ease: "easeInOut" },
              strokeDashoffset: { duration: 20, repeat: Infinity, ease: "linear" },
              delay: delay + 0.5 + i * 0.1
            }}
          />
        ))}

        {/* Orbiting planets */}
        {planets.map((planet, i) => {
          const angle = (i * 72) * (Math.PI / 180); // Distribute evenly

          return (
            <g key={`planet-${i}`}>
              <motion.g
                initial={{ opacity: 0, scale: 0 }}
                animate={{
                  opacity: 1,
                  scale: 1,
                }}
                transition={{
                  delay: delay + 1 + planet.delay,
                  duration: 0.5
                }}
              >
                <motion.g
                  animate={{
                    rotate: 360,
                  }}
                  transition={{
                    duration: planet.duration,
                    repeat: Infinity,
                    ease: "linear",
                    delay: delay + planet.delay
                  }}
                  style={{ originX: '200px', originY: '200px' }}
                >
                  {/* Planet glow trail */}
                  <motion.circle
                    cx={200 + planet.orbitRadius * Math.cos(angle)}
                    cy={200 + planet.orbitRadius * Math.sin(angle)}
                    r={planet.size / 2 + 8}
                    fill={planet.color}
                    opacity="0.2"
                    filter="url(#planetGlow)"
                  />

                  {/* Planet outer ring */}
                  <motion.circle
                    cx={200 + planet.orbitRadius * Math.cos(angle)}
                    cy={200 + planet.orbitRadius * Math.sin(angle)}
                    r={planet.size / 2 + 3}
                    fill="none"
                    stroke={planet.color}
                    strokeWidth="2"
                    opacity="0.6"
                    animate={{
                      scale: [1, 1.15, 1],
                      opacity: [0.6, 0.9, 0.6]
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />

                  {/* Planet body */}
                  <motion.circle
                    cx={200 + planet.orbitRadius * Math.cos(angle)}
                    cy={200 + planet.orbitRadius * Math.sin(angle)}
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
                  />

                  {/* Icon container - counter-rotate to keep upright */}
                  <motion.g
                    animate={{
                      rotate: -360,
                    }}
                    transition={{
                      duration: planet.duration,
                      repeat: Infinity,
                      ease: "linear",
                      delay: delay + planet.delay
                    }}
                    style={{
                      originX: `${200 + planet.orbitRadius * Math.cos(angle)}px`,
                      originY: `${200 + planet.orbitRadius * Math.sin(angle)}px`
                    }}
                  >
                    <text
                      x={200 + planet.orbitRadius * Math.cos(angle)}
                      y={200 + planet.orbitRadius * Math.sin(angle)}
                      fontSize="20"
                      textAnchor="middle"
                      dominantBaseline="central"
                    >
                      {planet.icon}
                    </text>
                  </motion.g>

                  {/* Planet label - counter-rotate */}
                  <motion.g
                    animate={{
                      rotate: -360,
                    }}
                    transition={{
                      duration: planet.duration,
                      repeat: Infinity,
                      ease: "linear",
                      delay: delay + planet.delay
                    }}
                    style={{
                      originX: `${200 + planet.orbitRadius * Math.cos(angle)}px`,
                      originY: `${200 + planet.orbitRadius * Math.sin(angle)}px`
                    }}
                  >
                    <text
                      x={200 + planet.orbitRadius * Math.cos(angle)}
                      y={200 + planet.orbitRadius * Math.sin(angle) + planet.size / 2 + 15}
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
              cx="200"
              cy="200"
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
            />
          ))}

          {/* Core glow background */}
          <motion.circle
            cx="200"
            cy="200"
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
          />

          {/* Core inner circle */}
          <motion.circle
            cx="200"
            cy="200"
            r="40"
            fill="rgba(59, 130, 246, 0.9)"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.6, delay: delay + 0.7 }}
          />

          {/* Core border */}
          <motion.circle
            cx="200"
            cy="200"
            r="40"
            fill="none"
            stroke="rgba(255, 255, 255, 0.5)"
            strokeWidth="2"
            initial={{ scale: 0 }}
            animate={{
              scale: 1,
              rotate: 360
            }}
            transition={{
              scale: { duration: 0.6, delay: delay + 0.7 },
              rotate: { duration: 20, repeat: Infinity, ease: "linear" }
            }}
            strokeDasharray="4 4"
          />

          {/* AI Text */}
          <motion.text
            x="200"
            y="200"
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
            const radius = 55;

            return (
              <motion.circle
                key={`particle-${i}`}
                r="2"
                fill="rgba(147, 197, 253, 1)"
                filter="url(#planetGlow)"
                initial={{ opacity: 0 }}
                animate={{
                  opacity: [0, 1, 0],
                  cx: [
                    200 + radius * Math.cos(particleAngle),
                    200 + (radius + 10) * Math.cos(particleAngle),
                    200 + radius * Math.cos(particleAngle)
                  ],
                  cy: [
                    200 + radius * Math.sin(particleAngle),
                    200 + (radius + 10) * Math.sin(particleAngle),
                    200 + radius * Math.sin(particleAngle)
                  ],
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

          {/* Energy beams to planets */}
          {planets.slice(0, 3).map((planet, i) => {
            const angle = (i * 72) * (Math.PI / 180);

            return (
              <motion.line
                key={`beam-${i}`}
                x1="200"
                y1="200"
                x2={200 + planet.orbitRadius * Math.cos(angle)}
                y2={200 + planet.orbitRadius * Math.sin(angle)}
                stroke={planet.color}
                strokeWidth="2"
                opacity="0"
                filter="url(#planetGlow)"
                animate={{
                  opacity: [0, 0.6, 0],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  delay: delay + 3 + i * 1.5,
                  ease: "easeInOut",
                  repeatDelay: 3
                }}
              />
            );
          })}
        </g>

        {/* Connection lines between some planets */}
        {planets.slice(0, 3).map((planet, i) => {
          const nextPlanet = planets[(i + 1) % 3];
          const angle1 = (i * 72) * (Math.PI / 180);
          const angle2 = ((i + 1) * 72) * (Math.PI / 180);

          return (
            <motion.line
              key={`connection-${i}`}
              x1={200 + planet.orbitRadius * Math.cos(angle1)}
              y1={200 + planet.orbitRadius * Math.sin(angle1)}
              x2={200 + nextPlanet.orbitRadius * Math.cos(angle2)}
              y2={200 + nextPlanet.orbitRadius * Math.sin(angle2)}
              stroke="rgba(96, 165, 250, 0.2)"
              strokeWidth="1"
              strokeDasharray="3 3"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{
                pathLength: [0, 1, 0],
                opacity: [0, 0.5, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: delay + 4 + i * 0.8,
                ease: "easeInOut",
                repeatDelay: 2
              }}
            />
          );
        })}
      </svg>
    </div>
  );
}
