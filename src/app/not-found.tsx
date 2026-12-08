"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

export default function NotFound() {
  const reduceMotion = useReducedMotion();

  return (
    <main className="not-found-page">

      <motion.div
        className="not-found-content"
        initial={{
          opacity: reduceMotion ? 1 : 0,
          y: reduceMotion ? 0 : 30,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: reduceMotion ? 0 : 0.9,
          ease: "easeOut",
        }}
      >
        <Image
          src="/images/branding/lexora-logo-clean.png"
          alt="Lexora Advocacia"
          width={250}
          height={120}
          className="not-found-logo"
          priority
        />

        <span className="not-found-label">
          PÁGINA NÃO ENCONTRADA
        </span>

        <div className="not-found-number">
          404
        </div>

        <h1>
          Parece que você perdeu o caminho.
        </h1>

        <p>
          A página que você procura não existe
          ou foi movida para outro endereço.
        </p>

        <Link href="/" className="not-found-button">
          <ArrowLeft size={18} />
          VOLTAR AO INÍCIO
        </Link>

        <div className="not-found-divider" />

        <span className="not-found-values">
          Ética • Responsabilidade • Compromisso
        </span>

      </motion.div>

    </main>
  );
}
