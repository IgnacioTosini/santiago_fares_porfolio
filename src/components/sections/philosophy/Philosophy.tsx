import { PhilosophyStep } from '@/components/ui/philosophy/philosophyStep/PhilosophyStep';
import './_philosophy.scss';

export const Philosophy = () => {
    const steps = [
        {
            number: '01',
            title: 'Relación sana con la comida',
            description: 'Sin culpas ni prohibiciones absolutas.',
        },
        {
            number: '02',
            title: 'Hábitos sostenibles',
            description: 'Cambios pequeños que sí podés mantener.',
        },
        {
            number: '03',
            title: 'Foco en rendimiento',
            description: 'Comer para entrenar, recuperar y competir.',
        },
        {
            number: '04',
            title: 'Enfoque individual',
            description: 'Tu plan, tu cuerpo, tu disciplina.',
        },
    ];

    return (
        <div className="philosophySection" id="philosophy">
            <div className="philosophyContainer">
                <div className="philosophyIntro">
                    <p className="philosophyEyebrow">Filosofía</p>

                    <h2 className="philosophyQuote">
                        <span className="philosophyQuoteMark">&quot;</span>
                        Comer mejor no es <em>restringirse.</em> Es <em className="isAccent">rendir mejor.</em>
                        <span className="philosophyQuoteMark">&quot;</span>
                    </h2>
                </div>

                <div className='steps'>
                    {steps.map((step) => (
                        <PhilosophyStep
                            key={step.number}
                            number={step.number}
                            title={step.title}
                            description={step.description}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};
