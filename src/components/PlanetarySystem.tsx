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
          // Calculate animation values for full rotation
          const startAngleRad = (planet.startAngle * Math.PI) / 180;
          const endAngleRad = startAngleRad + 2 * Math.PI;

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
                {/* Planet glow trail */}
                <motion.circle
                  r={planet.size / 2 + 8}
                  fill={planet.color}
                  opacity="0.2"
                  filter="url(#planetGlow)"
                  animate={{
                    cx: [
                      centerX + planet.orbitRadius * Math.cos(startAngleRad),
                      centerX + planet.orbitRadius * Math.cos(endAngleRad),
                    ],
                    cy: [
                      centerY + planet.orbitRadius * Math.sin(startAngleRad),
                      centerY + planet.orbitRadius * Math.sin(endAngleRad),
                    ],
                  }}
                  transition={{
                    duration: planet.duration,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                />

                {/* Planet outer ring */}
                <motion.circle
                  r={planet.size / 2 + 3}
                  fill="none"
                  stroke={planet.color}
                  strokeWidth="2"
                  animate={{
                    cx: [
                      centerX + planet.orbitRadius * Math.cos(startAngleRad),
                      centerX + planet.orbitRadius * Math.cos(endAngleRad),
                    ],
                    cy: [
                      centerY + planet.orbitRadius * Math.sin(startAngleRad),
                      centerY + planet.orbitRadius * Math.sin(endAngleRad),
                    ],
                    opacity: [0.6, 0.9, 0.6],
                    scale: [1, 1.15, 1],
                  }}
                  transition={{
                    cx: { duration: planet.duration, repeat: Infinity, ease: "linear" },
                    cy: { duration: planet.duration, repeat: Infinity, ease: "linear" },
                    opacity: { duration: 2, repeat: Infinity, ease: "easeInOut" },
                    scale: { duration: 2, repeat: Infinity, ease: "easeInOut" },
                  }}
                />

                {/* Planet body */}
                <motion.circle
                  r={planet.size / 2}
                  fill={planet.color}
                  filter="url(#planetGlow)"
                  animate={{
                    cx: [
                      centerX + planet.orbitRadius * Math.cos(startAngleRad),
                      centerX + planet.orbitRadius * Math.cos(endAngleRad),
                    ],
                    cy: [
                      centerY + planet.orbitRadius * Math.sin(startAngleRad),
                      centerY + planet.orbitRadius * Math.sin(endAngleRad),
                    ],
                    scale: [1, 1.08, 1],
                  }}
                  transition={{
                    cx: { duration: planet.duration, repeat: Infinity, ease: "linear" },
                    cy: { duration: planet.duration, repeat: Infinity, ease: "linear" },
                    scale: { duration: 2, repeat: Infinity, ease: "easeInOut" },
                  }}
                />

                {/* Icon - using foreignObject to keep upright */}
                <motion.g
                  animate={{
                    x: [
                      centerX + planet.orbitRadius * Math.cos(startAngleRad),
                      centerX + planet.orbitRadius * Math.cos(endAngleRad),
                    ],
                    y: [
                      centerY + planet.orbitRadius * Math.sin(startAngleRad),
                      centerY + planet.orbitRadius * Math.sin(endAngleRad),
                    ],
                  }}
                  transition={{
                    duration: planet.duration,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                >
                  <text
                    x="0"
                    y="0"
                    fontSize="20"
                    textAnchor="middle"
                    dominantBaseline="central"
                  >
                    {planet.icon}
                  </text>
                </motion.g>

                {/* Planet label */}
                <motion.g
                  animate={{
                    x: [
                      centerX + planet.orbitRadius * Math.cos(startAngleRad),
                      centerX + planet.orbitRadius * Math.cos(endAngleRad),
                    ],
                    y: [
                      centerY + planet.orbitRadius * Math.sin(startAngleRad) + planet.size / 2 + 15,
                      centerY + planet.orbitRadius * Math.sin(endAngleRad) + planet.size / 2 + 15,
                    ],
                  }}
                  transition={{
                    duration: planet.duration,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                >
                  <text
                    x="0"
                    y="0"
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
          />

          {/* Core border */}
          <motion.circle
            cx={centerX}
            cy={centerY}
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
                    centerX + radius * Math.cos(particleAngle),
                    centerX + (radius + 10) * Math.cos(particleAngle),
                    centerX + radius * Math.cos(particleAngle)
                  ],
                  cy: [
                    centerY + radius * Math.sin(particleAngle),
                    centerY + (radius + 10) * Math.sin(particleAngle),
                    centerY + radius * Math.sin(particleAngle)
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
            const startAngleRad = (planet.startAngle * Math.PI) / 180;
            const endAngleRad = startAngleRad + 2 * Math.PI;

            return (
              <motion.line
                key={`beam-${i}`}
                x1={centerX}
                y1={centerY}
                stroke={planet.color}
                strokeWidth="2"
                opacity="0"
                filter="url(#planetGlow)"
                animate={{
                  x2: [
                    centerX + planet.orbitRadius * Math.cos(startAngleRad),
                    centerX + planet.orbitRadius * Math.cos(endAngleRad),
                  ],
                  y2: [
                    centerY + planet.orbitRadius * Math.sin(startAngleRad),
                    centerY + planet.orbitRadius * Math.sin(endAngleRad),
                  ],
                  opacity: [0, 0.6, 0],
                }}
                transition={{
                  x2: { duration: planet.duration, repeat: Infinity, ease: "linear" },
                  y2: { duration: planet.duration, repeat: Infinity, ease: "linear" },
                  opacity: {
                    duration: 1.5,
                    repeat: Infinity,
                    delay: delay + 3 + i * 1.5,
                    ease: "easeInOut",
                    repeatDelay: 3
                  }
                }}
              />
            );
          })}
        </g>

        {/* Connection lines between some planets */}
        {planets.slice(0, 3).map((planet, i) => {
          const nextPlanet = planets[(i + 1) % 3];
          const angle1Start = (planet.startAngle * Math.PI) / 180;
          const angle1End = angle1Start + 2 * Math.PI;
          const angle2Start = (nextPlanet.startAngle * Math.PI) / 180;
          const angle2End = angle2Start + 2 * Math.PI;

          return (
            <motion.line
              key={`connection-${i}`}
              stroke="rgba(96, 165, 250, 0.2)"
              strokeWidth="1"
              strokeDasharray="3 3"
              initial={{ opacity: 0 }}
              animate={{
                x1: [
                  centerX + planet.orbitRadius * Math.cos(angle1Start),
                  centerX + planet.orbitRadius * Math.cos(angle1End),
                ],
                y1: [
                  centerY + planet.orbitRadius * Math.sin(angle1Start),
                  centerY + planet.orbitRadius * Math.sin(angle1End),
                ],
                x2: [
                  centerX + nextPlanet.orbitRadius * Math.cos(angle2Start),
                  centerX + nextPlanet.orbitRadius * Math.cos(angle2End),
                ],
                y2: [
                  centerY + nextPlanet.orbitRadius * Math.sin(angle2Start),
                  centerY + nextPlanet.orbitRadius * Math.sin(angle2End),
                ],
                opacity: [0, 0.5, 0],
              }}
              transition={{
                x1: { duration: planet.duration, repeat: Infinity, ease: "linear" },
                y1: { duration: planet.duration, repeat: Infinity, ease: "linear" },
                x2: { duration: nextPlanet.duration, repeat: Infinity, ease: "linear" },
                y2: { duration: nextPlanet.duration, repeat: Infinity, ease: "linear" },
                opacity: {
                  duration: 3,
                  repeat: Infinity,
                  delay: delay + 4 + i * 0.8,
                  ease: "easeInOut",
                  repeatDelay: 2
                }
              }}
            />
          );
        })}
      </svg>
    </div>
  );
}
