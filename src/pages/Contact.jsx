import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ArrowUpRight,
  Instagram,
  Facebook,
  Linkedin,
  MessageCircle,
} from "lucide-react";

import { Link } from "react-router-dom";
import ContactForm from "../components/ContactForm";

const contactItems = [
  {
    icon: MapPin,
    title: "Our Location",
    value: "123 Wellness Avenue, Mumbai, India",
    note: "Visit our physiotherapy clinic.",
  },
  {
    icon: Phone,
    title: "Call Us",
    value: "+91 1111 222 333",
    note: "Contact us anytime.",
    href: "tel:+911111222333",
  },
  {
    icon: Mail,
    title: "Email Us",
    value: "hello@physiocare.example",
    note: "Send us your queries anytime.",
    href: "mailto:hello@physiocare.example",
  },
  {
    icon: Clock,
    title: "24/7 Available",
    value: "Open 7 days a week",
    note: "Available throughout the week.",
  },
];

export default function Contact() {
  return (
    <>
      <section className="contact-hero">
        <div className="container contact-hero-inner">
          <span className="eyebrow eyebrow-light">WE'RE HERE TO LISTEN</span>

          <h1>
            Let's start your
            <br />
            <em>recovery journey.</em>
          </h1>

          <p>
            Have a question or want to enquire about an appointment? We'd be
            happy to hear from you.
          </p>

          <div className="breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <strong>Contact</strong>
          </div>
        </div>

        <div className="contact-hero-shape" />
      </section>

      <section className="contact-main-section">
        <div className="container contact-layout">
          <div className="contact-left">
            <div className="contact-intro">
              <span className="eyebrow">GET IN TOUCH</span>

              <h2>
                Good care begins
                <br />
                with a <em>conversation.</em>
              </h2>

              <p>
                Reach out using the details below or send us a message. For
                urgent medical concerns, contact your local emergency service or
                healthcare provider.
              </p>
            </div>

            <div className="contact-info-list">
              {contactItems.map((item) => {
                const Icon = item.icon;

                const content = (
                  <>
                    <span className="contact-info-icon">
                      <Icon size={21} />
                    </span>

                    <div>
                      <h3>{item.title}</h3>
                      <strong>{item.value}</strong>
                      <small>{item.note}</small>
                    </div>
                  </>
                );

                return (
                  <article className="contact-info-card" key={item.title}>
                    {item.href ? <a href={item.href}>{content}</a> : content}
                  </article>
                );
              })}
            </div>

            <div className="contact-social">
              <strong>Follow along</strong>

              <div>
                <a
                  href="https://www.instagram.com/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                >
                  <Instagram size={18} />
                </a>

                <a
                  href="https://www.facebook.com/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook"
                >
                  <Facebook size={18} />
                </a>

                <a
                  href="https://www.linkedin.com/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={18} />
                </a>

                <a
                  href="https://wa.me/911111222333"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="WhatsApp"
                >
                  <MessageCircle size={18} />
                </a>
              </div>
            </div>
          </div>

          <ContactForm />
        </div>
      </section>

      <section className="map-section">
        <div className="container map-heading">
          <div>
            <span className="eyebrow">FIND US</span>
            <h2>Come say hello.</h2>
            <p>
              Visit PhysioCare for professional physiotherapy and rehabilitation
              care.
            </p>
          </div>

          <a
            className="text-link"
            href="https://www.google.com/maps/search/?api=1&query=123+Wellness+Avenue+Mumbai+India"
            target="_blank"
            rel="noreferrer"
          >
            Open in Google Maps <ArrowUpRight size={16} />
          </a>
        </div>

        <div className="container">
          <div className="map-frame">
            <iframe
              title="PhysioCare location in Mumbai"
              src="https://www.google.com/maps?q=123%20Wellness%20Avenue%2C%20Mumbai%2C%20India&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />

            <div className="map-label">
              <MapPin size={19} />

              <div>
                <strong>PhysioCare</strong>
                <small>123 Wellness Avenue, Mumbai, India</small>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
