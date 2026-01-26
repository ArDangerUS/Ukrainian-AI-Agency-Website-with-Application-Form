import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

type Project = {
  title: string;
  category: string;
  description: string;
  metrics: Array<{
    label: string;
    value: string;
  }>;
  code: string;
  technologies: string[];
  impact: string;
};

type ProjectCarouselProps = {
  projects: Project[];
};

export function ProjectCarousel({ projects }: ProjectCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.8,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.8,
    }),
  };

  const swipeConfidenceThreshold = 10000;
  const swipePower = (offset: number, velocity: number) => {
    return Math.abs(offset) * velocity;
  };

  const paginate = (newDirection: number) => {
    setDirection(newDirection);
    setCurrentIndex((prevIndex) => {
      let nextIndex = prevIndex + newDirection;
      if (nextIndex < 0) nextIndex = projects.length - 1;
      if (nextIndex >= projects.length) nextIndex = 0;
      return nextIndex;
    });
  };

  // Auto-advance carousel
  useEffect(() => {
    const timer = setInterval(() => {
      paginate(1);
    }, 8000);

    return () => clearInterval(timer);
  }, [currentIndex]);

  const currentProject = projects[currentIndex];

  return (
    <div className="relative w-full overflow-hidden">
      {/* Main carousel container */}
      <div className="relative min-h-[500px] flex items-center justify-center">
        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={currentIndex}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "spring", stiffness: 300, damping: 30 },
              opacity: { duration: 0.3 },
              scale: { duration: 0.3 },
            }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={1}
            onDragEnd={(e, { offset, velocity }) => {
              const swipe = swipePower(offset.x, velocity.x);

              if (swipe < -swipeConfidenceThreshold) {
                paginate(1);
              } else if (swipe > swipeConfidenceThreshold) {
                paginate(-1);
              }
            }}
            className="absolute w-full px-4"
          >
            <div className="max-w-5xl mx-auto">
              <motion.div
                className="relative bg-[#0d1f35]/80 backdrop-blur-sm border border-blue-500/30 rounded-lg overflow-hidden"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                {/* Technical header */}
                <div className="border-b border-blue-500/30 px-6 py-4 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="font-mono text-xs text-blue-400/60 tracking-widest">
                      {currentProject.code}
                    </div>
                    <div className="w-px h-4 bg-blue-500/30" />
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-500/30">
                      <div className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
                      <span className="font-mono text-xs text-blue-400">
                        {currentProject.category}
                      </span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    {currentProject.technologies.map((tech, i) => (
                      <motion.div
                        key={i}
                        className="px-2 py-1 text-[10px] font-mono bg-blue-500/10 text-blue-400/60 rounded border border-blue-500/20"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.3 + i * 0.1 }}
                      >
                        {tech}
                      </motion.div>
                    ))}
                  </div>
                </div>

                <div className="p-8">
                  <div className="grid md:grid-cols-2 gap-8">
                    {/* Left side - Project details */}
                    <div>
                      <motion.h3
                        className="text-2xl font-bold text-white mb-4"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 }}
                      >
                        {currentProject.title}
                      </motion.h3>

                      <motion.p
                        className="text-gray-400 leading-relaxed mb-6"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 }}
                      >
                        {currentProject.description}
                      </motion.p>

                      <motion.div
                        className="border-l-2 border-blue-500/50 pl-4 mb-6"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5 }}
                      >
                        <div className="font-mono text-xs text-blue-400/60 mb-2">
                          ВПЛИВ
                        </div>
                        <p className="text-blue-400 font-medium">
                          {currentProject.impact}
                        </p>
                      </motion.div>
                    </div>

                    {/* Right side - Metrics */}
                    <div>
                      <div className="font-mono text-xs text-blue-400/60 mb-4 tracking-widest">
                        ТЕХНІЧНІ ПОКАЗНИКИ
                      </div>
                      <div className="space-y-4">
                        {currentProject.metrics.map((metric, i) => (
                          <motion.div
                            key={i}
                            className="relative"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.4 + i * 0.1 }}
                          >
                            <div className="flex items-center justify-between mb-2">
                              <span className="font-mono text-sm text-gray-400">
                                {metric.label}
                              </span>
                              <span className="font-mono text-xl text-blue-400 font-bold">
                                {metric.value}
                              </span>
                            </div>
                            <div className="h-1 bg-blue-900/30 rounded-full overflow-hidden">
                              <motion.div
                                className="h-full bg-gradient-to-r from-blue-600 to-blue-400"
                                initial={{ width: 0 }}
                                animate={{ width: '100%' }}
                                transition={{ delay: 0.5 + i * 0.1, duration: 0.8 }}
                              />
                            </div>
                          </motion.div>
                        ))}
                      </div>

                      {/* Visual tech indicator */}
                      <motion.div
                        className="mt-6 p-4 bg-blue-500/5 rounded border border-blue-500/20"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.7 }}
                      >
                        <div className="flex items-center gap-3">
                          <motion.div
                            className="w-3 h-3 rounded-full bg-green-400"
                            animate={{
                              scale: [1, 1.2, 1],
                              opacity: [1, 0.7, 1],
                            }}
                            transition={{
                              duration: 2,
                              repeat: Infinity,
                            }}
                          />
                          <span className="font-mono text-xs text-green-400">
                            SYSTEM.ACTIVE
                          </span>
                        </div>
                      </motion.div>
                    </div>
                  </div>
                </div>

                {/* Corner accents */}
                <div className="absolute top-0 left-0 w-8 h-8 border-l-2 border-t-2 border-blue-400/40" />
                <div className="absolute top-0 right-0 w-8 h-8 border-r-2 border-t-2 border-blue-400/40" />
                <div className="absolute bottom-0 left-0 w-8 h-8 border-l-2 border-b-2 border-blue-400/40" />
                <div className="absolute bottom-0 right-0 w-8 h-8 border-r-2 border-b-2 border-blue-400/40" />
              </motion.div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation buttons */}
      <div className="absolute top-1/2 -translate-y-1/2 left-4 right-4 flex items-center justify-between pointer-events-none">
        <motion.button
          className="pointer-events-auto group relative w-12 h-12 flex items-center justify-center bg-blue-500/20 hover:bg-blue-500/30 border border-blue-500/30 rounded-lg transition-colors"
          onClick={() => paginate(-1)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <ChevronLeft className="w-6 h-6 text-blue-400" />
          <div className="absolute inset-0 rounded-lg bg-blue-400/0 group-hover:bg-blue-400/5 transition-colors" />
        </motion.button>

        <motion.button
          className="pointer-events-auto group relative w-12 h-12 flex items-center justify-center bg-blue-500/20 hover:bg-blue-500/30 border border-blue-500/30 rounded-lg transition-colors"
          onClick={() => paginate(1)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <ChevronRight className="w-6 h-6 text-blue-400" />
          <div className="absolute inset-0 rounded-lg bg-blue-400/0 group-hover:bg-blue-400/5 transition-colors" />
        </motion.button>
      </div>

      {/* Progress indicators */}
      <div className="flex items-center justify-center gap-3 mt-8">
        {projects.map((_, i) => (
          <motion.button
            key={i}
            className={`h-1 rounded-full transition-all ${
              i === currentIndex
                ? 'w-12 bg-blue-400'
                : 'w-8 bg-blue-400/30 hover:bg-blue-400/50'
            }`}
            onClick={() => {
              setDirection(i > currentIndex ? 1 : -1);
              setCurrentIndex(i);
            }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          />
        ))}
      </div>

      {/* Project counter */}
      <div className="text-center mt-4">
        <span className="font-mono text-xs text-blue-400/60">
          {String(currentIndex + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
        </span>
      </div>
    </div>
  );
}
