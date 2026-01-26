import React, { useState, Children } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BlueprintGrid } from './components/BlueprintGrid';
import { WireframeIllustration } from './components/WireframeIllustration';
import { PlanetarySystem } from './components/PlanetarySystem';
import { ServiceCard } from './components/ServiceCard';
import { ProcessDiagram } from './components/ProcessDiagram';
import { TechnicalForm } from './components/TechnicalForm';
import { ProjectCard } from './components/ProjectCard';
import { ProjectCarousel } from './components/ProjectCarousel';
import { LoadingSequence } from './components/LoadingSequence';
import { BrainIcon, CpuIcon, SettingsIcon, UsersIcon } from 'lucide-react';
const services = [
{
  title: 'Розробка AI Рішень',
  description:
  'Створюємо індивідуальні рішення штучного інтелекту для автоматизації бізнес-процесів та підвищення ефективності.',
  icon: <BrainIcon className="w-full h-full" strokeWidth={1.5} />,
  code: 'SRV.001'
},
{
  title: 'Машинне Навчання',
  description:
  'Розробка та впровадження моделей машинного навчання для аналізу даних та прогнозування.',
  icon: <CpuIcon className="w-full h-full" strokeWidth={1.5} />,
  code: 'SRV.002'
},
{
  title: 'Автоматизація Процесів',
  description:
  'Інтелектуальна автоматизація робочих процесів з використанням передових AI технологій.',
  icon: <SettingsIcon className="w-full h-full" strokeWidth={1.5} />,
  code: 'SRV.003'
},
{
  title: 'AI Консалтинг',
  description:
  'Стратегічне консультування щодо впровадження AI рішень у вашому бізнесі.',
  icon: <UsersIcon className="w-full h-full" strokeWidth={1.5} />,
  code: 'SRV.004'
}];

const processSteps = [
{
  title: 'Аналіз',
  description: 'Глибокий аналіз потреб та можливостей',
  code: 'PRC.001'
},
{
  title: 'Розробка',
  description: 'Створення індивідуального рішення',
  code: 'PRC.002'
},
{
  title: 'Тестування',
  description: 'Ретельне тестування та оптимізація',
  code: 'PRC.003'
},
{
  title: 'Впровадження',
  description: 'Інтеграція та підтримка системи',
  code: 'PRC.004'
}];

const projects = [
{
  title: 'Система Прогнозування Продажів',
  category: 'ML',
  description: 'Інтелектуальна система машинного навчання для аналізу та прогнозування продажів на основі історичних даних, сезонності та ринкових трендів. Модель використовує ансамблеві методи та глибоке навчання для досягнення високої точності прогнозів.',
  impact: 'Підвищення точності прогнозів на 47% та оптимізація складських запасів, що зменшило витрати на 23%',
  technologies: ['TensorFlow', 'Python', 'PostgreSQL'],
  metrics: [
  {
    label: 'Точність моделі',
    value: '94.7%'
  },
  {
    label: 'Час обробки',
    value: '0.3s'
  },
  {
    label: 'Обсяг датасету',
    value: '2.4M'
  }],
  code: 'PRJ.001'
},
{
  title: 'Чат-бот Підтримки Клієнтів',
  category: 'NLP',
  description: 'Багатомовний віртуальний асистент на базі великих мовних моделей для автоматизації клієнтської підтримки. Система розуміє контекст діалогу, обробляє складні запити та забезпечує персоналізовані відповіді в реальному часі.',
  impact: 'Зменшення часу відповіді на 78% та обробка 50К+ запитів щодня без залучення операторів',
  technologies: ['GPT-4', 'FastAPI', 'Redis'],
  metrics: [
  {
    label: 'Розпізнавання інтентів',
    value: '98.2%'
  },
  {
    label: 'Підтримуваних мов',
    value: '3'
  },
  {
    label: 'Запитів на день',
    value: '50K'
  }],
  code: 'PRJ.002'
},
{
  title: 'Система Аналізу Документів',
  category: 'CV',
  description: 'Автоматизована система розпізнавання та класифікації документів з використанням комп\'ютерного зору та OCR технологій. Підтримує множину форматів, здійснює інтелектуальну екстракцію даних та валідацію інформації.',
  impact: 'Автоматизація обробки документів скоротила ручну працю на 85% та усунула людські помилки',
  technologies: ['OpenCV', 'Tesseract', 'PyTorch'],
  metrics: [
  {
    label: 'Швидкість обробки',
    value: '200/хв'
  },
  {
    label: 'Типів документів',
    value: '12'
  },
  {
    label: 'Точність OCR',
    value: '99.1%'
  }],
  code: 'PRJ.003'
},
{
  title: 'Рекомендаційна Система E-Commerce',
  category: 'ML',
  description: 'Персоналізована рекомендаційна система на основі колаборативної та контент-базованої фільтрації. Аналізує поведінку користувачів, історію покупок та преференції для надання релевантних рекомендацій товарів.',
  impact: 'Збільшення конверсії на 34% та середнього чека на 28% завдяки персоналізованим рекомендаціям',
  technologies: ['Spark', 'Kafka', 'MongoDB'],
  metrics: [
  {
    label: 'CTR рекомендацій',
    value: '12.3%'
  },
  {
    label: 'Активних користувачів',
    value: '1.2M'
  },
  {
    label: 'Латентність',
    value: '<50ms'
  }],
  code: 'PRJ.004'
},
{
  title: 'Система Виявлення Аномалій',
  category: 'ML',
  description: 'Рішення в реальному часі для моніторингу та виявлення аномалій у промислових процесах. Використовує алгоритми машинного навчання для передбачення збоїв обладнання та попередження аварійних ситуацій.',
  impact: 'Раннє виявлення 96% потенційних збоїв, що зменшило простої виробництва на 62%',
  technologies: ['Scikit-learn', 'InfluxDB', 'Grafana'],
  metrics: [
  {
    label: 'Точність детекції',
    value: '96.8%'
  },
  {
    label: 'Сенсорів',
    value: '500+'
  },
  {
    label: 'Частота аналізу',
    value: '1s'
  }],
  code: 'PRJ.005'
}];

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
  const handleLoadingComplete = () => {
    setIsLoading(false);
    setTimeout(() => setShowContent(true), 100);
  };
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
                        AI.AGENCY.001
                      </span>
                    </motion.div>

                    <motion.h1
                    className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight"
                    variants={itemVariants}>

                      <span className="text-white">Штучний Інтелект</span>
                      <br />
                      <span className="text-blue-400">для Вашого Бізнесу</span>
                    </motion.h1>

                    <motion.p
                    className="text-lg text-gray-400 mb-8 max-w-lg leading-relaxed"
                    variants={itemVariants}>

                      Ми створюємо інноваційні AI рішення, що трансформують
                      бізнес-процеси та відкривають нові можливості для
                      зростання.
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
                    }}>

                      <div className="relative border-2 border-blue-500 bg-blue-500/10 hover:bg-blue-500/20 transition-colors px-8 py-4 rounded">
                        <div className="flex items-center gap-4">
                          <span className="text-white font-medium">
                            Розпочати Проект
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
                      label: 'Проектів'
                    },
                    {
                      value: '98%',
                      label: 'Задоволених'
                    },
                    {
                      value: '5+',
                      label: 'Років досвіду'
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
                    Наші Послуги
                  </h2>
                  <p className="mt-4 text-gray-400 max-w-2xl">
                    Комплексні рішення штучного інтелекту для трансформації
                    вашого бізнесу
                  </p>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-6">
                  {services.map((service, i) =>
                <ServiceCard
                  key={i}
                  title={service.title}
                  description={service.description}
                  icon={service.icon}
                  code={service.code}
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
                    Наш Процес
                  </h2>
                  <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
                    Структурований підхід до розробки AI рішень від концепції до
                    впровадження
                  </p>
                </motion.div>

                <ProcessDiagram steps={processSteps} />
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
                    Наші Проекти
                  </h2>
                  <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
                    Детальний огляд реалізованих AI рішень з технічними показниками та результатами впровадження
                  </p>
                </motion.div>

                <ProjectCarousel projects={projects} />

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
                      SEC.005
                    </div>
                    <div className="w-12 h-px bg-blue-500/40" />
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold text-white">
                    Зв'язатися з Нами
                  </h2>
                  <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
                    Готові обговорити ваш проект? Заповніть технічну
                    специфікацію запиту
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
                      PRIVACY.POLICY
                    </span>
                    <span className="font-mono text-xs text-gray-500 hover:text-blue-400 transition-colors cursor-pointer">
                      TERMS.OF.SERVICE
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