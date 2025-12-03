'use client';

import Image from 'next/image';

const HeroCarousel = () => {
  return (
    <div className='absolute inset-0 bg-black'>
      <div className='relative w-full h-full'>
        {/* Imagen para mobile */}
        <Image
          src='/assets/inicio/home-mobile-1.webp'
          alt='Fondo de inicio mobile'
          fill
          priority
          sizes='100vw'
          className='object-cover object-center md:hidden'
        />
        {/* Imagen para desktop */}
        <Image
          src='/assets/inicio/home-background-1.webp'
          alt='Fondo de inicio desktop'
          fill
          priority
          sizes='100vw'
          className='object-cover object-center hidden md:block'
        />
      </div>
    </div>
  );
};

export default HeroCarousel;
