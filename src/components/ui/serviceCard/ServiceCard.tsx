import React from 'react';
import './_serviceCard.scss';

interface Props {
    icon: React.ReactNode;
    title: string;
    description: string;
}

export const ServiceCard = ({ icon, title, description }: Props) => {
    return (
        <div className="serviceCard">
            <picture className="serviceIcon">
                {icon}
            </picture>
            <h3 className='serviceTitle'>{title}</h3>
            <p className='serviceDescription'>{description}</p>
        </div>
    )
}
