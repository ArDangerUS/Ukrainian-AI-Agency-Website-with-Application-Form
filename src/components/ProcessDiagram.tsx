import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
type ProcessStep = {
  title: string;
  description: string;
  code: string;
};
type ProcessDiagramProps = {
  steps: ProcessStep[];
};
export function ProcessDiagram({ steps }: ProcessDiagramProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, {
    once: true,
    margin: '-50px'
  });
  const lineVariants = {
    hidden: {
      pathLength: 0,
      opacity: 0
    },
    visible: (i: number) => ({
      pathLength: 1,
      opacity: 1,
      transition: {
        pathLength: {
          duration: 0.8,
          delay: i * 0.3 + 0.5,
          ease: 'easeInOut'
        },
        opacity: {
          duration: 0.2,
          delay: i * 0.3 + 0.5
        }
      }
    })
  };
  const nodeVariants = {
    hidden: {
      scale: 0,
      opacity: 0
    },
    visible: (i: number) => ({
      scale: 1,
      opacity: 1,
      transition: {
        duration: 0.4,
        delay: i * 0.3,
        ease: 'backOut'
      }
    })
  };
  const contentVariants = {
    hidden: {
      opacity: 0,
      y: 10
    },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        delay: i * 0.3 + 0.2
      }
    })
  };
  const measurementVariants = {
    hidden: {
      opacity: 0,
      scaleX: 0
    },
    visible: (i: number) => ({
      opacity: 1,
      scaleX: 1,
      transition: {
        duration: 0.4,
        delay: i * 0.3 + 0.6
      }
    })
  };
  return (
    <div ref={ref} className="relative py-8">
      {/* Desktop layout */}
      <div className="hidden md:block">
        <svg
          className="absolute top-1/2 left-0 w-full h-20 -translate-y-1/2 pointer-events-none"
          preserveAspectRatio="none">

          {/* Connection lines between nodes */}
          {steps.slice(0, -1).map((_, i) =>
          <motion.line
            key={i}
            x1={`${(i + 1) * (100 / steps.length) - 100 / steps.length / 2}%`}
            y1="50%"
            x2={`${(i + 2) * (100 / steps.length) - 100 / steps.length / 2}%`}
            y2="50%"
            stroke="rgba(37, 99, 235, 0.5)"
            strokeWidth="2"
            strokeDasharray="8 4"
            variants={lineVariants}
            custom={i}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'} />

          )}

          {/* Animated data flow dots */}
          {steps.slice(0, -1).map((_, i) =>
          <motion.circle
            key={`dot-${i}`}
            r="4"
            fill="rgba(59, 130, 246, 0.8)"
            initial={{
              opacity: 0
            }}
            animate={
            isInView ?
            {
              opacity: [0, 1, 0],
              cx: [
              `${(i + 1) * (100 / steps.length) - 100 / steps.length / 2}%`,
              `${(i + 2) * (100 / steps.length) - 100 / steps.length / 2}%`],

              cy: '50%'
            } :
            {}
            }
            transition={{
              duration: 2,
              delay: i * 0.5 + 2,
              repeat: Infinity,
              repeatDelay: 2
            }} />

          )}
        </svg>

        <div className="grid grid-cols-4 gap-6 relative z-10">
          {steps.map((step, i) =>
          <motion.div
            key={i}
            className="flex flex-col items-center text-center"
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}>

              {/* Node circle */}
              <motion.div
              className="relative mb-6"
              variants={nodeVariants}
              custom={i}>

                <div className="w-20 h-20 rounded-full border-2 border-blue-500 bg-[#0A1628] flex items-center justify-center">
                  <span className="font-mono text-2xl text-blue-400 font-bold">
                    {(i + 1).toString().padStart(2, '0')}
                  </span>
                </div>
                {/* Pulse ring */}
                <motion.div
                className="absolute inset-0 rounded-full border border-blue-400"
                animate={{
                  scale: [1, 1.3, 1],
                  opacity: [0.5, 0, 0.5]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.3
                }} />

              </motion.div>

              {/* Content */}
              <motion.div variants={contentVariants} custom={i}>
                <div className="font-mono text-[10px] text-blue-400/60 mb-2 tracking-wider">
                  {step.code}
                </div>
                <h4 className="text-lg font-semibold text-white mb-2">
                  {step.title}
                </h4>
                <p className="text-sm text-gray-400">{step.description}</p>
              </motion.div>

              {/* Measurement indicator */}
              <motion.div
              className="mt-4 flex items-center gap-2"
              variants={measurementVariants}
              custom={i}
              style={{
                transformOrigin: 'center'
              }}>

                <div className="w-2 h-2 border border-blue-400/50" />
                <div className="w-12 h-px bg-blue-400/30" />
                <span className="font-mono text-[9px] text-blue-400/50">
                  {(i + 1) * 25}%
                </span>
                <div className="w-12 h-px bg-blue-400/30" />
                <div className="w-2 h-2 border border-blue-400/50" />
              </motion.div>
            </motion.div>
          )}
        </div>
      </div>

      {/* Mobile layout - vertical */}
      <div className="md:hidden space-y-8">
        {steps.map((step, i) =>
        <motion.div
          key={i}
          className="relative pl-16"
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}>

            {/* Vertical line */}
            {i < steps.length - 1 &&
          <motion.div
            className="absolute left-7 top-16 w-0.5 h-full bg-blue-500/30"
            variants={lineVariants}
            custom={i}
            style={{
              transformOrigin: 'top'
            }} />

          }

            {/* Node */}
            <motion.div
            className="absolute left-0 top-0 w-14 h-14 rounded-full border-2 border-blue-500 bg-[#0A1628] flex items-center justify-center"
            variants={nodeVariants}
            custom={i}>

              <span className="font-mono text-lg text-blue-400 font-bold">
                {(i + 1).toString().padStart(2, '0')}
              </span>
            </motion.div>

            {/* Content */}
            <motion.div variants={contentVariants} custom={i}>
              <div className="font-mono text-[10px] text-blue-400/60 mb-1 tracking-wider">
                {step.code}
              </div>
              <h4 className="text-lg font-semibold text-white mb-1">
                {step.title}
              </h4>
              <p className="text-sm text-gray-400">{step.description}</p>
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>);

}