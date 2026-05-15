'use client';

import React from 'react';
import './_contactButton.scss';

interface Props {
    icon: React.ReactNode;
    title: string;
    description: string;
    link: string;
    type?: 'email' | 'whatsapp' | 'instagram';
}

export const ContactButton = ({ icon, title, description, link, type }: Props) => {
    return (
        <button className={`contactButton ${type ? `contactButton--${type}` : ''}`} onClick={() => window.open(link, '_blank')}>
            <picture className='contactButtonIcon'>
                {icon}
            </picture>
            <div className='contactButtonInfo'>
                <h3 className='contactButtonTitle'>{title}</h3>
                <p className='contactButtonDescription'>{description}</p>
            </div>
        </button>
    )
}
