import { Title } from '@/components/ui/Title/Title';
import { ContentCard } from '@/components/ui/content/contentCard/ContentCard';
import './_content.scss';

export const Content = () => {
    return (
        <div className='content' id='content'>
            <div className='contentContainer'>
                <Title title={'Contenido'} span={'Educación, recetas y lifestyle deportivo.'} />
                <div className='contentCards'>
                    <ContentCard image={'/food1.jpg'} title={'Plato balanceado'} />
                    <ContentCard image={'/body1.jpg'} title={'Hidratación deportiva'} />
                    <ContentCard image={'/body2.jpg'} title={'Antropometría'} />
                    <ContentCard image={'/food2.jpg'} title={'Pre-entreno'} />
                    <ContentCard image={'/runner.jpg'} title={'Atleta lifestyle'} />
                    <ContentCard image={'/food3.jpg'} title={'Recovery meal'} />
                </div>
            </div>
        </div>
    )
}
