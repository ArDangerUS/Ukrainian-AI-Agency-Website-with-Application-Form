import React, { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';

type FormField = {
  name: string;
  type: 'text' | 'email' | 'textarea';
  code: string;
};

const fieldConfigs: FormField[] = [
  {
    name: 'name',
    type: 'text',
    code: 'FLD.001'
  },
  {
    name: 'email',
    type: 'email',
    code: 'FLD.002'
  },
  {
    name: 'company',
    type: 'text',
    code: 'FLD.003'
  },
  {
    name: 'message',
    type: 'textarea',
    code: 'FLD.004'
  }
];

export function TechnicalForm() {
  const ref = useRef(null);
  const { t } = useLanguage();
  const isInView = useInView(ref, {
    once: true,
    margin: '-50px'
  });
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  });
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const fieldVariants = {
    hidden: {
      opacity: 0,
      x: -20
    },
    visible: (i: number) => ({
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.5,
        delay: i * 0.15,
        ease: 'easeOut'
      }
    })
  };

  const borderVariants = {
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
          delay: i * 0.15 + 0.2,
          ease: 'easeInOut'
        },
        opacity: {
          duration: 0.2,
          delay: i * 0.15 + 0.2
        }
      }
    })
  };

  const buttonVariants = {
    hidden: {
      opacity: 0,
      scale: 0.9
    },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
        delay: fieldConfigs.length * 0.15 + 0.3
      }
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (!formData.name || !formData.email) {
      setSubmitStatus('error');
      setTimeout(() => setSubmitStatus('idle'), 3000);
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const TELEGRAM_BOT_TOKEN = '8506286516:AAF2oVQTjB4ODGCw8sjTw4DnOLtcWsuynIA';
      const TELEGRAM_CHAT_ID = '890043363';

      const message = `
🔔 Новий запит з форми!

👤 Ім'я: ${formData.name}
📧 Email: ${formData.email}
🏢 Компанія: ${formData.company}
💬 Повідомлення: ${formData.message}
      `.trim();

      const response = await fetch(
        `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            chat_id: TELEGRAM_CHAT_ID,
            text: message,
            parse_mode: 'HTML',
          }),
        }
      );

      if (response.ok) {
        setSubmitStatus('success');
        setFormData({
          name: '',
          email: '',
          company: '',
          message: ''
        });
        setTimeout(() => setSubmitStatus('idle'), 5000);
      } else {
        throw new Error('Failed to send message');
      }
    } catch (error) {
      console.error('Error sending to Telegram:', error);
      setSubmitStatus('error');
      setTimeout(() => setSubmitStatus('idle'), 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Map field names to translation keys
  const getFieldLabel = (fieldName: string) => {
    switch (fieldName) {
      case 'name':
        return t.contact.form.name;
      case 'email':
        return t.contact.form.email;
      case 'company':
        return t.contact.form.company;
      case 'message':
        return t.contact.form.message;
      default:
        return '';
    }
  };

  const getFieldPlaceholder = (fieldName: string) => {
    switch (fieldName) {
      case 'name':
        return t.contact.form.namePlaceholder;
      case 'email':
        return t.contact.form.emailPlaceholder;
      case 'company':
        return t.contact.form.companyPlaceholder;
      case 'message':
        return t.contact.form.messagePlaceholder;
      default:
        return '';
    }
  };

  return (
    <div ref={ref} className="max-w-2xl mx-auto">
      {/* Form header */}
      <motion.div
        className="mb-8 pb-4 border-b border-blue-500/30"
        initial={{
          opacity: 0,
          y: -10
        }}
        animate={
        isInView ?
        {
          opacity: 1,
          y: 0
        } :
        {}
        }
        transition={{
          duration: 0.5
        }}>

        <div className="flex items-center justify-between">
          <div className="font-mono text-xs text-blue-400/60 tracking-wider">
            FORM.SPEC.001
          </div>
          <div className="font-mono text-xs text-blue-400/60">REV.2024</div>
        </div>
        <div className="mt-2 font-mono text-sm text-gray-400">
          TECHNICAL SPECIFICATION REQUEST
        </div>
      </motion.div>

      <form className="space-y-6" onSubmit={handleSubmit}>
        {fieldConfigs.map((field, i) =>
        <motion.div
          key={field.name}
          className="relative"
          variants={fieldVariants}
          custom={i}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}>

            {/* Field container with animated border */}
            <div className="relative">
              <svg
              className="absolute inset-0 w-full h-full pointer-events-none"
              preserveAspectRatio="none">

                <motion.rect
                x="0"
                y="0"
                width="100%"
                height="100%"
                rx="4"
                fill="none"
                stroke={
                focusedField === field.name ?
                'rgba(59, 130, 246, 0.8)' :
                'rgba(37, 99, 235, 0.4)'
                }
                strokeWidth={focusedField === field.name ? '2' : '1'}
                variants={borderVariants}
                custom={i}
                initial="hidden"
                animate={isInView ? 'visible' : 'hidden'} />

              </svg>

              <div className="relative bg-[#0A1628]/60 backdrop-blur-sm rounded p-4">
                {/* Label row */}
                <div className="flex items-center justify-between mb-2">
                  <label
                  htmlFor={field.name}
                  className="font-mono text-xs text-blue-400 tracking-wider uppercase">

                    {getFieldLabel(field.name)}
                  </label>
                  <span className="font-mono text-[10px] text-blue-400/50">
                    {field.code}
                  </span>
                </div>

                {/* Input */}
                {field.type === 'textarea' ?
              <textarea
                id={field.name}
                name={field.name}
                value={formData[field.name as keyof typeof formData]}
                onChange={handleChange}
                onFocus={() => setFocusedField(field.name)}
                onBlur={() => setFocusedField(null)}
                placeholder={getFieldPlaceholder(field.name)}
                rows={4}
                className="w-full bg-transparent text-white placeholder-gray-500 focus:outline-none resize-none font-light" /> :


              <input
                id={field.name}
                name={field.name}
                type={field.type}
                value={formData[field.name as keyof typeof formData]}
                onChange={handleChange}
                onFocus={() => setFocusedField(field.name)}
                onBlur={() => setFocusedField(null)}
                placeholder={getFieldPlaceholder(field.name)}
                className="w-full bg-transparent text-white placeholder-gray-500 focus:outline-none font-light" />

              }

                {/* Measurement line */}
                <motion.div
                className="absolute bottom-1 right-4 flex items-center gap-1"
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
                  delay: i * 0.15 + 0.5
                }}>

                  <div className="w-8 h-px bg-blue-400/20" />
                  <span className="font-mono text-[8px] text-blue-400/40">
                    {field.type === 'textarea' ? '∞' : '256'}
                  </span>
                </motion.div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Submit button */}
        <motion.div
          className="pt-4"
          variants={buttonVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}>

          <button
            type="submit"
            className="relative w-full group"
            disabled={isSubmitting}
          >
            {/* Button border animation */}
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none"
              preserveAspectRatio="none">

              <rect
                x="0"
                y="0"
                width="100%"
                height="100%"
                rx="4"
                fill="none"
                stroke={
                  submitStatus === 'success' ? 'rgba(34, 197, 94, 0.6)' :
                  submitStatus === 'error' ? 'rgba(239, 68, 68, 0.6)' :
                  'rgba(37, 99, 235, 0.6)'
                }
                strokeWidth="2"
                className="transition-all duration-300 group-hover:stroke-blue-400" />

            </svg>

            <div className={`relative ${
              submitStatus === 'success' ? 'bg-green-600/20' :
              submitStatus === 'error' ? 'bg-red-600/20' :
              'bg-blue-600/20 hover:bg-blue-600/30'
            } transition-colors duration-300 rounded py-4 px-8`}>
              <div className="flex items-center justify-center gap-4">
                <span className="font-mono text-xs text-blue-400/60">
                  {isSubmitting ? 'SENDING...' :
                   submitStatus === 'success' ? 'SUCCESS' :
                   submitStatus === 'error' ? 'ERROR' :
                   'CMD.SUBMIT'}
                </span>
                <span className="text-white font-medium tracking-wide">
                  {isSubmitting ? t.contact.form.sending :
                   submitStatus === 'success' ? t.contact.form.success :
                   submitStatus === 'error' ? t.contact.form.error :
                   t.contact.form.submit}
                </span>
                {!isSubmitting && submitStatus === 'idle' && (
                  <motion.div
                    className="w-6 h-px bg-blue-400"
                    animate={{
                      scaleX: [1, 1.5, 1]
                    }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity
                    }} />
                )}
              </div>
            </div>

            {/* Corner accents */}
            <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-blue-400 opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-blue-400 opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-blue-400 opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-blue-400 opacity-0 group-hover:opacity-100 transition-opacity" />
          </button>
        </motion.div>

        {/* Form footer */}
        <motion.div
          className="pt-4 border-t border-blue-500/20 flex items-center justify-between"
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
            delay: fieldConfigs.length * 0.15 + 0.5
          }}>

          <div className="font-mono text-[10px] text-blue-400/40">
            ENCRYPTED.SSL.256
          </div>
          <div className="font-mono text-[10px] text-blue-400/40">
            RESPONSE.TIME: 24H
          </div>
        </motion.div>
      </form>
    </div>);

}
