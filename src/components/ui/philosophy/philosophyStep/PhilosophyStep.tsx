import './_philosophyStep.scss';

interface Props {
    number: string;
    title: string;
    description: string;
}

export const PhilosophyStep = ({ number, title, description }: Props) => {
    return (
        <div className="philosophyStep">
            <div className="philosophyStepNumber">{number}</div>
            <div className="philosophyStepContent">
                <h3 className="philosophyStepTitle">{title}</h3>
                <p className="philosophyStepDescription">{description}</p>
            </div>
        </div>
    )
}
