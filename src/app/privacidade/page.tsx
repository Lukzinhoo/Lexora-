import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";

import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";

export const metadata: Metadata = {
  title: "Política de Privacidade | LEXORA ADVOCACIA",
  description: "Informações sobre privacidade e proteção de dados pessoais.",
};

const sections = [
  {
    title: "1. Introdução",
    text: "A LEXORA ADVOCACIA valoriza a privacidade e a proteção de dados pessoais. Esta política apresenta informações sobre o tratamento de dados relacionado à utilização deste site.",
  },
  {
    title: "2. Coleta de dados pessoais",
    text: "Durante a navegação, informações técnicas podem ser processadas pela infraestrutura de hospedagem, como endereço IP, navegador e registros de acesso. Dados adicionais poderão ser fornecidos voluntariamente pelos usuários nos canais de atendimento.",
  },
  {
    title: "3. Finalidade do tratamento",
    text: "Os dados pessoais poderão ser utilizados para responder solicitações, prestar informações, manter a segurança do site e cumprir obrigações legais, observadas as bases legais aplicáveis.",
  },
  {
    title: "4. Cookies e tecnologias semelhantes",
    text: "O site poderá utilizar tecnologias necessárias ao seu funcionamento. A utilização futura de cookies não essenciais deverá ser informada aos usuários, observando os requisitos legais aplicáveis.",
  },
  {
    title: "5. Serviços de terceiros",
    text: "O site poderá disponibilizar integrações e links para serviços externos, como Google Maps, WhatsApp e Instagram. Esses serviços possuem políticas próprias de privacidade e tratamento de dados.",
  },
  {
    title: "6. Segurança das informações",
    text: "Medidas técnicas e administrativas adequadas deverão ser adotadas para proteger os dados pessoais contra acessos não autorizados, perdas e tratamentos indevidos.",
  },
  {
    title: "7. Direitos dos titulares",
    text: "Nos termos da Lei Geral de Proteção de Dados Pessoais, os titulares poderão exercer direitos como confirmação do tratamento, acesso, correção, eliminação quando aplicável, portabilidade e revogação do consentimento.",
  },
  {
    title: "8. Armazenamento e retenção",
    text: "Os dados pessoais deverão ser mantidos pelo período necessário ao cumprimento das finalidades do tratamento, respeitando as obrigações legais e regulatórias aplicáveis.",
  },
  {
    title: "9. Canal de atendimento",
    text: "O canal oficial para solicitações relacionadas à privacidade e à proteção de dados será disponibilizado quando o escritório configurar seus dados institucionais.",
  },
  {
    title: "10. Atualizações desta política",
    text: "Esta política poderá ser atualizada para refletir mudanças nas funcionalidades do site, nas práticas de tratamento de dados e na legislação aplicável.",
  },
];

export default function PrivacyPage() {
  return (
    <>
      <Header />

      <main className="privacy-page">
        <div className="privacy-container">

          <Link href="/" className="privacy-back">
            <ArrowLeft size={18} />
            Voltar ao início
          </Link>

          <div className="privacy-heading">
            <ShieldCheck size={48} strokeWidth={1} />

            <span className="privacy-label">
              TRANSPARÊNCIA E SEGURANÇA
            </span>

            <h1>Política de Privacidade</h1>

            <p>
              Privacidade e proteção de dados pessoais.
            </p>
          </div>

          <div className="privacy-notice">
            Versão demonstrativa para projeto de portfólio.
            Sujeita à revisão antes da utilização comercial.
          </div>

          <div className="privacy-content">
            {sections.map((section) => (
              <section
                key={section.title}
                className="privacy-item"
              >
                <h2>{section.title}</h2>
                <p>{section.text}</p>
              </section>
            ))}
          </div>

          <div className="privacy-end">
            <ShieldCheck size={25} />

            <p>
              Lei Geral de Proteção de Dados Pessoais
              - Lei nº 13.709/2018.
            </p>
          </div>

          <Link href="/" className="privacy-back">
            <ArrowLeft size={18} />
            Retornar ao site
          </Link>

        </div>
      </main>

      <Footer />
    </>
  );
}
