import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';
import { Language } from '../translations';

export function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  const languages: { code: Language; label: string; flag: string }[] = [
    { code: 'cs', label: 'Čeština', flag: '🇨🇿' },
    { code: 'uk', label: 'Українська', flag: '🇺🇦' },
    { code: 'en', label: 'English', flag: '🇬🇧' },
  ];

  return (
    <motion.div
      className="fixed top-6 right-6 z-50 flex items-center gap-2 bg-[#0d1f35]/80 backdrop-blur-sm border border-blue-500/20 rounded-lg p-2"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5, duration: 0.5 }}
    >
      {languages.map((lang) => (
        <motion.button
          key={lang.code}
          onClick={() => setLanguage(lang.code)}
          className={`relative px-2 py-1.5 text-xl transition-all ${
            language === lang.code
              ? 'opacity-100 scale-110'
              : 'opacity-50 hover:opacity-80'
          }`}
          whileHover={{ scale: 1.15 }}
          whileTap={{ scale: 0.95 }}
          title={lang.label}
        >
          {lang.flag}
          {language === lang.code && (
            <motion.div
              className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-400"
              layoutId="language-indicator"
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            />
          )}
        </motion.button>
      ))}
    </motion.div>
  );
}
