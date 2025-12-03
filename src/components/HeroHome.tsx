'use client';

import Link from 'next/link';
import HeroCarousel from './HeroCarousel';
import { motion } from 'framer-motion';
import { company } from '@/app/constants/constants';

const HeroHome = () => {
  return (
    <section
      id='inicioSection'
      className='relative flex justify-center overflow-hidden bg-black md:min-h-[600px] lg:min-h-[700px]'
    >
      {/* Carousel de fondo */}
      <div className='absolute inset-0 z-0'>
        <HeroCarousel />
      </div>

      {/* Overlay gradiente */}
      <div className='absolute inset-0 bg-gradient-to-br from-black/60 via-black/40 to-transparent z-10'></div>
      <div className='absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent z-10'></div>

      {/* Contenido principal */}
      <div className='relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 h-full'>
        <div className='flex items-center justify-center md:min-h-[600px] lg:min-h-[700px] py-12 md:py-16 lg:py-20'>
          {/* Contenido centrado */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className='text-center'
          >
            {/* Badge/Etiqueta */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className='mb-3 lg:mb-4 inline-flex items-center gap-2 bg-color-primary/20 backdrop-blur-sm border border-color-primary/30 rounded-full px-4 py-2 mx-auto'
            >
              <span className='w-2 h-2 bg-color-primary rounded-full animate-pulse'></span>
              <span className='text-color-primary-light text-sm md:text-base font-medium'>
                Vehículos seleccionados
              </span>
            </motion.div>

            {/* Título principal */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className='mb-1 lg:mb-2 text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold font-alumni_sans uppercase tracking-wide text-nowrap'
            >
              <span className='block text-white mb-2'>
                Concesionaria Multimarca
              </span>
              <span className='block text-color-primary-light'>
                Vehículos usados y 0km
              </span>
            </motion.h1>

            {/* Descripción */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className='lg:mb-1 text-lg md:text-xl text-gray-300 leading-relaxed mx-auto max-w-xl'
            >
              Catálogo completo de vehículos usados y 0km. Encontrá el auto
              perfecto para vos con la mejor atención.
            </motion.p>

            {/* Botones de acción */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className='flex flex-col sm:flex-row gap-4 pt-4 justify-center'
            >
              {/* Botón primario */}
              <Link
                href='/catalogo'
                className='group relative overflow-hidden bg-color-primary hover:bg-color-primary-dark transition-all duration-300 rounded-lg px-8 py-4 shadow-lg hover:shadow-xl'
              >
                <span
                  className={`${
                    company.dark
                      ? 'text-white font-medium'
                      : 'text-black font-semibold'
                  } relative z-10 flex items-center justify-center gap-2 text-base md:text-lg`}
                >
                  Ver Catálogo
                  <svg
                    className='w-5 h-5 transition-transform group-hover:translate-x-1'
                    fill='none'
                    stroke='currentColor'
                    viewBox='0 0 24 24'
                  >
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth={2}
                      d='M17 8l4 4m0 0l-4 4m4-4H3'
                    />
                  </svg>
                </span>
              </Link>

              {/* Botón secundario */}
              <Link
                href='/contacto'
                className='group relative overflow-hidden bg-white/10 backdrop-blur-sm border border-white/20 hover:border-color-primary hover:bg-white/5 transition-all duration-300 rounded-lg px-8 py-4 shadow-lg hover:shadow-xl'
              >
                <span className='relative z-10 flex items-center justify-center gap-2 text-white font-semibold text-base md:text-lg'>
                  Contacto
                  <svg
                    className='w-5 h-5 transition-transform group-hover:translate-x-1'
                    fill='none'
                    stroke='currentColor'
                    viewBox='0 0 24 24'
                  >
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth={2}
                      d='M17 8l4 4m0 0l-4 4m4-4H3'
                    />
                  </svg>
                </span>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroHome;
