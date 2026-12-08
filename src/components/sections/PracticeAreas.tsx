"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  Scale,
  Users,
  BriefcaseBusiness,
  Building2,
  Shield,
  ShoppingBag,
  FileText,
  HeartPulse,
  Lock,
  ArrowUpRight,
} from "lucide-react";

import { practiceAreas } from "../../data/practice-areas";

const icons = {
  scale: Scale,
  users: Users,
  briefcase: BriefcaseBusiness,
  building: Building2,
  shield: Shield,
  shopping: ShoppingBag,
  file: FileText,
  heart: HeartPulse,
  lock: Lock,
};

export default function PracticeAreas() {
  const reducedMotion = useReducedMotion();

  return (
    <section id="atuacao" className="legal-section">
      <div className="legal-heading">
        <span className="section-label">
          NOSSAS ESPECIALIDADES
        </span>

        <h2>Áreas de atuação</h2>

        <p>
          Assessoria jurídica personalizada para pessoas e empresas.
        </p>
      </div>

      <div className="legal-grid">
        {practiceAreas.map((area, index) => {
          const Icon = icons[area.icon as keyof typeof icons] || Scale;

          return (
            <motion.article
              key={area.id}
              className="legal-card"
              initial={reducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{
                duration: reducedMotion ? 0 : 0.5,
                delay: reducedMotion ? 0 : index * 0.06
              }}
            >
              <div className="legal-card-top">
                <Icon size={32} strokeWidth={1.3} />

                <span>
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <h3>{area.title}</h3>

              <p>{area.description}</p>

              <a href="#contato" className="legal-link">
                Informações de contato
                <ArrowUpRight size={17} />
              </a>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}

