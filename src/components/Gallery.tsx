'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

const Gallery = () => {
  return (
    <section className='py-16 md:py-24 relative overflow-hidden bg-black'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 md:px-8'>
        <div className='relative'>
          {/* Contenedor de imagen */}
          <div className='relative w-full max-w-6xl mx-auto'>
            <div className='relative overflow-hidden shadow-2xl'>
              <Image
                src='/assets/gallery/gallery-image.webp'
                alt='Variedad de marcas de vehículos'
                width={1200}
                height={500}
                className='object-cover w-full h-[300px] md:h-[400px] lg:h-[500px]'
                priority
              />

              {/* Máscaras en los 4 lados para desvanecimiento */}
              {/* Máscara superior */}
              <div className='absolute -top-3 left-0 right-0 h-24 md:h-32 lg:h-20 bg-gradient-to-b from-black to-transparent pointer-events-none'></div>
              {/* Máscara inferior */}
              <div className='absolute -bottom-3 left-0 right-0 h-24 md:h-32 lg:h-20 bg-gradient-to-t from-black to-transparent pointer-events-none'></div>
              {/* Máscara izquierda */}
              <div className='absolute -left-3 top-0 bottom-0 w-16 md:w-24 lg:w-20 bg-gradient-to-r from-black to-transparent pointer-events-none'></div>
              {/* Máscara derecha */}
              <div className='absolute -right-3 top-0 bottom-0 w-16 md:w-24 lg:w-20 bg-gradient-to-l from-black to-transparent pointer-events-none'></div>
              {/* background opacity */}
              <div className='absolute inset-0 bg-black/30 lg:bg-black/40 pointer-events-none'></div>

              {/* Contenido superpuesto */}
              <div className='absolute inset-0 flex flex-col justify-end p-6 md:p-10 lg:p-12'>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  viewport={{ once: true }}
                  className='max-w-2xl'
                >
                  <h2 className='font-alumni_sans uppercase tracking-wide text-nowrap text-4xl md:text-4xl lg:text-5xl xl:text-6xl font-semibold leading-tight mb-2 lg:mb-4'>
                    <span className='text-color-primary-light block lg:mb-2'>
                      Variedad de marcas
                    </span>
                    <span className='text-white block'>
                      y modelos disponibles
                    </span>
                  </h2>
                  <p className='text-white/90 text-lg md:text-xl leading-relaxed max-w-xl'>
                    Encontrá el vehículo perfecto en nuestra amplia selección de
                    diferentes marcas y modelos.
                  </p>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
