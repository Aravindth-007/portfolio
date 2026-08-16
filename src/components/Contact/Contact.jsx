import { ArrowRight, Mail, Phone, MapPin, Linkedin } from 'lucide-react';
import SectionTitle from '../SectionTitle/SectionTitle';
import { contactItems } from '../../data/portfolio';
import './Contact.css';

function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container contact-container">
        <div>
          <SectionTitle
            eyebrow="Contact"
            title="Let's build something amazing together!"
            subtitle="I'm always open to discussing new opportunities, creative projects, or just having a chat."
          />
          <a href="mailto:kaviprakash594@gmail.com" className="button button-primary contact-cta">
            Get In Touch <ArrowRight size={16} />
          </a>
        </div>
        <div className="contact-grid">
          {contactItems.map((item) => {
            const Icon =
              item.label === 'Email' ? Mail :
              item.label === 'Phone' ? Phone :
              item.label === 'Location' ? MapPin : Linkedin;

            const CardTag = item.href ? 'a' : 'div';
            const cardProps = item.href ? { href: item.href, target: '_blank', rel: 'noreferrer' } : {};

            return (
              <CardTag key={item.label} className="card contact-card" {...cardProps}>
                <div className="contact-icon-wrapper">
                  <Icon size={18} />
                </div>
                <div className="contact-card-content">
                  <p className="contact-label">{item.label}</p>
                  <p className="contact-value">{item.value}</p>
                </div>
              </CardTag>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Contact;
