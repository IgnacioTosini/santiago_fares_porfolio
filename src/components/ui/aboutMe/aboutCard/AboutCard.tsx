import './_aboutCard.scss';

interface Props {
    title: string;
    icon: React.ReactNode;
}

export const AboutCard = ({ title, icon }: Props) => {
    return (
        <div className='aboutMeCertification'>
            <picture>
                {icon}
            </picture>
            <span>{title}</span>
        </div>
    )
}
