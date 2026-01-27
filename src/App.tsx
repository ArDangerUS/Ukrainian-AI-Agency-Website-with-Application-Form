import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BlueprintGrid } from './components/BlueprintGrid';
import { WireframeIllustration } from './components/WireframeIllustration';
import { PlanetarySystem } from './components/PlanetarySystem';
import { ServiceCard } from './components/ServiceCard';
import { ProcessDiagram } from './components/ProcessDiagram';
import { TechnicalForm } from './components/TechnicalForm';
import { ProjectCarousel } from './components/ProjectCarousel';
import { LoadingSequence } from './components/LoadingSequence';
import { LanguageSwitcher } from './components/LanguageSwitcher';
import { useLanguage } from './contexts/LanguageContext';
import { BrainIcon, CpuIcon, SettingsIcon, UsersIcon } from 'lucide-react';

// Stagger animation variants for content reveal
const containerVariants = {
  hidden: {
    opacity: 0
  },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
};
const itemVariants = {
  hidden: {
    opacity: 0,
    y: 30
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.46, 0.45, 0.94]
    }
  }
};
export function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [showContent, setShowContent] = useState(false);
  const { t } = useLanguage();

  const handleLoadingComplete = () => {
    setIsLoading(false);
    setTimeout(() => setShowContent(true), 100);
  };

  const serviceIcons = [
    <BrainIcon className="w-full h-full" strokeWidth={1.5} />,
    <CpuIcon className="w-full h-full" strokeWidth={1.5} />,
    <SettingsIcon className="w-full h-full" strokeWidth={1.5} />,
    <UsersIcon className="w-full h-full" strokeWidth={1.5} />
  ];

  return (
    <div className="min-h-screen bg-[#0A1628] text-white overflow-x-hidden">
      {/* Loading Sequence */}
      <AnimatePresence mode="wait">
        {isLoading &&
        <LoadingSequence onComplete={handleLoadingComplete} duration={2800} />
        }
      </AnimatePresence>

      {/* Main Content */}
      <AnimatePresence>
        {showContent &&
        <motion.div
          initial={{
            opacity: 0
          }}
          animate={{
            opacity: 1
          }}
          transition={{
            duration: 0.6
          }}>

            {/* Language Switcher */}
            <LanguageSwitcher />

            {/* Blueprint Grid Background */}
            <BlueprintGrid />

            {/* Hero Section */}
            <section className="relative min-h-screen flex items-center justify-center px-4 py-20">
              <motion.div
              className="max-w-6xl mx-auto w-full"
              variants={containerVariants}
              initial="hidden"
              animate="visible">

                <div className="grid lg:grid-cols-2 gap-12 items-center">
                  {/* Text content */}
                  <motion.div variants={itemVariants}>
                    {/* Technical label */}
                    <motion.div
                    className="inline-flex items-center gap-3 mb-6"
                    variants={itemVariants}>

                      <motion.div
                      className="w-12 h-px bg-blue-400"
                      initial={{
                        scaleX: 0
                      }}
                      animate={{
                        scaleX: 1
                      }}
                      transition={{
                        delay: 0.5,
                        duration: 0.6
                      }} />

                      <span className="font-mono text-xs text-blue-400 tracking-widest">
                        {t.hero.label}
                      </span>
                    </motion.div>

                    <motion.h1
                    className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight"
                    variants={itemVariants}>

                      <span className="text-white">{t.hero.title1}</span>
                      <br />
                      <span className="text-blue-400">{t.hero.title2}</span>
                    </motion.h1>

                    <motion.p
                    className="text-lg text-gray-400 mb-8 max-w-lg leading-relaxed"
                    variants={itemVariants}>

                      {t.hero.description}
                    </motion.p>

                    {/* CTA Button */}
                    <motion.button
                    className="relative group"
                    variants={itemVariants}
                    whileHover={{
                      scale: 1.02
                    }}
                    whileTap={{
                      scale: 0.98
                    }}
                    onClick={() => {
                      document.getElementById('contact-form')?.scrollIntoView({ behavior: 'smooth' });
                    }}>

                      <div className="relative border-2 border-blue-500 bg-blue-500/10 hover:bg-blue-500/20 transition-colors px-8 py-4 rounded">
                        <div className="flex items-center gap-4">
                          <span className="text-white font-medium">
                            {t.hero.cta}
                          </span>
                          <motion.div
                          className="w-6 h-px bg-white"
                          animate={{
                            scaleX: [1, 1.5, 1]
                          }}
                          transition={{
                            duration: 1.5,
                            repeat: Infinity
                          }} />

                        </div>
                      </div>
                      {/* Corner accents */}
                      <div className="absolute -top-1 -left-1 w-3 h-3 border-t-2 border-l-2 border-blue-400" />
                      <div className="absolute -top-1 -right-1 w-3 h-3 border-t-2 border-r-2 border-blue-400" />
                      <div className="absolute -bottom-1 -left-1 w-3 h-3 border-b-2 border-l-2 border-blue-400" />
                      <div className="absolute -bottom-1 -right-1 w-3 h-3 border-b-2 border-r-2 border-blue-400" />
                    </motion.button>

                    {/* Stats */}
                    <motion.div
                    className="mt-12 grid grid-cols-3 gap-6"
                    variants={itemVariants}>

                      {[
                    {
                      value: '150+',
                      label: t.hero.stats.projects
                    },
                    {
                      value: '98%',
                      label: t.hero.stats.satisfied
                    },
                    {
                      value: '5+',
                      label: t.hero.stats.experience
                    }].
                    map((stat, i) =>
                    <motion.div
                      key={i}
                      className="text-center"
                      initial={{
                        opacity: 0,
                        y: 20
                      }}
                      animate={{
                        opacity: 1,
                        y: 0
                      }}
                      transition={{
                        delay: 0.8 + i * 0.1,
                        duration: 0.5
                      }}>

                          <div className="font-mono text-2xl md:text-3xl text-blue-400 font-bold">
                            {stat.value}
                          </div>
                          <div className="font-mono text-xs text-gray-500 mt-1 tracking-wider">
                            {stat.label}
                          </div>
                        </motion.div>
                    )}
                    </motion.div>
                  </motion.div>

                  {/* Animated Brain */}
                  <motion.div
                  className="relative flex items-center justify-center"
                  initial={{
                    opacity: 0,
                    scale: 0.9
                  }}
                  animate={{
                    opacity: 1,
                    scale: 1
                  }}
                  transition={{
                    delay: 0.4,
                    duration: 0.8,
                    ease: 'easeOut'
                  }}>

                    <PlanetarySystem
                    className="w-full max-w-sm sm:max-w-md h-auto"
                    delay={0.6} />


                    {/* Floating measurement indicators */}
                    <motion.div
                    className="absolute top-10 right-10 font-mono text-[10px] text-blue-400/60"
                    initial={{
                      opacity: 0,
                      x: 20
                    }}
                    animate={{
                      opacity: 1,
                      x: 0
                    }}
                    transition={{
                      delay: 1.5,
                      duration: 0.5
                    }}>

                      <div className="flex items-center gap-2">
                        <div className="w-8 h-px bg-blue-400/40" />
                        <span>Ø 200</span>
                      </div>
                    </motion.div>

                    <motion.div
                    className="absolute bottom-10 left-10 font-mono text-[10px] text-blue-400/60"
                    initial={{
                      opacity: 0,
                      x: -20
                    }}
                    animate={{
                      opacity: 1,
                      x: 0
                    }}
                    transition={{
                      delay: 1.7,
                      duration: 0.5
                    }}>

                      <div className="flex items-center gap-2">
                        <span>SCALE 1:1</span>
                        <div className="w-8 h-px bg-blue-400/40" />
                      </div>
                    </motion.div>
                  </motion.div>
                </div>
              </motion.div>

              {/* Scroll indicator */}
              <motion.div
              className="absolute bottom-8 left-1/2 -translate-x-1/2"
              initial={{
                opacity: 0,
                y: 20
              }}
              animate={{
                opacity: 1,
                y: 0
              }}
              transition={{
                delay: 1.5,
                duration: 0.5
              }}>

                <motion.div
                className="flex flex-col items-center gap-2"
                animate={{
                  y: [0, 8, 0]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity
                }}>

                  <span className="font-mono text-[10px] text-blue-400/60 tracking-widest">
                    SCROLL
                  </span>
                  <div className="w-px h-8 bg-gradient-to-b from-blue-400/60 to-transparent" />
                </motion.div>
              </motion.div>
            </section>

            {/* Services Section */}
            <section className="relative py-24 px-4">
              <div className="max-w-6xl mx-auto">
                <motion.div
                className="mb-16"
                initial={{
                  opacity: 0,
                  y: 20
                }}
                whileInView={{
                  opacity: 1,
                  y: 0
                }}
                viewport={{
                  once: true
                }}
                transition={{
                  duration: 0.6
                }}>

                  <div className="flex items-center gap-4 mb-4">
                    <div className="font-mono text-xs text-blue-400/60 tracking-widest">
                      SEC.002
                    </div>
                    <div className="flex-1 h-px bg-blue-500/20" />
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold text-white">
                    {t.services.title}
                  </h2>
                  <p className="mt-4 text-gray-400 max-w-2xl">
                    {t.services.subtitle}
                  </p>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-6">
                  {t.services.items.map((service, i) =>
                <ServiceCard
                  key={i}
                  title={service.title}
                  description={service.description}
                  icon={serviceIcons[i]}
                  code={`SRV.00${i + 1}`}
                  index={i} />

                )}
                </div>
              </div>
            </section>

            {/* Process Section */}
            <section className="relative py-24 px-4 bg-[#0d1f35]/50">
              <div className="max-w-6xl mx-auto">
                <motion.div
                className="mb-16 text-center"
                initial={{
                  opacity: 0,
                  y: 20
                }}
                whileInView={{
                  opacity: 1,
                  y: 0
                }}
                viewport={{
                  once: true
                }}
                transition={{
                  duration: 0.6
                }}>

                  <div className="inline-flex items-center gap-4 mb-4">
                    <div className="w-12 h-px bg-blue-500/40" />
                    <div className="font-mono text-xs text-blue-400/60 tracking-widest">
                      SEC.003
                    </div>
                    <div className="w-12 h-px bg-blue-500/40" />
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold text-white">
                    {t.process.title}
                  </h2>
                  <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
                    {t.process.subtitle}
                  </p>
                </motion.div>

                <ProcessDiagram steps={t.process.steps.map((step, i) => ({
                  title: step.title,
                  description: step.description,
                  code: `PRC.00${i + 1}`
                }))} />
              </div>
            </section>

            {/* Projects Section */}
            <section className="relative py-24 px-4">
              <div className="max-w-6xl mx-auto">
                <motion.div
                className="mb-16 text-center"
                initial={{
                  opacity: 0,
                  y: 20
                }}
                whileInView={{
                  opacity: 1,
                  y: 0
                }}
                viewport={{
                  once: true
                }}
                transition={{
                  duration: 0.6
                }}>

                  <div className="inline-flex items-center gap-4 mb-4">
                    <div className="w-12 h-px bg-blue-500/40" />
                    <div className="font-mono text-xs text-blue-400/60 tracking-widest">
                      SEC.004
                    </div>
                    <div className="w-12 h-px bg-blue-500/40" />
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold text-white">
                    {t.projects.title}
                  </h2>
                  <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
                    {t.projects.subtitle}
                  </p>
                </motion.div>

                <ProjectCarousel projects={t.projects.items.map((project, i) => ({
                  title: project.title,
                  category: project.category,
                  description: project.description,
                  impact: project.impact,
                  technologies: project.technologies,
                  metrics: project.metrics,
                  code: `PRJ.00${i + 1}`
                }))} />

                <div className="mt-16 grid grid-cols-3 gap-8 opacity-30">
                  <WireframeIllustration
                  type="network"
                  className="w-full h-32"
                  delay={0} />

                  <WireframeIllustration
                  type="chip"
                  className="w-full h-32"
                  delay={0.2} />

                  <WireframeIllustration
                  type="robot"
                  className="w-full h-32"
                  delay={0.4} />

                </div>
              </div>
            </section>

            {/* Contact Section */}
            <section id="contact-form" className="relative py-24 px-4 bg-[#0d1f35]/50">
              <div className="max-w-6xl mx-auto">
                <motion.div
                className="mb-16 text-center"
                initial={{
                  opacity: 0,
                  y: 20
                }}
                whileInView={{
                  opacity: 1,
                  y: 0
                }}
                viewport={{
                  once: true
                }}
                transition={{
                  duration: 0.6
                }}>

                  <div className="inline-flex items-center gap-4 mb-4">
                    <div className="w-12 h-px bg-blue-500/40" />
                    <div className="font-mono text-xs text-blue-400/60 tracking-widest">
                      SEC.005
                    </div>
                    <div className="w-12 h-px bg-blue-500/40" />
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold text-white">
                    {t.contact.title}
                  </h2>
                  <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
                    {t.contact.subtitle}
                  </p>
                </motion.div>

                <TechnicalForm />
              </div>
            </section>

            {/* Footer */}
            <footer className="relative py-12 px-4 border-t border-blue-500/20">
              <div className="max-w-6xl mx-auto">
                <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                  <div className="flex items-center gap-4">
                    <div className="font-mono text-sm text-blue-400 font-bold tracking-wider">
                      AI.AGENCY
                    </div>
                    <div className="w-px h-4 bg-blue-500/30" />
                    <div className="font-mono text-xs text-gray-500">
                      © 2024
                    </div>
                  </div>

                  <div className="flex items-center gap-6">
                    <span className="font-mono text-xs text-gray-500 hover:text-blue-400 transition-colors cursor-pointer">
                      {t.footer.privacy}
                    </span>
                    <span className="font-mono text-xs text-gray-500 hover:text-blue-400 transition-colors cursor-pointer">
                      {t.footer.terms}
                    </span>
                  </div>

                  <div className="font-mono text-[10px] text-blue-400/40">
                    BLUEPRINT.V2.0
                  </div>
                </div>
              </div>
            </footer>
          </motion.div>
        }
      </AnimatePresence>
    </div>);

}
