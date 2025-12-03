'use client';

import { navigation } from '@/app/constants/constants';
import { company } from '@/app/constants/constants';

import Image from 'next/image';
import InstagramIcon from './icons/InstagramIcon';
import FacebookIcon from './icons/FacebookIcon';
import LocationIcon from './icons/LocationIcon';

import Link from 'next/link';
import EmailFillIcon from './icons/EmailFillIcon';
import WhatsappFillIcon from './icons/WhatsappFillIcon';
import OnlymotorsLogo from './icons/OnlymotorsLogo';

const Footer = () => {
  return (
    <footer className='relative bg-gradient-to-b from-black via-neutral-900 to-black border-t border-white/5'>
      {/* Efecto de brillo superior */}
      <div className='absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-color-primary/50 to-transparent'></div>

      <div className='relative z-10 max-w-7xl mx-auto px-6 lg:px-8'>
        {/* Contenedor principal con layout asimétrico */}
        <div className='pt-16 md:pt-20 pb-8'>
          <div className='grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12'>
            {/* Columna izquierda - Logo y descripción */}
            <div className='lg:col-span-4 space-y-6'>
              <div className='w-48 sm:w-52 md:w-56 lg:w-60 h-14 sm:h-16 md:h-18'>
                <Image
                  className='w-full h-full object-contain'
                  src='/assets/company/logo.webp'
                  alt={`${company.name} logo`}
                  width={256}
                  height={64}
                />
              </div>
              <p className='text-color-text-light text-lg leading-relaxed max-w-sm'>
                {company.footer}
              </p>
            </div>

            {/* Columna central - Navegación */}
            <div className='lg:col-span-3 lg:col-start-6'>
              <h3 className='text-white font-bold text-xl mb-8'>Enlaces</h3>
              <ul className='space-y-4'>
                {navigation.map((link) => (
                  <li key={link.id}>
                    <Link
                      href={`${link.url}`}
                      className='text-color-text-light hover:text-color-primary transition-colors duration-200 text-base inline-block'
                    >
                      {link.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Columna derecha - Contacto */}
            <div className='lg:col-span-4 lg:col-start-9'>
              <h3 className='text-white font-bold text-xl mb-8'>Contacto</h3>
              <div className='space-y-6'>
                {/* Dirección */}
                {(company.adress || company.city) && (
                  <Link
                    href={`${company.googlemapsLink}`}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='flex items-start gap-3 group'
                  >
                    <LocationIcon className='w-6 h-6 text-color-primary mt-0.5 flex-shrink-0' />
                    <span className='text-color-text-light group-hover:text-color-primary transition-colors text-base leading-relaxed'>
                      {company.adress && `${company.adress}, `}
                      {company.city && `${company.city}`}
                    </span>
                  </Link>
                )}

                {/* WhatsApp */}
                {company.whatsapp &&
                  company.whatsapp.map((whatsappNumber, idx) => (
                    <a
                      key={idx}
                      href={`https://api.whatsapp.com/send?phone=549${whatsappNumber}&text=Hola! Quería hacer una consulta`}
                      target='_blank'
                      rel='noopener noreferrer'
                      className='flex items-center gap-3 group'
                    >
                      <WhatsappFillIcon className='w-6 h-6 text-color-primary flex-shrink-0' />
                      <span className='text-color-text-light group-hover:text-color-primary transition-colors text-base'>
                        {whatsappNumber}
                      </span>
                    </a>
                  ))}

                {/* Email */}
                {company.email && (
                  <a
                    href={`mailto:${company.email}`}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='flex items-center gap-3 group'
                  >
                    <EmailFillIcon className='w-6 h-6 text-color-primary flex-shrink-0' />
                    <span className='text-color-text-light group-hover:text-color-primary transition-colors text-base break-all'>
                      {company.email}
                    </span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Sección inferior - Separador y copyright */}
        <div className='border-t border-white/5 pt-8 pb-8 md:pb-12'>
          <div className='flex flex-col md:flex-row items-center justify-between gap-6'>
            <div className='text-color-text-light text-base'>
              © Copyright {new Date().getFullYear()} - {company.name}. Todos los
              derechos reservados.
            </div>

            <div className='flex items-center gap-2 text-base'>
              <span className='text-color-text-light'>Desarrollado por:</span>
              <a
                href='https://www.onlymotors.com.ar/'
                target='_blank'
                rel='noopener noreferrer'
                className='hover:opacity-80 transition-opacity duration-300'
              >
                <OnlymotorsLogo
                  className='w-24 md:w-28'
                  gradientStart='#ffffff'
                  gradientEnd='#A1A1A1'
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
