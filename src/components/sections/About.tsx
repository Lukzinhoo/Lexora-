"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  ShieldCheck,
  Scale,
  Users,
} from "lucide-react";

const values = [
  {
    icon: Users,
    title: "Atendimento personalizado",
  },
  {
    icon: Scale,
    title: "Transparência e ética",
  },
  {
    icon: ShieldCheck,
    title: "Responsabilidade profissional",
  },
];

export default function About() {
  const reducedMotion = useReducedMotion();

  return (
    <section id="escritorio" className="office-section">
      <div className="office-container">

        <motion.div
          className="office-image-wrapper"
          initial={reducedMotion ? false : { opacity: 0, x: -25 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false }}
          transition={{ duration: reducedMotion ? 0 : 0.8 }}
        >
          <div className="office-image" />

          <div className="office-image-caption">
            <span>LEXORA</span>
            <small>ADVOCACIA & CONSULTORIA</small>
          </div>
        </motion.div>

        <motion.div
          className="office-content"
          initial={reducedMotion ? false : { opacity: 0, x: 25 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false }}
          transition={{ duration: reducedMotion ? 0 : 0.8 }}
        >
          <div className="office-label">
            <span />
            CONHEÇA A LEXORA
          </div>

          <h2>
            Uma advocacia construída sobre
            <em> confiança.</em>
          </h2>

          <p>
            A Lexora apresenta uma proposta de atendimento
            jurídico pautada pela ética, responsabilidade
            e atenção às particularidades de cada cliente.
          </p>

          <p>
            Nosso propósito é oferecer orientação jurídica
            clara e personalizada, respeitando as necessidades
            de pessoas e empresas.
          </p>

          <div className="office-values">
            {values.map((value) => {
              const Icon = value.icon;

              return (
                <div className="office-value" key={value.title}>
                  <Icon size={22} strokeWidth={1.4} />
                  <span>{value.title}</span>
                </div>
              );
            })}
          </div>

          <a href="#equipe" className="office-button">
            Conheça nossa equipe
            <ArrowUpRight size={18} />
          </a>
        </motion.div>

      </div>
    </section>
  );
}

