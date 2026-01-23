import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
type LoadingSequenceProps = {
  onComplete: () => void;
  duration?: number;
};
const systemMessages = [
{
  text: 'ІНІЦІАЛІЗАЦІЯ СИСТЕМИ...',
  delay: 0
},
{
  text: 'ЗАВАНТАЖЕННЯ НЕЙРОННОЇ МЕРЕЖІ...',
  delay: 400
},
{
  text: 'КАЛІБРУВАННЯ AI МОДУЛІВ...',
  delay: 800
},
{
  text: 'ПІДКЛЮЧЕННЯ ДО БАЗИ ДАНИХ...',
  delay: 1200
},
{
  text: 'АКТИВАЦІЯ ІНТЕРФЕЙСУ...',
  delay: 1600
},
{
  text: 'СИСТЕМА ГОТОВА',
  delay: 2000
}];

export function LoadingSequence({
  onComplete,
  duration = 2800
}: LoadingSequenceProps) {
  const [progress, setProgress] = useState(0);
  const [visibleMessages, setVisibleMessages] = useState<number[]>([]);
  const [isExiting, setIsExiting] = useState(false);
  useEffect(() => {
    // Progress bar animation
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 2;
      });
    }, duration / 50);
    // Show messages sequentially
    systemMessages.forEach((msg, index) => {
      setTimeout(() => {
        setVisibleMessages((prev) => [...prev, index]);
      }, msg.delay);
    });
    // Trigger exit animation
    const exitTimer = setTimeout(() => {
      setIsExiting(true);
    }, duration);
    // Complete loading
    const completeTimer = setTimeout(() => {
      onComplete();
    }, duration + 600);
    return () => {
      clearInterval(progressInterval);
      clearTimeout(exitTimer);
      clearTimeout(completeTimer);
    };
  }, [duration, onComplete]);
  return (
    <AnimatePresence>
      {!isExiting ?
      <motion.div
        className="fixed inset-0 z-50 bg-[#0A1628] flex items-center justify-center"
        exit={{
          opacity: 0,
          scale: 1.05
        }}
        transition={{
          duration: 0.6,
          ease: 'easeInOut'
        }}>

          {/* Animated grid background */}
          <svg className="absolute inset-0 w-full h-full">
            <defs>
              <pattern
              id="loadingGrid"
              width="40"
              height="40"
              patternUnits="userSpaceOnUse">

                <path
                d="M 40 0 L 0 0 0 40"
                fill="none"
                stroke="rgba(37, 99, 235, 0.1)"
                strokeWidth="0.5" />

              </pattern>
            </defs>
            <motion.rect
            width="100%"
            height="100%"
            fill="url(#loadingGrid)"
            initial={{
              opacity: 0
            }}
            animate={{
              opacity: 1
            }}
            transition={{
              duration: 0.5
            }} />


            {/* Scanning lines */}
            <motion.line
            x1="0"
            y1="0"
            x2="100%"
            y2="0"
            stroke="rgba(59, 130, 246, 0.3)"
            strokeWidth="2"
            initial={{
              y1: '0%',
              y2: '0%'
            }}
            animate={{
              y1: '100%',
              y2: '100%'
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'linear'
            }} />

            <motion.line
            x1="0"
            y1="0"
            x2="0"
            y2="100%"
            stroke="rgba(59, 130, 246, 0.2)"
            strokeWidth="2"
            initial={{
              x1: '0%',
              x2: '0%'
            }}
            animate={{
              x1: '100%',
              x2: '100%'
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: 'linear'
            }} />

          </svg>

          {/* Corner brackets */}
          <motion.div
          className="absolute top-8 left-8"
          initial={{
            opacity: 0,
            scale: 0.8
          }}
          animate={{
            opacity: 1,
            scale: 1
          }}
          transition={{
            delay: 0.2,
            duration: 0.4
          }}>

            <div className="w-16 h-16 border-l-2 border-t-2 border-blue-500/50" />
          </motion.div>
          <motion.div
          className="absolute top-8 right-8"
          initial={{
            opacity: 0,
            scale: 0.8
          }}
          animate={{
            opacity: 1,
            scale: 1
          }}
          transition={{
            delay: 0.3,
            duration: 0.4
          }}>

            <div className="w-16 h-16 border-r-2 border-t-2 border-blue-500/50" />
          </motion.div>
          <motion.div
          className="absolute bottom-8 left-8"
          initial={{
            opacity: 0,
            scale: 0.8
          }}
          animate={{
            opacity: 1,
            scale: 1
          }}
          transition={{
            delay: 0.4,
            duration: 0.4
          }}>

            <div className="w-16 h-16 border-l-2 border-b-2 border-blue-500/50" />
          </motion.div>
          <motion.div
          className="absolute bottom-8 right-8"
          initial={{
            opacity: 0,
            scale: 0.8
          }}
          animate={{
            opacity: 1,
            scale: 1
          }}
          transition={{
            delay: 0.5,
            duration: 0.4
          }}>

            <div className="w-16 h-16 border-r-2 border-b-2 border-blue-500/50" />
          </motion.div>

          {/* Main content */}
          <div className="relative z-10 w-full max-w-lg px-8">
            {/* Logo / Title */}
            <motion.div
            className="text-center mb-12"
            initial={{
              opacity: 0,
              y: -20
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              duration: 0.5
            }}>

              <motion.div
              className="inline-flex items-center gap-3 mb-4"
              initial={{
                opacity: 0
              }}
              animate={{
                opacity: 1
              }}
              transition={{
                delay: 0.3
              }}>

                <motion.div
                className="w-12 h-px bg-blue-400"
                initial={{
                  scaleX: 0
                }}
                animate={{
                  scaleX: 1
                }}
                transition={{
                  delay: 0.4,
                  duration: 0.5
                }} />

                <span className="font-mono text-xs text-blue-400 tracking-[0.3em]">
                  AI.AGENCY
                </span>
                <motion.div
                className="w-12 h-px bg-blue-400"
                initial={{
                  scaleX: 0
                }}
                animate={{
                  scaleX: 1
                }}
                transition={{
                  delay: 0.4,
                  duration: 0.5
                }} />

              </motion.div>

              {/* Animated brain icon */}
              <motion.svg
              viewBox="0 0 100 100"
              className="w-24 h-24 mx-auto mb-6"
              initial={{
                opacity: 0,
                scale: 0.8
              }}
              animate={{
                opacity: 1,
                scale: 1
              }}
              transition={{
                delay: 0.2,
                duration: 0.5
              }}>

                <defs>
                  <filter
                  id="loadingGlow"
                  x="-50%"
                  y="-50%"
                  width="200%"
                  height="200%">

                    <feGaussianBlur stdDeviation="2" result="coloredBlur" />
                    <feMerge>
                      <feMergeNode in="coloredBlur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* Brain outline */}
                <motion.path
                d="M50 10 C30 10 15 25 15 45 C15 65 25 80 35 85 C40 87.5 45 90 50 90 C55 90 60 87.5 65 85 C75 80 85 65 85 45 C85 25 70 10 50 10"
                fill="none"
                stroke="rgba(59, 130, 246, 0.8)"
                strokeWidth="1.5"
                filter="url(#loadingGlow)"
                initial={{
                  pathLength: 0
                }}
                animate={{
                  pathLength: 1
                }}
                transition={{
                  duration: 1.5,
                  ease: 'easeInOut'
                }} />


                {/* Center pulse */}
                <motion.circle
                cx="50"
                cy="50"
                r="8"
                fill="rgba(59, 130, 246, 0.6)"
                filter="url(#loadingGlow)"
                animate={{
                  scale: [1, 1.3, 1],
                  opacity: [0.6, 1, 0.6]
                }}
                transition={{
                  duration: 1,
                  repeat: Infinity,
                  ease: 'easeInOut'
                }} />


                {/* Neural nodes */}
                {[
              [30, 35],
              [70, 35],
              [25, 55],
              [75, 55],
              [35, 75],
              [65, 75]].
              map(([cx, cy], i) =>
              <motion.circle
                key={i}
                cx={cx}
                cy={cy}
                r="3"
                fill="rgba(59, 130, 246, 0.8)"
                initial={{
                  scale: 0,
                  opacity: 0
                }}
                animate={{
                  scale: 1,
                  opacity: 1
                }}
                transition={{
                  delay: 0.8 + i * 0.1,
                  duration: 0.3
                }} />

              )}
              </motion.svg>
            </motion.div>

            {/* System messages */}
            <div className="mb-8 h-40 overflow-hidden">
              <div className="font-mono text-xs space-y-2">
                {systemMessages.map((msg, index) =>
              <motion.div
                key={index}
                className="flex items-center gap-3"
                initial={{
                  opacity: 0,
                  x: -20
                }}
                animate={
                visibleMessages.includes(index) ?
                {
                  opacity: 1,
                  x: 0
                } :
                {}
                }
                transition={{
                  duration: 0.3
                }}>

                    <motion.span
                  className={`w-2 h-2 rounded-full ${index === systemMessages.length - 1 && visibleMessages.includes(index) ? 'bg-green-400' : 'bg-blue-400'}`}
                  animate={
                  visibleMessages.includes(index) &&
                  index !== systemMessages.length - 1 ?
                  {
                    opacity: [1, 0.3, 1]
                  } :
                  {}
                  }
                  transition={{
                    duration: 0.5,
                    repeat:
                    index === visibleMessages[visibleMessages.length - 1] ?
                    Infinity :
                    0
                  }} />

                    <span
                  className={`${index === systemMessages.length - 1 && visibleMessages.includes(index) ? 'text-green-400' : 'text-blue-400/80'}`}>

                      {msg.text}
                    </span>
                    {visibleMessages.includes(index) &&
                index !== systemMessages.length - 1 &&
                <motion.span
                  className="text-green-400 ml-auto"
                  initial={{
                    opacity: 0
                  }}
                  animate={{
                    opacity: 1
                  }}
                  transition={{
                    delay: 0.3
                  }}>

                          ✓
                        </motion.span>
                }
                  </motion.div>
              )}
              </div>
            </div>

            {/* Progress bar */}
            <div className="relative">
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono text-[10px] text-blue-400/60 tracking-widest">
                  PROGRESS
                </span>
                <span className="font-mono text-[10px] text-blue-400 tracking-widest">
                  {progress}%
                </span>
              </div>

              <div className="relative h-2 bg-blue-900/30 rounded overflow-hidden">
                {/* Background pattern */}
                <div
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                  'repeating-linear-gradient(90deg, transparent, transparent 4px, rgba(59, 130, 246, 0.3) 4px, rgba(59, 130, 246, 0.3) 8px)'
                }} />


                {/* Progress fill */}
                <motion.div
                className="absolute inset-y-0 left-0 bg-gradient-to-r from-blue-600 to-blue-400"
                style={{
                  width: `${progress}%`
                }}
                initial={{
                  width: 0
                }} />


                {/* Glow effect */}
                <motion.div
                className="absolute inset-y-0 w-8 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                animate={{
                  x: ['-100%', '400%']
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: 'linear'
                }} />

              </div>

              {/* Technical markers */}
              <div className="flex justify-between mt-2">
                {[0, 25, 50, 75, 100].map((mark) =>
              <div key={mark} className="flex flex-col items-center">
                    <div className="w-px h-2 bg-blue-500/30" />
                    <span className="font-mono text-[8px] text-blue-400/40 mt-1">
                      {mark}
                    </span>
                  </div>
              )}
              </div>
            </div>

            {/* Bottom technical info */}
            <motion.div
            className="mt-8 flex items-center justify-center gap-6"
            initial={{
              opacity: 0
            }}
            animate={{
              opacity: 1
            }}
            transition={{
              delay: 0.5
            }}>

              <span className="font-mono text-[10px] text-blue-400/40">
                VER.2.0.1
              </span>
              <div className="w-px h-3 bg-blue-500/20" />
              <span className="font-mono text-[10px] text-blue-400/40">
                BUILD.2024
              </span>
              <div className="w-px h-3 bg-blue-500/20" />
              <motion.span
              className="font-mono text-[10px] text-blue-400/40"
              animate={{
                opacity: [0.4, 1, 0.4]
              }}
              transition={{
                duration: 1,
                repeat: Infinity
              }}>

                ONLINE
              </motion.span>
            </motion.div>
          </div>

          {/* Decorative elements */}
          <motion.div
          className="absolute top-1/4 left-12 font-mono text-[10px] text-blue-400/30 writing-vertical"
          initial={{
            opacity: 0
          }}
          animate={{
            opacity: 1
          }}
          transition={{
            delay: 0.6
          }}
          style={{
            writingMode: 'vertical-rl'
          }}>

            NEURAL.NETWORK.INIT
          </motion.div>

          <motion.div
          className="absolute bottom-1/4 right-12 font-mono text-[10px] text-blue-400/30"
          initial={{
            opacity: 0
          }}
          animate={{
            opacity: 1
          }}
          transition={{
            delay: 0.7
          }}
          style={{
            writingMode: 'vertical-rl'
          }}>

            AI.SYSTEMS.READY
          </motion.div>
        </motion.div> :
      null}
    </AnimatePresence>);

}