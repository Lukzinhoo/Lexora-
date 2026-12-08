import { MessageCircle, MapPin, ExternalLink } from "lucide-react";
import { contactConfig } from "../../data/contact";

export default function Contact() {
  const whatsapp = contactConfig.whatsapp.replace(/\D/g, "");

  const whatsappUrl = whatsapp
    ? `https://wa.me/${whatsapp}?text=${encodeURIComponent(contactConfig.message)}`
    : "";

  return (
    <section id="contato" className="contact-section">
      <div className="contact-container">
        <div className="contact-content">
          <span className="contact-eyebrow">
            Precisando de ajuda?
          </span>

          <h2>
            Fale com um de nossos especialistas.
          </h2>

          <p>
            Atendimento personalizado, com ética,
            responsabilidade e atenção às necessidades
            de cada cliente.
          </p>

          {whatsappUrl ? (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-button"
            >
              Entre em contato
              <MessageCircle size={19} />
            </a>
          ) : (
            <button
              type="button"
              className="contact-button"
              disabled
              title="WhatsApp ainda não configurado"
            >
              Entre em contato
              <MessageCircle size={19} />
            </button>
          )}
        </div>

        <div className="contact-map">
          {contactConfig.mapsEmbedUrl ? (
            <iframe
              src={contactConfig.mapsEmbedUrl}
              title="Localização da Lexora Advocacia"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          ) : (
            <div className="contact-map-placeholder">
              <MapPin size={55} strokeWidth={1} />

              <h3>LEXORA ADVOCACIA</h3>

              <p>Localização do escritório</p>

              <span>
                Endereço em breve
              </span>
            </div>
          )}

          {contactConfig.mapsUrl && (
            <a
              href={contactConfig.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-map-link"
            >
              Abrir no Google Maps
              <ExternalLink size={14} />
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
