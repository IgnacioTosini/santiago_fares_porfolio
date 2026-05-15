import './_title.scss'

interface Props {
    title: string;
    span: string;
}

export const Title = ({ title, span }: Props) => {
    return (
        <div className="title">
            <h1>{title}</h1>
            <span>{span}</span>
        </div>
    )
}
