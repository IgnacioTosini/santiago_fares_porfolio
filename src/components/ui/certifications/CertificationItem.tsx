import type { ReactNode } from 'react';
import './_certificationItem.scss';

interface Props {
    year: string;
    category: string;
    title: string;
    issuer: string;
    description: string;
    icon: ReactNode;
}

export const CertificationItem = ({
    year,
    category,
    title,
    issuer,
    description,
    icon,
}: Props) => {
    return (
        <article className="certificationItem">
            <div className="certificationItemMarker" aria-hidden="true">
                <span>{icon}</span>
            </div>

            <div className="certificationItemCard">
                <div className="certificationItemMeta">
                    <span className="certificationItemYear">{year}</span>
                    <span className="certificationItemDivider" aria-hidden="true" />
                    <span className="certificationItemCategory">{category}</span>
                </div>

                <h3 className="certificationItemTitle">{title}</h3>
                <p className="certificationItemIssuer">{issuer}</p>
                <p className="certificationItemDescription">{description}</p>
            </div>
        </article>
    );
};