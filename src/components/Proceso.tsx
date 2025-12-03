'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import FinanciacionIcon from './icons/FinanciacionIcon';
import AtencionIcon from './icons/AtencionIcon';
import { company } from '@/app/constants/constants';
import CarFilledIcon from './icons/CarFilledIcon';

const beneficios = [
  {
    titulo: 'Financiación',
    descripcion:
      'Opciones de financiamiento flexibles y adaptadas a tu presupuesto para que puedas adquirir tu vehículo ideal.',
    icono: FinanciacionIcon,
  },
  {
    titulo: 'Atención Personalizada',
    descripcion:
      'Servicio personalizado y profesional con cientos de clientes satisfechos en nuestro historial.',
    icono: AtencionIcon,
  },
];

const Proceso = () => {
  return (
    <section className='relative py-16 md:py-24 overflow-hidden bg-black'>
      <div className='max-w-7xl mx-auto px-4 md:px-8'>
        <div className='grid lg:grid-cols-2 gap-8 lg:gap-12 items-center'>
          {/* Columna izquierda - Imagen */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className='order-2 lg:order-1'
          >
            <div className='relative rounded-2xl overflow-hidden shadow-2xl'>
              {/* Aspect ratio 5:4 (1000x800) */}
              <div className='relative w-full' style={{ aspectRatio: '5/4' }}>
                <Image
                  src='/assets/gallery/gallery-1000-1.webp'
                  alt='Nuestra concesionaria'
                  fill
                  className='object-cover'
                  sizes='(max-width: 1024px) 100vw, 50vw'
                  priority
                />
              </div>
              {/* Overlay sutil */}
              <div className='absolute inset-0 bg-gradient-to-br from-black/10 to-transparent pointer-events-none'></div>
            </div>
          </motion.div>

          {/* Columna derecha - Contenido */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className='order-1 lg:order-2 space-y-8'
          >
            {/* Título */}
            <div>
              <h2 className='font-alumni_sans uppercase tracking-wide text-nowrap text-4xl md:text-4xl lg:text-5xl xl:text-6xl font-semibold leading-tight mb-2 lg:mb-4'>
                <span className='text-color-primary-light'>
                  Tu mejor opción
                </span>
                <br />
                <span className='text-white'>para comprar y vender</span>
              </h2>
              <p className='text-color-text-light text-lg leading-relaxed'>
                Encontrá el vehículo ideal con nuestros servicios especializados
                y atención personalizada.
              </p>
            </div>

            {/* Lista de beneficios */}
            <div className='space-y-6'>
              {beneficios.map((b, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className='flex items-start gap-4'
                >
                  {/* Icono */}
                  <div className='flex items-center justify-center w-12 h-12 bg-color-primary rounded-lg flex-shrink-0'>
                    <b.icono
                      className={`${
                        company.dark ? 'text-white' : 'text-black'
                      } w-6 h-6`}
                    />
                  </div>

                  {/* Contenido */}
                  <div className='flex-1'>
                    <h3 className='text-xl font-bold text-white mb-2'>
                      {b.titulo}
                    </h3>
                    <p className='text-color-text-light leading-relaxed'>
                      {b.descripcion}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Proceso;
