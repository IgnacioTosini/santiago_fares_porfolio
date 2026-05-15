import Image from 'next/image';
import './_contentCard.scss';

interface Props {
    image: string;
    title: string;
}

export const ContentCard = ({ image, title }: Props) => {
    return (
        <div className='contentCard'>
            <Image
                src={image}
                alt={title}
                fill
                sizes='(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 400px'
                className='contentCardImage'
            />
            <h3 className='contentCardTitle'>{title}</h3>
        </div>
    )
}
