'use client';

import { company, preguntas } from '@/app/constants/constants';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const PreguntasHome = () => {
  const [activeAnswer, setActiveAnswer] = useState<string | null>('preg-1');

  const toggleAnswer = (id: string) => {
    if (activeAnswer !== id) {
      setActiveAnswer(id);
    }
  };

  return (
    <section
      id='preguntasSection'
      className='py-16 md:py-24 relative overflow-hidden bg-black'
    >
      <div className='max-w-5xl mx-auto px-4 sm:px-6 md:px-8 relative z-10'>
        {/* Título */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className='text-center'
        >
          <h2 className='font-alumni_sans uppercase tracking-wide text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4'>
            <span className='text-white'>Esperamos tu </span>
            <span className='text-color-primary-light'>consulta</span>
          </h2>
        </motion.div>

        {/* Lista vertical de preguntas */}
        <div className='space-y-0'>
          {preguntas.map((pregunta, index) => (
            <motion.div
              key={pregunta.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '0px 0px -50px 0px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div
                onClick={() => toggleAnswer(pregunta.id)}
                className={`cursor-pointer transition-all duration-300 ${
                  activeAnswer === pregunta.id ? 'py-6' : 'py-5'
                }`}
              >
                {/* Pregunta */}
                <div className='flex items-center justify-between gap-4'>
                  <h4
                    className={`flex-1 text-lg md:text-2xl font-medium transition-colors duration-300 ${
                      activeAnswer === pregunta.id
                        ? 'text-color-primary-light'
                        : 'text-white'
                    }`}
                  >
                    {pregunta.question}
                  </h4>

                  {/* Icono chevron */}
                  <motion.div
                    animate={{
                      rotate: activeAnswer === pregunta.id ? 180 : 0,
                    }}
                    transition={{ duration: 0.3 }}
                    className='flex-shrink-0'
                  >
                    <svg
                      className={`w-5 h-5 transition-colors duration-300 ${
                        activeAnswer === pregunta.id
                          ? 'text-color-primary'
                          : 'text-color-text-light'
                      }`}
                      fill='none'
                      stroke='currentColor'
                      viewBox='0 0 24 24'
                    >
                      <path
                        strokeLinecap='round'
                        strokeLinejoin='round'
                        strokeWidth={2}
                        d='M19 9l-7 7-7-7'
                      />
                    </svg>
                  </motion.div>
                </div>

                {/* Respuesta expandible */}
                <AnimatePresence>
                  {activeAnswer === pregunta.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{
                        duration: 0.3,
                        ease: 'easeInOut',
                      }}
                      className='overflow-hidden'
                    >
                      <div className='pt-4 mt-2'>
                        <p className='text-color-text-light leading-relaxed text-base md:text-lg'>
                          {pregunta.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Separador (excepto el último) */}
              {index < preguntas.length - 1 && (
                <div
                  className={`h-px transition-colors duration-300 ${
                    activeAnswer === pregunta.id ||
                    activeAnswer === preguntas[index + 1]?.id
                      ? 'bg-color-primary/30'
                      : 'bg-neutral-800'
                  }`}
                ></div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PreguntasHome;
