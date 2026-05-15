import { Title } from '@/components/ui/Title/Title';
import { ContactButton } from '@/components/ui/contact/contactButton/ContactButton';
import { IoLogoInstagram, IoLogoWhatsapp } from 'react-icons/io';
import { IoMail } from 'react-icons/io5';
import { ContactForm } from '@/components/ui/contact/contactForm/ContactForm';
import './_contact.scss';

export const Contact = () => {
    return (
        <div className='contact' id='contact'>
            <div className='contactContainer'>
                <div className='contactContentHeader'>
                    <Title title={'Contacto'} span={'Empecemos a trabajar juntos.'} />
                    <p>Reservá tu primera consulta o escribime directamente. Respondo personalmente en menos de 24hs.</p>
                    <div className='contactButtons'>
                        <ContactButton icon={<IoLogoWhatsapp />} title="Más rápido" description="Reservar por WhatsApp" link="https://wa.me/1234567890" type="whatsapp" />
                        <ContactButton icon={<IoLogoInstagram />} title="Instagram" description="@santiagofares.nutri" link="https://instagram.com/yourprofile" type="instagram" />
                        <ContactButton icon={<IoMail />} title="Email" description="hola@santiagofares.com" link="mailto:hola@santiagofares.com" type="email" />
                    </div>
                </div>
                <ContactForm />
            </div>
        </div>
    )
}
