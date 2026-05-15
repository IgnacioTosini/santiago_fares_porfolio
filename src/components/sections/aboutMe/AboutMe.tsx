import { Title } from '@/components/ui/Title/Title';
import Image from 'next/image';
import { FiAward } from 'react-icons/fi';
import { AboutCard } from '@/components/ui/aboutMe/aboutCard/AboutCard';
import { MdMultilineChart } from 'react-icons/md';
import { GiNotebook } from 'react-icons/gi';
import { RiHeartPulseLine } from 'react-icons/ri';
import './_aboutMe.scss';

export const AboutMe = () => {
    return (
        <div className="aboutMe" id="aboutMe">
            <div className='aboutMeContent'>
                <picture className='aboutMeImage'>
                    <Image src={'/trainer1.jpg'} alt="Trainer" width={580} height={750} />
                    <div className='aboutMeImageTitle'>
                        <Title title="Sobre mí" span="Santiago Fares — Lic. en Nutrición" />
                    </div>
                </picture>
                <div className='aboutMeContentHeader'>
                    <Title title="Quién soy" span="Nutrición que entrena contigo." />
                    <p className='aboutMeDescription'>Soy licenciado en nutrición especializado en deporte y rendimiento. Como antropometrista ISAK Nivel 2, combino ciencia, hábitos sostenibles y un enfoque práctico para ayudarte a rendir mejor — sin dietas extremas, sin restricciones absurdas.</p>
                    <div className='aboutMeCertificationsList'>
                        <AboutCard title="Licenciatura en nutrición" icon={<FiAward size={24} />} />
                        <AboutCard title="Nutrición Deportiva" icon={<MdMultilineChart size={24} />} />
                        <AboutCard title="Planes personalizados" icon={<GiNotebook size={24} />} />
                        <AboutCard title="Seguimiento individual" icon={<RiHeartPulseLine size={24} />} />
                    </div>
                </div>
            </div>
        </div>
    )
}
