"use client";

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { IoLogoInstagram } from 'react-icons/io';
/* import { animateFooter } from '@/components/animations/gsap/footerAnimations';
 */import { IoLogoTiktok } from 'react-icons/io5';
import { FiMessageCircle } from 'react-icons/fi';
import './_footer.scss';

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!footerRef.current) return;

    const ctx = gsap.context(() => {
      /* animateFooter(footerRef.current!); */
    }, footerRef.current);

    return () => ctx.revert();
  }, []);

  return (
    <footer ref={footerRef} className="footer">
      <div className='footerContent'>
        <div className='footerContentProfile'>
          <Image src="/santiFares.png" alt="Santiago Fares" width={50} height={50} className='footerProfileImage' />
          <div className='footerContentInfo'>
            <h4>Santiago Fares</h4>
            <p>Nutricionista deportivo · ISAK 2</p>
          </div>
        </div>
        <div className='footerContentInfo'>
          <h1>© {new Date().getFullYear()} Santiago Fares. Todos los derechos reservados.</h1>
        </div>

        <div className='footerContentInfoLinks'>
          <a href="https://www.instagram.com/lic.santifares/" target="_blank" rel="noopener noreferrer" className='instagramLink'>
            <IoLogoInstagram />
          </a>
          <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer" className='whatsappLink'>
            <FiMessageCircle />
          </a>
          <a href="https://www.tiktok.com/@lic.santifares?lang=es-419" target="_blank" rel="noopener noreferrer" className='tiktokLink'>
            <IoLogoTiktok />
          </a>
        </div>
      </div>
      <div className='footerContentFooter'>
        <p>Diseñado por Ignacio Tosini</p>
      </div>
    </footer>
  )
}
