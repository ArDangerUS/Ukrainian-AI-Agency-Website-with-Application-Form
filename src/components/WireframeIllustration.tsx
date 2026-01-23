import React from 'react';
import { motion } from 'framer-motion';
type WireframeIllustrationProps = {
  type: 'brain' | 'robot' | 'network' | 'chip';
  className?: string;
  delay?: number;
};
export function WireframeIllustration({
  type,
  className = '',
  delay = 0
}: WireframeIllustrationProps) {
  const pathVariants = {
    hidden: {
      pathLength: 0,
      opacity: 0
    },
    visible: (i: number) => ({
      pathLength: 1,
      opacity: 1,
      transition: {
        pathLength: {
          duration: 1.5,
          delay: delay + i * 0.15,
          ease: 'easeInOut'
        },
        opacity: {
          duration: 0.3,
          delay: delay + i * 0.15
        }
      }
    })
  };
  const circleVariants = {
    hidden: {
      scale: 0,
      opacity: 0
    },
    visible: (i: number) => ({
      scale: 1,
      opacity: 1,
      transition: {
        duration: 0.4,
        delay: delay + 1.5 + i * 0.1,
        ease: 'backOut'
      }
    })
  };
  const pulseVariants = {
    visible: {
      scale: [1, 1.2, 1],
      opacity: [0.5, 1, 0.5],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: 'easeInOut'
      }
    }
  };
  // Neural nodes positions for the brain
  const neuralNodes = [
  {
    x: 60,
    y: 60,
    id: 0
  },
  {
    x: 140,
    y: 60,
    id: 1
  },
  {
    x: 50,
    y: 100,
    id: 2
  },
  {
    x: 150,
    y: 100,
    id: 3
  },
  {
    x: 70,
    y: 140,
    id: 4
  },
  {
    x: 130,
    y: 140,
    id: 5
  },
  {
    x: 100,
    y: 80,
    id: 6
  },
  {
    x: 100,
    y: 120,
    id: 7
  }];

  // Connection paths for neural impulses
  const connectionPaths = [
  {
    from: 0,
    to: 6,
    path: 'M60 60 Q80 70 100 80'
  },
  {
    from: 1,
    to: 6,
    path: 'M140 60 Q120 70 100 80'
  },
  {
    from: 2,
    to: 7,
    path: 'M50 100 Q75 110 100 120'
  },
  {
    from: 3,
    to: 7,
    path: 'M150 100 Q125 110 100 120'
  },
  {
    from: 6,
    to: 7,
    path: 'M100 80 L100 120'
  },
  {
    from: 4,
    to: 7,
    path: 'M70 140 Q85 130 100 120'
  },
  {
    from: 5,
    to: 7,
    path: 'M130 140 Q115 130 100 120'
  },
  {
    from: 0,
    to: 2,
    path: 'M60 60 Q55 80 50 100'
  },
  {
    from: 1,
    to: 3,
    path: 'M140 60 Q145 80 150 100'
  }];

  if (type === 'brain') {
    return (
      <motion.svg
        viewBox="0 0 200 200"
        className={`${className}`}
        initial="hidden"
        animate="visible">

        {/* Glow filters */}
        <defs>
          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="strongGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="6" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <linearGradient
            id="impulseGradient"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="0%">

            <stop offset="0%" stopColor="rgba(59, 130, 246, 0)" />
            <stop offset="50%" stopColor="rgba(59, 130, 246, 1)" />
            <stop offset="100%" stopColor="rgba(59, 130, 246, 0)" />
          </linearGradient>
          <radialGradient id="nodeGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(59, 130, 246, 0.8)" />
            <stop offset="100%" stopColor="rgba(59, 130, 246, 0)" />
          </radialGradient>
        </defs>

        {/* Scanning line effect */}
        <motion.line
          x1="30"
          y1="0"
          x2="170"
          y2="0"
          stroke="rgba(59, 130, 246, 0.3)"
          strokeWidth="2"
          initial={{
            y1: 20,
            y2: 20,
            opacity: 0
          }}
          animate={{
            y1: [20, 180, 20],
            y2: [20, 180, 20],
            opacity: [0, 0.5, 0.5, 0]
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: 'linear',
            delay: delay + 2
          }} />


        {/* Outer glow ring */}
        <motion.circle
          cx="100"
          cy="100"
          r="85"
          fill="none"
          stroke="rgba(59, 130, 246, 0.1)"
          strokeWidth="1"
          initial={{
            scale: 0.8,
            opacity: 0
          }}
          animate={{
            scale: [0.8, 1, 0.8],
            opacity: [0, 0.3, 0]
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: delay + 1
          }} />


        {/* Second pulsing ring */}
        <motion.circle
          cx="100"
          cy="100"
          r="75"
          fill="none"
          stroke="rgba(59, 130, 246, 0.15)"
          strokeWidth="1"
          initial={{
            scale: 0.9,
            opacity: 0
          }}
          animate={{
            scale: [0.9, 1.1, 0.9],
            opacity: [0, 0.4, 0]
          }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: delay + 1.5
          }} />


        {/* Brain outline */}
        <motion.path
          d="M100 20 C60 20 30 50 30 90 C30 130 50 160 70 170 C80 175 90 180 100 180 C110 180 120 175 130 170 C150 160 170 130 170 90 C170 50 140 20 100 20"
          fill="none"
          stroke="rgba(37, 99, 235, 0.8)"
          strokeWidth="1.5"
          variants={pathVariants}
          custom={0}
          filter="url(#glow)" />


        {/* Brain folds - left */}
        <motion.path
          d="M50 70 Q70 60 80 80 Q90 100 70 110"
          fill="none"
          stroke="rgba(255, 255, 255, 0.6)"
          strokeWidth="1"
          variants={pathVariants}
          custom={1} />

        <motion.path
          d="M45 100 Q65 90 75 110 Q85 130 60 140"
          fill="none"
          stroke="rgba(255, 255, 255, 0.6)"
          strokeWidth="1"
          variants={pathVariants}
          custom={2} />


        {/* Brain folds - right */}
        <motion.path
          d="M150 70 Q130 60 120 80 Q110 100 130 110"
          fill="none"
          stroke="rgba(255, 255, 255, 0.6)"
          strokeWidth="1"
          variants={pathVariants}
          custom={3} />

        <motion.path
          d="M155 100 Q135 90 125 110 Q115 130 140 140"
          fill="none"
          stroke="rgba(255, 255, 255, 0.6)"
          strokeWidth="1"
          variants={pathVariants}
          custom={4} />


        {/* Additional neural pathways */}
        <motion.path
          d="M60 60 Q100 50 140 60"
          fill="none"
          stroke="rgba(59, 130, 246, 0.3)"
          strokeWidth="0.5"
          strokeDasharray="2 4"
          variants={pathVariants}
          custom={5} />

        <motion.path
          d="M50 100 Q100 95 150 100"
          fill="none"
          stroke="rgba(59, 130, 246, 0.3)"
          strokeWidth="0.5"
          strokeDasharray="2 4"
          variants={pathVariants}
          custom={5.5} />

        <motion.path
          d="M70 140 Q100 145 130 140"
          fill="none"
          stroke="rgba(59, 130, 246, 0.3)"
          strokeWidth="0.5"
          strokeDasharray="2 4"
          variants={pathVariants}
          custom={6} />


        {/* Center divide */}
        <motion.path
          d="M100 30 L100 170"
          fill="none"
          stroke="rgba(37, 99, 235, 0.5)"
          strokeWidth="1"
          strokeDasharray="4 4"
          variants={pathVariants}
          custom={5} />


        {/* Connection lines between nodes (base layer) */}
        <motion.path
          d="M60 60 L100 80 L140 60 M50 100 L100 100 L150 100 M70 140 L100 120 L130 140"
          fill="none"
          stroke="rgba(255, 255, 255, 0.2)"
          strokeWidth="0.5"
          variants={pathVariants}
          custom={6} />


        {/* Animated neural impulses along paths */}
        {connectionPaths.map((conn, i) =>
        <motion.circle
          key={`impulse-${i}`}
          r="2"
          fill="rgba(59, 130, 246, 0.9)"
          filter="url(#glow)"
          initial={{
            opacity: 0
          }}
          animate={{
            opacity: [0, 1, 1, 0],
            offsetDistance: ['0%', '100%']
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            delay: delay + 2 + i * 0.4,
            ease: 'easeInOut',
            repeatDelay: 2
          }}
          style={{
            offsetPath: `path('${conn.path}')`
          }} />

        )}

        {/* Neural connection nodes with firing animation */}
        {neuralNodes.map((node, i) =>
        <g key={`node-group-${i}`}>
            {/* Firing glow effect */}
            <motion.circle
            cx={node.x}
            cy={node.y}
            r="12"
            fill="url(#nodeGlow)"
            initial={{
              scale: 0,
              opacity: 0
            }}
            animate={{
              scale: [0, 1.5, 0],
              opacity: [0, 0.6, 0]
            }}
            transition={{
              duration: 1,
              repeat: Infinity,
              delay: delay + 2.5 + i * 0.7 % 3,
              repeatDelay: 2 + i % 3
            }} />

            {/* Main node */}
            <motion.circle
            cx={node.x}
            cy={node.y}
            r="4"
            fill="rgba(37, 99, 235, 0.8)"
            variants={circleVariants}
            custom={i} />

            {/* Node pulse on fire */}
            <motion.circle
            cx={node.x}
            cy={node.y}
            r="4"
            fill="rgba(255, 255, 255, 0.8)"
            initial={{
              scale: 1,
              opacity: 0
            }}
            animate={{
              scale: [1, 1.8, 1],
              opacity: [0, 0.8, 0]
            }}
            transition={{
              duration: 0.5,
              repeat: Infinity,
              delay: delay + 2.5 + i * 0.7 % 3,
              repeatDelay: 2 + i % 3
            }} />

          </g>
        )}

        {/* Pulsing center node with enhanced effects */}
        <motion.circle
          cx="100"
          cy="100"
          r="20"
          fill="url(#nodeGlow)"
          initial={{
            scale: 0
          }}
          animate={{
            scale: [0.5, 1, 0.5],
            opacity: [0.3, 0.6, 0.3]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: delay + 1.5
          }} />

        <motion.circle
          cx="100"
          cy="100"
          r="8"
          fill="rgba(37, 99, 235, 0.6)"
          variants={pulseVariants}
          animate="visible"
          filter="url(#strongGlow)" />

        <motion.circle
          cx="100"
          cy="100"
          r="4"
          fill="rgba(255, 255, 255, 0.9)"
          initial={{
            scale: 0
          }}
          animate={{
            scale: [1, 1.2, 1]
          }}
          transition={{
            duration: 1,
            repeat: Infinity,
            ease: 'easeInOut'
          }} />


        {/* Orbiting particles */}
        {[0, 1, 2].map((i) =>
        <motion.circle
          key={`orbit-${i}`}
          r="2"
          fill="rgba(59, 130, 246, 0.7)"
          filter="url(#glow)"
          initial={{
            opacity: 0
          }}
          animate={{
            opacity: [0, 1, 1, 0]
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            delay: delay + 2 + i * 1.3
          }}
          style={{
            offsetPath: `path('M100 40 A60 60 0 1 1 99.9 40')`,
            offsetRotate: '0deg'
          }}>

            <animateMotion
            dur={`${4 + i}s`}
            repeatCount="indefinite"
            path="M100 40 A60 60 0 1 1 99.9 40"
            begin={`${delay + 2 + i * 1.3}s`} />

          </motion.circle>
        )}

        {/* Spark effects */}
        {[
        {
          x: 75,
          y: 55
        },
        {
          x: 125,
          y: 55
        },
        {
          x: 65,
          y: 120
        },
        {
          x: 135,
          y: 120
        },
        {
          x: 100,
          y: 150
        }].
        map((spark, i) =>
        <motion.g key={`spark-${i}`}>
            <motion.line
            x1={spark.x - 3}
            y1={spark.y}
            x2={spark.x + 3}
            y2={spark.y}
            stroke="rgba(255, 255, 255, 0.8)"
            strokeWidth="1"
            initial={{
              opacity: 0,
              scale: 0
            }}
            animate={{
              opacity: [0, 1, 0],
              scale: [0, 1, 0]
            }}
            transition={{
              duration: 0.3,
              repeat: Infinity,
              delay: delay + 3 + i * 0.8,
              repeatDelay: 3 + i % 2
            }} />

            <motion.line
            x1={spark.x}
            y1={spark.y - 3}
            x2={spark.x}
            y2={spark.y + 3}
            stroke="rgba(255, 255, 255, 0.8)"
            strokeWidth="1"
            initial={{
              opacity: 0,
              scale: 0
            }}
            animate={{
              opacity: [0, 1, 0],
              scale: [0, 1, 0]
            }}
            transition={{
              duration: 0.3,
              repeat: Infinity,
              delay: delay + 3 + i * 0.8,
              repeatDelay: 3 + i % 2
            }} />

          </motion.g>
        )}

        {/* Data stream particles */}
        {[0, 1, 2, 3].map((i) =>
        <motion.rect
          key={`data-${i}`}
          width="2"
          height="4"
          fill="rgba(59, 130, 246, 0.6)"
          initial={{
            opacity: 0
          }}
          animate={{
            opacity: [0, 0.8, 0],
            y: [30, 170],
            x: [40 + i * 35, 40 + i * 35]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            delay: delay + 2.5 + i * 0.5,
            ease: 'linear'
          }} />

        )}

        {/* Electric arc effect */}
        <motion.path
          d="M60 60 Q80 55 85 70 Q90 85 100 80"
          fill="none"
          stroke="rgba(147, 197, 253, 0.8)"
          strokeWidth="1"
          filter="url(#glow)"
          initial={{
            pathLength: 0,
            opacity: 0
          }}
          animate={{
            pathLength: [0, 1, 0],
            opacity: [0, 1, 0]
          }}
          transition={{
            duration: 0.5,
            repeat: Infinity,
            delay: delay + 3,
            repeatDelay: 4
          }} />

        <motion.path
          d="M140 60 Q120 55 115 70 Q110 85 100 80"
          fill="none"
          stroke="rgba(147, 197, 253, 0.8)"
          strokeWidth="1"
          filter="url(#glow)"
          initial={{
            pathLength: 0,
            opacity: 0
          }}
          animate={{
            pathLength: [0, 1, 0],
            opacity: [0, 1, 0]
          }}
          transition={{
            duration: 0.5,
            repeat: Infinity,
            delay: delay + 5,
            repeatDelay: 4
          }} />

      </motion.svg>);

  }
  if (type === 'network') {
    return (
      <motion.svg
        viewBox="0 0 200 200"
        className={`${className}`}
        initial="hidden"
        animate="visible">

        {/* Central hub */}
        <motion.circle
          cx="100"
          cy="100"
          r="20"
          fill="none"
          stroke="rgba(37, 99, 235, 0.8)"
          strokeWidth="2"
          variants={pathVariants}
          custom={0} />


        {/* Outer nodes */}
        {[0, 60, 120, 180, 240, 300].map((angle, i) => {
          const x = 100 + 70 * Math.cos(angle * Math.PI / 180);
          const y = 100 + 70 * Math.sin(angle * Math.PI / 180);
          return (
            <motion.g key={i}>
              <motion.line
                x1="100"
                y1="100"
                x2={x}
                y2={y}
                stroke="rgba(255, 255, 255, 0.4)"
                strokeWidth="1"
                variants={pathVariants}
                custom={i + 1} />

              <motion.circle
                cx={x}
                cy={y}
                r="12"
                fill="none"
                stroke="rgba(37, 99, 235, 0.6)"
                strokeWidth="1.5"
                variants={circleVariants}
                custom={i} />

              <motion.circle
                cx={x}
                cy={y}
                r="4"
                fill="rgba(37, 99, 235, 0.8)"
                variants={circleVariants}
                custom={i + 0.5} />

            </motion.g>);

        })}

        {/* Pulsing data flow */}
        <motion.circle
          cx="100"
          cy="100"
          r="6"
          fill="rgba(59, 130, 246, 0.8)"
          variants={pulseVariants}
          animate="visible" />

      </motion.svg>);

  }
  if (type === 'chip') {
    return (
      <motion.svg
        viewBox="0 0 200 200"
        className={`${className}`}
        initial="hidden"
        animate="visible">

        {/* Main chip body */}
        <motion.rect
          x="50"
          y="50"
          width="100"
          height="100"
          fill="none"
          stroke="rgba(37, 99, 235, 0.8)"
          strokeWidth="2"
          variants={pathVariants}
          custom={0} />


        {/* Inner circuit */}
        <motion.rect
          x="70"
          y="70"
          width="60"
          height="60"
          fill="none"
          stroke="rgba(255, 255, 255, 0.5)"
          strokeWidth="1"
          variants={pathVariants}
          custom={1} />


        {/* Pins - top */}
        {[65, 85, 105, 125].map((x, i) =>
        <motion.line
          key={`t-${i}`}
          x1={x}
          y1="50"
          x2={x}
          y2="30"
          stroke="rgba(255, 255, 255, 0.6)"
          strokeWidth="2"
          variants={pathVariants}
          custom={2 + i * 0.2} />

        )}

        {/* Pins - bottom */}
        {[65, 85, 105, 125].map((x, i) =>
        <motion.line
          key={`b-${i}`}
          x1={x}
          y1="150"
          x2={x}
          y2="170"
          stroke="rgba(255, 255, 255, 0.6)"
          strokeWidth="2"
          variants={pathVariants}
          custom={3 + i * 0.2} />

        )}

        {/* Pins - left */}
        {[65, 85, 105, 125].map((y, i) =>
        <motion.line
          key={`l-${i}`}
          x1="50"
          y1={y}
          x2="30"
          y2={y}
          stroke="rgba(255, 255, 255, 0.6)"
          strokeWidth="2"
          variants={pathVariants}
          custom={4 + i * 0.2} />

        )}

        {/* Pins - right */}
        {[65, 85, 105, 125].map((y, i) =>
        <motion.line
          key={`r-${i}`}
          x1="150"
          y1={y}
          x2="170"
          y2={y}
          stroke="rgba(255, 255, 255, 0.6)"
          strokeWidth="2"
          variants={pathVariants}
          custom={5 + i * 0.2} />

        )}

        {/* Center core */}
        <motion.circle
          cx="100"
          cy="100"
          r="15"
          fill="none"
          stroke="rgba(37, 99, 235, 0.6)"
          strokeWidth="1.5"
          variants={circleVariants}
          custom={0} />

        <motion.circle
          cx="100"
          cy="100"
          r="6"
          fill="rgba(37, 99, 235, 0.8)"
          variants={pulseVariants}
          animate="visible" />

      </motion.svg>);

  }
  // Robot type
  return (
    <motion.svg
      viewBox="0 0 200 200"
      className={`${className}`}
      initial="hidden"
      animate="visible">

      {/* Head */}
      <motion.rect
        x="60"
        y="30"
        width="80"
        height="60"
        rx="10"
        fill="none"
        stroke="rgba(37, 99, 235, 0.8)"
        strokeWidth="2"
        variants={pathVariants}
        custom={0} />


      {/* Eyes */}
      <motion.circle
        cx="85"
        cy="55"
        r="8"
        fill="none"
        stroke="rgba(255, 255, 255, 0.7)"
        strokeWidth="1.5"
        variants={circleVariants}
        custom={0} />

      <motion.circle
        cx="115"
        cy="55"
        r="8"
        fill="none"
        stroke="rgba(255, 255, 255, 0.7)"
        strokeWidth="1.5"
        variants={circleVariants}
        custom={1} />


      {/* Eye pupils */}
      <motion.circle
        cx="85"
        cy="55"
        r="3"
        fill="rgba(37, 99, 235, 0.8)"
        variants={pulseVariants}
        animate="visible" />

      <motion.circle
        cx="115"
        cy="55"
        r="3"
        fill="rgba(37, 99, 235, 0.8)"
        variants={pulseVariants}
        animate="visible" />


      {/* Antenna */}
      <motion.line
        x1="100"
        y1="30"
        x2="100"
        y2="15"
        stroke="rgba(255, 255, 255, 0.6)"
        strokeWidth="2"
        variants={pathVariants}
        custom={1} />

      <motion.circle
        cx="100"
        cy="12"
        r="5"
        fill="rgba(37, 99, 235, 0.8)"
        variants={circleVariants}
        custom={2} />


      {/* Neck */}
      <motion.rect
        x="90"
        y="90"
        width="20"
        height="15"
        fill="none"
        stroke="rgba(255, 255, 255, 0.5)"
        strokeWidth="1"
        variants={pathVariants}
        custom={2} />


      {/* Body */}
      <motion.rect
        x="55"
        y="105"
        width="90"
        height="70"
        rx="5"
        fill="none"
        stroke="rgba(37, 99, 235, 0.8)"
        strokeWidth="2"
        variants={pathVariants}
        custom={3} />


      {/* Chest panel */}
      <motion.rect
        x="75"
        y="115"
        width="50"
        height="40"
        fill="none"
        stroke="rgba(255, 255, 255, 0.4)"
        strokeWidth="1"
        variants={pathVariants}
        custom={4} />


      {/* Chest lights */}
      {[125, 135, 145].map((y, i) =>
      <motion.circle
        key={i}
        cx="100"
        cy={y}
        r="3"
        fill="rgba(37, 99, 235, 0.6)"
        variants={circleVariants}
        custom={i + 3} />

      )}

      {/* Arms */}
      <motion.path
        d="M55 115 L35 115 L35 155 L45 155"
        fill="none"
        stroke="rgba(255, 255, 255, 0.6)"
        strokeWidth="1.5"
        variants={pathVariants}
        custom={5} />

      <motion.path
        d="M145 115 L165 115 L165 155 L155 155"
        fill="none"
        stroke="rgba(255, 255, 255, 0.6)"
        strokeWidth="1.5"
        variants={pathVariants}
        custom={5} />

    </motion.svg>);

}