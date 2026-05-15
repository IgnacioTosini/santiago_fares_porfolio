import './_contactForm.scss';
import { IoPaperPlaneOutline } from 'react-icons/io5';

export const ContactForm = () => {
    return (
        <form className='contactForm'>
            <div className='contactFormGrid'>
                <div className='contactFormField'>
                    <label htmlFor='name'>Nombre</label>
                    <input id='name' name='name' type='text' placeholder='Tu nombre' autoComplete='name' />
                </div>

                <div className='contactFormField'>
                    <label htmlFor='email'>Email</label>
                    <input id='email' name='email' type='email' placeholder='vos@email.com' autoComplete='email' />
                </div>

                <div className='contactFormField contactFormField--full'>
                    <label htmlFor='discipline'>Disciplina / deporte</label>
                    <input id='discipline' name='discipline' type='text' placeholder='Running, rugby, gym...' />
                </div>

                <div className='contactFormField contactFormField--full'>
                    <label htmlFor='message'>Mensaje</label>
                    <textarea id='message' name='message' placeholder='Contame qué objetivo tenés...' />
                </div>
            </div>

            <div className='contactFormFooter'>
                <p>Respuesta en menos de 24hs</p>
                <button type='submit' className='contactFormButton'>
                    Enviar mensaje
                    <IoPaperPlaneOutline aria-hidden='true' />
                </button>
            </div>
        </form>
    )
}
