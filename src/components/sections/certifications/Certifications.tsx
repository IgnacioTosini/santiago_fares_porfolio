import { Title } from '@/components/ui/Title/Title';
import { CertificationItem } from '@/components/ui/certifications/CertificationItem';
import { FiShield } from 'react-icons/fi';
import './_certifications.scss';

export const Certifications = () => {
    const certifications = [
        {
            year: '2024',
            category: 'Certificación',
            title: 'Curso de Nutrición Deportiva',
            issuer: 'Francis Holway',
            description: 'Formación avanzada en nutrición aplicada al deporte de alto rendimiento.',
            icon: <FiShield size={22} />,
        },
        {
            year: '2023',
            category: 'Certificación',
            title: 'Antropometrista ISAK Nivel 2',
            issuer: 'International Society for the Advancement of Kinanthropometry',
            description: 'Acreditación internacional para evaluación de composición corporal.',
            icon: <FiShield size={22} />,
        },
    ];

    return (
        <div className="certificationsSection" id="certifications">
            <div className="certificationsContainer">
                <Title title="Formación & Certificaciones" span="Respaldo profesional con aval internacional." />
                <p>Cada plan está sustentado en evidencia científica y formación continua con referentes de la nutrición deportiva.</p>

                <div className="certificationsList">
                    {certifications.map((certification) => (
                        <CertificationItem
                            key={`${certification.year}-${certification.title}`}
                            year={certification.year}
                            category={certification.category}
                            title={certification.title}
                            issuer={certification.issuer}
                            description={certification.description}
                            icon={certification.icon}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};
