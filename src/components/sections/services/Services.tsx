import { Title } from '@/components/ui/Title/Title';
import { ServiceCard } from '@/components/ui/serviceCard/ServiceCard';
import { LuWeight } from 'react-icons/lu';
import { CiApple, CiRuler } from 'react-icons/ci';
import { FaComputer, FaGraduationCap } from 'react-icons/fa6';
import { IoIosTrendingUp } from 'react-icons/io';
import './_services.scss';

export const Services = () => {
    return (
        <div className="servicesSection" id="services">
            <div className='servicesContainer'>
                <Title title="Servicios" span='Todo lo que necesitás para rendir mejor.' />
                <div className="servicesList">
                    <ServiceCard icon={<LuWeight />} title={'Nutrición deportiva'} description={'Estrategias específicas para tu disciplina, periodo y objetivo competitivo.'} />
                    <ServiceCard icon={<CiApple />} title={'Planes personalizados'} description={'Pautas alimentarias diseñadas alrededor de tu rutina, gustos y entrenamientos.'} />
                    <ServiceCard icon={<CiRuler />} title={'Antropometría ISAK'} description={'Medición precisa de composición corporal con protocolo internacional ISAK 2.'} />
                    <ServiceCard icon={<FaComputer />} title={'Seguimiento online'} description={'Acompañamiento continuo y ajustes semanales desde donde estés.'} />
                    <ServiceCard icon={<FaGraduationCap />} title={'Educación nutricional'} description={'Aprende a comer mejor: comprende qué pasa en tu cuerpo y por qué funciona.'} />
                    <ServiceCard icon={<IoIosTrendingUp />} title={'Optimización de rendimiento'} description={'Timing nutricional, suplementación y recuperación para entrenar mejor.'} />
                </div>
            </div>
        </div>
    )
}
