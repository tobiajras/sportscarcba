'use client';

import Image from 'next/image';
import { company } from '@/app/constants/constants';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';

const NosotrosPage = () => {
  return (
    <>
      <Header />

      {/* Hero Section con imagen de fondo */}
      <section className='relative h-44 md:h-60 lg:h-72 flex items-center justify-center overflow-hidden'>
        {/* Imagen de fondo con overlay */}
        <div className='absolute inset-0 z-0'>
          <Image
            src='/assets/nosotros/nosotros-banner.webp'
            alt={`Equipo de ${company.name}`}
            fill
            className='object-cover'
            priority
          />
          <div className='absolute inset-0 bg-black/80'></div>
        </div>

        {/* Contenido centrado */}
        <div className='relative z-10 text-center px-4 max-w-4xl mx-auto'>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className={`${
              company.secondaryColor
                ? 'text-color-secondary-light'
                : 'text-color-primary-light'
            } font-alumni_sans uppercase font-semibold text-3xl md:text-4xl lg:text-5xl mb-3 md:mb-4 lg:mb-6 tracking-wide`}
          >
            Nosotros
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className='text-xl md:text-2xl text-white/90 font-medium leading-relaxed'
          >
            Transparencia y confianza en cada vehículo
          </motion.p>
        </div>
      </section>

      {/* Sección principal con imagen y texto */}
      <section className='py-16 md:py-24 relative'>
        <div className='max-w-7xl mx-auto px-4'>
          <div className='grid lg:grid-cols-2 gap-12 lg:gap-16 items-center'>
            {/* Imagen */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className='relative'
            >
              <div className='relative overflow-hidden shadow-2xl'>
                <Image
                  src='/assets/nosotros/nosotros-1.webp'
                  alt='Nuestro equipo trabajando'
                  width={600}
                  height={500}
                  className='h-full w-[360px] sm:w-[450px] md:w-[500px] lg:w-[600px] object-cover mx-auto rounded-xl md:rounded-2xl'
                />
                {/* Overlay sutil */}
                <div className='absolute inset-0 bg-gradient-to-t from-black/20 to-transparent'></div>
              </div>
            </motion.div>

            {/* Contenido */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className=''
            >
              {/* Título en dos líneas */}
              <div className='flex'>
                <h1 className='text-3xl md:text-4xl lg:text-5xl font-alumni_sans font-bold leading-tight mb-2 text-white uppercase'>
                  <span>BIENVENIDOS A </span>
                  <span className='text-color-primary-light'>
                    {company.name.toUpperCase()}
                  </span>
                </h1>
              </div>

              {/* Texto principal - 2 párrafos */}
              <div className='space-y-4 text-color-text-light text-base md:text-lg leading-relaxed'>
                <p>
                  Somos una concesionaria dedicada a brindar la mejor
                  experiencia en la compra y venta de vehículos. Ofrecemos un
                  servicio personalizado y transparente, con un amplio
                  inventario de vehículos nuevos y usados cuidadosamente
                  seleccionados para garantizar calidad y confiabilidad.
                </p>
                <p>
                  Nuestro equipo de profesionales está disponible para
                  asesorarte en cada paso del proceso, desde la búsqueda hasta
                  la financiación y el servicio post-venta. En {company.name},
                  nos esforzamos por construir relaciones de confianza a largo
                  plazo, ofreciendo vehículos de calidad y un servicio
                  excepcional.
                </p>
              </div>

              {/* Firma */}
              <div className='pt-4 mt-6 border-t border-white/10'></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Sección de valores */}
      <section className='py-16 md:py-24 relative bg-gradient-to-b from-transparent via-color-bg-secondary/30 to-transparent'>
        <div className='max-w-7xl mx-auto px-4'>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className='text-center mb-12 md:mb-16'
          >
            <h2 className='text-3xl md:text-4xl lg:text-5xl font-alumni_sans uppercase font-bold leading-tight mb-4 text-white'>
              Nuestros <span className='text-color-primary-light'>Valores</span>
            </h2>
            <div className='w-24 h-1 bg-color-primary mx-auto rounded-full'></div>
          </motion.div>

          <div className='grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8'>
            {/* Valor 1 - Transparencia */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className='relative'
            >
              <div className='relative bg-gradient-to-br from-color-bg-secondary to-color-bg-secondary/80 backdrop-blur-sm rounded-2xl p-8 md:p-10 border border-neutral-800/50 h-full'>
                {/* Icono destacado */}
                <div className='relative mb-6'>
                  <div className='absolute inset-0 bg-color-primary/20 rounded-2xl blur-xl'></div>
                  <div className='relative w-20 h-20 bg-gradient-to-br from-color-primary to-color-primary/80 rounded-2xl flex items-center justify-center mx-auto shadow-lg'>
                    <svg
                      className={`${
                        company.dark ? 'text-white' : 'text-black'
                      } w-10 h-10`}
                      fill='currentColor'
                      viewBox='0 0 24 24'
                    >
                      <path d='M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z' />
                    </svg>
                  </div>
                </div>

                {/* Contenido */}
                <div className='text-center'>
                  <h3 className='text-2xl md:text-3xl font-bold text-white mb-4 font-alumni_sans uppercase'>
                    Transparencia
                  </h3>
                  <p className='text-color-text-light text-base md:text-lg leading-relaxed'>
                    Información clara y honesta sobre cada vehículo
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Valor 2 - Calidad */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className='relative'
            >
              <div className='relative bg-gradient-to-br from-color-bg-secondary to-color-bg-secondary/80 backdrop-blur-sm rounded-2xl p-8 md:p-10 border border-neutral-800/50 h-full'>
                {/* Icono destacado */}
                <div className='relative mb-6'>
                  <div className='absolute inset-0 bg-color-primary/20 rounded-2xl blur-xl'></div>
                  <div className='relative w-20 h-20 bg-gradient-to-br from-color-primary to-color-primary/80 rounded-2xl flex items-center justify-center mx-auto shadow-lg'>
                    <svg
                      className={`${
                        company.dark ? 'text-white' : 'text-black'
                      } w-10 h-10`}
                      fill='currentColor'
                      viewBox='0 0 24 24'
                    >
                      <path d='M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z' />
                    </svg>
                  </div>
                </div>

                {/* Contenido */}
                <div className='text-center'>
                  <h3 className='text-2xl md:text-3xl font-bold text-white mb-4 font-alumni_sans uppercase'>
                    Calidad
                  </h3>
                  <p className='text-color-text-light text-base md:text-lg leading-relaxed'>
                    Vehículos seleccionados con los más altos estándares
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Valor 3 - Compromiso */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className='relative'
            >
              <div className='relative bg-gradient-to-br from-color-bg-secondary to-color-bg-secondary/80 backdrop-blur-sm rounded-2xl p-8 md:p-10 border border-neutral-800/50 h-full'>
                {/* Icono destacado */}
                <div className='relative mb-6'>
                  <div className='absolute inset-0 bg-color-primary/20 rounded-2xl blur-xl'></div>
                  <div className='relative w-20 h-20 bg-gradient-to-br from-color-primary to-color-primary/80 rounded-2xl flex items-center justify-center mx-auto shadow-lg'>
                    <svg
                      className={`${
                        company.dark ? 'text-white' : 'text-black'
                      } w-10 h-10`}
                      fill='currentColor'
                      viewBox='0 0 24 24'
                    >
                      <path d='M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z' />
                    </svg>
                  </div>
                </div>

                {/* Contenido */}
                <div className='text-center'>
                  <h3 className='text-2xl md:text-3xl font-bold text-white mb-4 font-alumni_sans uppercase'>
                    Compromiso
                  </h3>
                  <p className='text-color-text-light text-base md:text-lg leading-relaxed'>
                    Dedicación total a satisfacer las necesidades de nuestros
                    clientes
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default NosotrosPage;
