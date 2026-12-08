"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ArrowDown } from "lucide-react";

export default function Hero() {
  const reducedMotion = useReducedMotion();

  return (
    <section id="inicio" className="hero">
      <div className="hero-background" />
      <div className="hero-overlay" />

      <motion.div
        className="hero-content"
        initial={reducedMotion ? false : { opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reducedMotion ? 0 : 1 }}
      >
        <div className="hero-eyebrow">
          <span />
          ADVOCACIA & CONSULTORIA JURÍDICA
        </div>

        <h1>
          Seu direito.
          <br />
          Nossa <em>dedicação.</em>
        </h1>

        <p>
          Assessoria jurídica personalizada, pautada pela ética,
          responsabilidade e compromisso com cada cliente.
        </p>

        <div className="hero-actions">
          <a href="#contato" className="primary-button">
            Entre em contato
            <ArrowUpRight size={19} />
          </a>

          <a href="#escritorio" className="secondary-button">
            Conheça o escritório
          </a>
        </div>
      </motion.div>

      <div className="hero-bottom">
        <span>LEXORA — ADVOCACIA</span>

        <a href="#escritorio" aria-label="Conhecer o escritório">
          <ArrowDown size={20} />
        </a>

        <span>ÉTICA. RESPONSABILIDADE. COMPROMISSO.</span>
      </div>
    </section>
  );
}
