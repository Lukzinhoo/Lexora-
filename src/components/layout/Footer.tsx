import Image from "next/image";
import Link from "next/link";


import { practiceAreas } from "../../data/practice-areas";
import { contactConfig } from "../../data/contact";

const institutionalLinks = [
  { label: "Sobre nós", href: "/#escritorio" },
  { label: "Serviços", href: "/#atuacao" },
  { label: "Equipe", href: "/#equipe" },
  { label: "Blog", href: "/#blog" },
  { label: "Contato", href: "/#contato" },
];

export default function Footer() {
  return (
    <footer className="lexora-footer">
      <div className="footer-container">

        <div className="footer-brand">
          <Link href="/#inicio">
            <Image
              src="/images/branding/lexora-logo-clean.png"
              alt="Lexora Advocacia"
              width={240}
              height={110}
              className="footer-logo"
            />
          </Link>

          <p>
            Somos um escritório de advocacia comprometido
            com a ética, a responsabilidade e a excelência
            na prestação de serviços jurídicos.
          </p>
        </div>

        <div className="footer-column">
          <h3>Serviços</h3>

          <nav aria-label="Serviços jurídicos">
            {practiceAreas.map((area) => (
              <Link
                key={area.id}
                href="/#atuacao"
              >
                {area.title}
              </Link>
            ))}
          </nav>
        </div>

        <div className="footer-column">
          <h3>Institucional</h3>

          <nav aria-label="Links institucionais">
            {institutionalLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="footer-social">
          <h3>Siga nosso Instagram</h3>

          {contactConfig.instagram ? (
            <a
              href={contactConfig.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram da Lexora"
              className="footer-instagram"
            >
              <svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  strokeWidth="1.8"
  strokeLinecap="round"
  strokeLinejoin="round"
  aria-hidden="true"
>
  <rect x="2" y="2" width="20" height="20" rx="5" />
  <circle cx="12" cy="12" r="4" />
  <circle cx="18" cy="6" r="1" fill="currentColor" stroke="none" />
</svg>
            </a>
          ) : (
            <button
              type="button"
              className="footer-instagram"
              aria-label="Instagram ainda não configurado"
              disabled
            >
              <svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  strokeWidth="1.8"
  strokeLinecap="round"
  strokeLinejoin="round"
  aria-hidden="true"
>
  <rect x="2" y="2" width="20" height="20" rx="5" />
  <circle cx="12" cy="12" r="4" />
  <circle cx="18" cy="6" r="1" fill="currentColor" stroke="none" />
</svg>
            </button>
          )}
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} LEXORA ADVOCACIA.
          Todos os direitos reservados.
        </p>
        <Link
          href="/privacidade"
          className="footer-privacy-link"
        >
          Política de Privacidade
        </Link>
      </div>
    </footer>
  );
}


