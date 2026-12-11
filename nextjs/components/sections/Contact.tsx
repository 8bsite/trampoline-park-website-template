import type { CSSProperties } from 'react';
import ContactForm from '@/components/ui/ContactForm';

/** contact: address, opening hours, phone, email, directions and a booking request form (placeholders) */
export default function Contact() {
  return (
    <section id="contact" className="band" data-8b-section="contact" aria-labelledby="contact-title">
      <svg className="m-wave" data-8b-motion="twang" data-8b-enter="100%" viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path d="M0,100 L0,60.2 L25,62.9 L50,65.1 L75,66.7 L100,67.7 L125,68.0 L150,67.6 L175,66.6 L200,64.9 L225,62.6 L250,59.8 L275,56.7 L300,53.3 L325,49.8 L350,46.3 L375,42.9 L400,39.8 L425,37.1 L450,34.9 L475,33.3 L500,32.3 L525,32.0 L550,32.4 L575,33.4 L600,35.1 L625,37.4 L650,40.2 L675,43.3 L700,46.7 L725,50.2 L750,53.7 L775,57.1 L800,60.2 L825,62.9 L850,65.1 L875,66.7 L900,67.7 L925,68.0 L950,67.6 L975,66.6 L1000,64.9 L1000,100 Z" />
      </svg>
      {" "}
      <div className="wrap ct__grid">
        <div className="ct__info">
          <h2 className="m-text-3 ct__title" id="contact-title" data-8b-motion="hop">Come and jump</h2>
          <address className="m-text-5 ct__addr" data-8b-motion="hop">Unit 3, Furnace Yard<br />Sheffield S3</address>
          <dl className="ct__hours" data-8b-motion="hop">
            <div>
              <dt className="m-text">Monday to Thursday</dt>
              <dd className="m-text-6">9:30 to 20:00</dd>
            </div>
            <div>
              <dt className="m-text">Friday</dt>
              <dd className="m-text-6">9:30 to 22:00</dd>
            </div>
            <div>
              <dt className="m-text">Saturday</dt>
              <dd className="m-text-6">9:00 to 22:00</dd>
            </div>
            <div>
              <dt className="m-text">Sunday</dt>
              <dd className="m-text-6">9:00 to 19:00</dd>
            </div>
          </dl>
          <p className="ct__links">
            <a data-8b-placeholder="phone" className="m-link" href="tel:+441140000000">0114 000 0000</a>
            <a data-8b-placeholder="email" className="m-link" href="mailto:hello@hopla.example">hello@hopla.example</a>
          </p>
          <p className="m-text ct__way">Forty free parking spaces in the yard; Shalesmoor tram stop is two minutes away on foot.</p>
          {" "}
          <span className="m-badge ct__tag" data-8b-motion="sticker" style={{ '--sticker-scale-from': "1.6", '--sticker-rotate-from': "-19deg", '--sticker-rotate-to': "-5deg", '--sticker-delay': "0s" } as CSSProperties}>Free parking</span>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
