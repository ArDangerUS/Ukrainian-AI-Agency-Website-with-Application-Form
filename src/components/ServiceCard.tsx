import React, { useRef, Children } from 'react';
import { motion, useInView } from 'framer-motion';
type ServiceCardProps = {
  title: string;
  description: string;
  icon: React.ReactNode;
  index: number;
  code: string;
};
export function ServiceCard({
  title,
  description,
  icon,
  index,
  code
}: ServiceCardProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, {
    once: true,
    margin: '-100px'
  });
  const borderVariants = {
    hidden: {
      pathLength: 0,
      opacity: 0
    },
    visible: {
      pathLength: 1,
      opacity: 1,
      transition: {
        pathLength: {
          duration: 1.2,
          ease: 'easeInOut'
        },
        opacity: {
          duration: 0.3
        }
      }
    }
  };
  const contentVariants = {
    hidden: {
      opacity: 0,
      y: 20
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        delay: 1.0,
        ease: 'easeOut'
      }
    }
  };
  const cornerVariants = {
    hidden: {
      scale: 0,
      opacity: 0
    },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 0.3,
        delay: 1.2
      }
    }
  };
  return (
    <motion.div
      ref={ref}
      className="relative"
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      transition={{
        delayChildren: index * 0.2
      }}>

      {/* SVG Border that draws in */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        preserveAspectRatio="none">

        <motion.rect
          x="1"
          y="1"
          width="calc(100% - 2px)"
          height="calc(100% - 2px)"
          rx="8"
          fill="none"
          stroke="rgba(37, 99, 235, 0.6)"
          strokeWidth="2"
          variants={borderVariants}
          style={{
            width: '100%',
            height: '100%'
          }} />

      </svg>

      {/* Corner accents */}
      <motion.div
        className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-blue-400"
        variants={cornerVariants} />

      <motion.div
        className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-blue-400"
        variants={cornerVariants} />

      <motion.div
        className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-blue-400"
        variants={cornerVariants} />

      <motion.div
        className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-blue-400"
        variants={cornerVariants} />


      {/* Card content */}
      <motion.div
        className="relative p-6 md:p-8 bg-[#0A1628]/80 backdrop-blur-sm rounded-lg"
        variants={contentVariants}>

        {/* Technical code label */}
        <div className="absolute top-2 right-3 font-mono text-[10px] text-blue-400/60 tracking-wider">
          {code}
        </div>

        {/* Icon */}
        <div className="w-16 h-16 mb-4 text-blue-400">{icon}</div>

        {/* Title */}
        <h3 className="text-xl font-semibold text-white mb-3">{title}</h3>

        {/* Description */}
        <p className="text-gray-400 text-sm leading-relaxed">{description}</p>

        {/* Technical measurement line */}
        <motion.div
          className="mt-6 flex items-center gap-2"
          initial={{
            opacity: 0,
            scaleX: 0
          }}
          animate={
          isInView ?
          {
            opacity: 1,
            scaleX: 1
          } :
          {}
          }
          transition={{
            delay: 1.5,
            duration: 0.5
          }}
          style={{
            transformOrigin: 'left'
          }}>

          <div className="h-px flex-1 bg-gradient-to-r from-blue-500/50 to-transparent" />
          <span className="font-mono text-[10px] text-blue-400/60">
            {(index + 1).toString().padStart(2, '0')}.00
          </span>
        </motion.div>
      </motion.div>
    </motion.div>);

}