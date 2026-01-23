import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
type ProjectCardProps = {
  title: string;
  category: string;
  metrics: {
    label: string;
    value: string;
  }[];
  code: string;
  index: number;
};
export function ProjectCard({
  title,
  category,
  metrics,
  code,
  index
}: ProjectCardProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, {
    once: true,
    margin: '-50px'
  });
  const cardVariants = {
    hidden: {
      opacity: 0,
      y: 30
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        delay: index * 0.15,
        ease: 'easeOut'
      }
    }
  };
  const lineVariants = {
    hidden: {
      scaleX: 0
    },
    visible: {
      scaleX: 1,
      transition: {
        duration: 0.8,
        delay: index * 0.15 + 0.3,
        ease: 'easeOut'
      }
    }
  };
  const metricVariants = {
    hidden: {
      opacity: 0,
      x: -10
    },
    visible: (i: number) => ({
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.4,
        delay: index * 0.15 + 0.5 + i * 0.1
      }
    })
  };
  return (
    <motion.div
      ref={ref}
      className="relative group"
      variants={cardVariants}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}>

      {/* Main card */}
      <div className="relative border border-blue-500/30 bg-[#0A1628]/60 backdrop-blur-sm rounded-lg overflow-hidden">
        {/* Header */}
        <div className="p-5 border-b border-blue-500/20">
          <div className="flex items-start justify-between mb-3">
            <div className="font-mono text-[10px] text-blue-400/60 tracking-wider">
              {code}
            </div>
            <div className="font-mono text-[10px] text-gray-500 px-2 py-1 border border-gray-600/30 rounded">
              {category}
            </div>
          </div>
          <h3 className="text-lg font-semibold text-white">{title}</h3>
        </div>

        {/* Metrics */}
        <div className="p-5 space-y-3">
          {metrics.map((metric, i) =>
          <motion.div
            key={i}
            className="flex items-center justify-between"
            variants={metricVariants}
            custom={i}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}>

              <span className="font-mono text-xs text-gray-400 uppercase tracking-wider">
                {metric.label}
              </span>
              <div className="flex items-center gap-2">
                <motion.div
                className="w-16 h-px bg-blue-400/30"
                variants={lineVariants}
                style={{
                  transformOrigin: 'left'
                }} />

                <span className="font-mono text-sm text-blue-400 font-medium">
                  {metric.value}
                </span>
              </div>
            </motion.div>
          )}
        </div>

        {/* Technical footer */}
        <div className="px-5 py-3 bg-blue-500/5 border-t border-blue-500/20">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <motion.div
                className="w-2 h-2 rounded-full bg-green-400"
                animate={{
                  opacity: [1, 0.5, 1]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity
                }} />

              <span className="font-mono text-[10px] text-gray-500">
                DEPLOYED
              </span>
            </div>
            <div className="font-mono text-[10px] text-blue-400/50">
              VIEW.SPEC →
            </div>
          </div>
        </div>

        {/* Corner markers */}
        <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-blue-400/50" />
        <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-blue-400/50" />
        <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-blue-400/50" />
        <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-blue-400/50" />
      </div>

      {/* Measurement indicators */}
      <motion.div
        className="absolute -left-8 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center"
        initial={{
          opacity: 0
        }}
        animate={
        isInView ?
        {
          opacity: 1
        } :
        {}
        }
        transition={{
          delay: index * 0.15 + 0.8
        }}>

        <div className="w-px h-8 bg-blue-400/30" />
        <div className="w-3 h-px bg-blue-400/30" />
        <span className="font-mono text-[8px] text-blue-400/40 mt-1 -rotate-90 origin-center whitespace-nowrap">
          {(index + 1) * 100}px
        </span>
      </motion.div>
    </motion.div>);

}