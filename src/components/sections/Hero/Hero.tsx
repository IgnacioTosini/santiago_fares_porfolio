'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import Image from 'next/image';
/* import { animateHeroEntrance, animateHeroParallax } from '@/components/animations/gsap/heroAnimations'; */
import { GiStarFormation } from 'react-icons/gi';
import './_hero.scss';

export const Hero = () => {
    const heroRef = useRef<HTMLElement>(null);

    /*     useEffect(() => {
            if (!heroRef.current) return;
    
            const ctx = gsap.context(() => {
                animateHeroEntrance(heroRef.current!);
                animateHeroParallax(heroRef.current!);
            }, heroRef.current);
    
            return () => ctx.revert();
        }, []); */

    const smoothScroll = (event: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
        event.preventDefault();
        const targetId = event.currentTarget.getAttribute('href')?.substring(1);
        const targetElement = document.getElementById(targetId!);
        const isMobileViewport = window.innerWidth <= 768;
        if (targetElement) {
            targetElement.scrollIntoView({ behavior: 'smooth', block: isMobileViewport ? 'start' : 'center' });
        }
    };
    return (
        <section ref={heroRef} className="hero" id="hero">
            <div className="heroContent">
                <div className="heroContentHeader">
                    <div className='heroTitleContainer'>
                        <GiStarFormation />
                        <h1 className="heroTitle"> Nutricionista deportivo · ISAK Nivel 2</h1>
                    </div>
                    <div className='heroSubtitleContainer'>
                        <p className="heroSubtitle">Nutrición deportiva para <span>potenciar</span> tu rendimiento.</p>
                    </div>

                    <p className='heroDescription'>Planes alimenticios personalizados, análisis de composición corporal y optimización del rendimiento. Para atletas que entienden que la comida también entrena.</p>
                    <div id='sym:heroButtons' className='heroButtons'>
                        <Link href="#contact" className='heroButtonPrimary' onClick={smoothScroll}>
                            Reservar consulta
                        </Link>
                        <Link href="#services" className='heroButtonSecondary' onClick={smoothScroll}>
                            Ver servicios
                        </Link>
                    </div>
                    <div className='numbersDetails'>
                        <div className='numberDetail'>
                            <h2 className='number heroStatValue'>+200</h2>
                            <p className='label heroStatLabel'>Atletas</p>
                        </div>
                        <div className='numberDetail'>
                            <h2 className='number heroStatValue'>ISAK 2</h2>
                            <p className='label heroStatLabel'>Antropometría</p>
                        </div>
                        <div className='numberDetail'>
                            <h2 className='number heroStatValue'>100%</h2>
                            <p className='label heroStatLabel'>Personalizado</p>
                        </div>
                    </div>
                </div>
                <div className="heroContentFooter">
                    <div className='imageContainer'>
                        <Image src="/santiFares.png" alt="Santi Fares" width={400} height={650} className='heroImage' />
                        <div id='sym:instagramOverlay' className='instagramOverlay'>
                            <span className='icon'>✓</span>
                            <div className='instagramDetails'>
                                <p className='username'>
                                    <span>Certificado</span> <br /> ISAK Nivel 2
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
