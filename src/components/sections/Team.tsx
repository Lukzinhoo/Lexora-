"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, UserRound, X } from "lucide-react";
import { team } from "../../data/team";

export default function Team() {
  const reducedMotion = useReducedMotion();
  const [selected, setSelected] = useState<number | null>(null);
  const [failedImages, setFailedImages] = useState<number[]>([]);

  return (
    <section id="equipe" className="team-section">
      <div className="team-heading">
        <span className="section-label">
          NOSSOS PROFISSIONAIS
        </span>

        <h2>Conheça nossa equipe</h2>

        <p>
          Ética, conhecimento e dedicação à advocacia.
        </p>
      </div>

      <div className="team-grid">
        {team.map((lawyer, index) => (
          <motion.article
            key={lawyer.id}
            className="team-card"
            initial={reducedMotion ? false : { opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{
              duration: reducedMotion ? 0 : 0.6,
              delay: reducedMotion ? 0 : index * 0.1,
            }}
          >
            <div className="team-photo">
              {failedImages.includes(lawyer.id) ? (
                <UserRound size={80} strokeWidth={0.7} />
              ) : (
                <Image
                  src={lawyer.image}
                  alt={`Imagem ilustrativa: ${lawyer.name}`}
                  fill
                  sizes="(max-width: 600px) 100vw, 33vw"
                  className="team-image"
                  onError={() =>
                    setFailedImages((previous) => [
                      ...previous,
                      lawyer.id,
                    ])
                  }
                />
              )}
            </div>

            <div className="team-info">
              <span className="team-role">
                {lawyer.role}
              </span>

              <h3>{lawyer.name}</h3>

              <p>{lawyer.specialty}</p>

              {lawyer.oab && (
                <small>{lawyer.oab}</small>
              )}

              <button
                type="button"
                className="team-link"
                aria-expanded={selected === lawyer.id}
                onClick={() =>
                  setSelected(
                    selected === lawyer.id ? null : lawyer.id
                  )
                }
              >
                {selected === lawyer.id
                  ? "Fechar perfil"
                  : "Conheça o profissional"}

                {selected === lawyer.id
                  ? <X size={18} />
                  : <ArrowUpRight size={18} />}
              </button>

              {selected === lawyer.id && (
                <div className="team-description">
                  {lawyer.description}
                </div>
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

