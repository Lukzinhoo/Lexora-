"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";

import {
  ArrowUpRight,
  Landmark,
  BriefcaseBusiness,
  Users,
  ShoppingBag,
  Scale,
  Wallet,
  HeartPulse,
  House,
  Shield,
  Clock,
} from "lucide-react";

import { articles } from "../../data/articles";

const icons = {
  "Direito Previdenciário": Landmark,
  "Direito Trabalhista": BriefcaseBusiness,
  "Direito de Família": Users,
  "Direito do Consumidor": ShoppingBag,
  "Direito Civil": Scale,
  "Direito Bancário": Wallet,
  "Direito da Saúde": HeartPulse,
  "Direito Imobiliário": House,
  "Direito Criminal": Shield,
};

export default function Blog() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="blog" className="blog-section">

      <motion.div
        className="blog-heading"
        initial={{
          opacity: reduceMotion ? 1 : 0,
          y: reduceMotion ? 0 : 35
        }}
        whileInView={{
          opacity: 1,
          y: 0
        }}
        viewport={{
          once: false,
          amount: 0.2
        }}
        transition={{
          duration: reduceMotion ? 0 : 0.8,
          ease: "easeOut"
        }}
      >
        <span className="section-label">
          INFORMAÇÃO & CONHECIMENTO
        </span>

        <h2>Blog jurídico</h2>

        <p>
          Conheça seus direitos e fique informado
          sobre importantes assuntos jurídicos.
        </p>
      </motion.div>

      <div className="blog-grid">
        {articles.map((article, index) => {
          const Icon =
            icons[article.category as keyof typeof icons] || Scale;

          return (
            <motion.article
              key={article.id}
              className="blog-card"
              initial={{
                opacity: reduceMotion ? 1 : 0,
                y: reduceMotion ? 0 : 45
              }}
              whileInView={{
                opacity: 1,
                y: 0
              }}
              viewport={{
                once: false,
                amount: 0.15
              }}
              transition={{
                duration: reduceMotion ? 0 : 0.65,
                delay: reduceMotion ? 0 : (index % 3) * 0.15,
                ease: "easeOut"
              }}
            >
              <div className="blog-cover">
                <Icon size={65} strokeWidth={0.9} />
              </div>

              <div className="blog-card-content">
                <span className="blog-category">
                  {article.category}
                </span>

                <h3>{article.title}</h3>

                <p>{article.excerpt}</p>

                <div className="blog-time">
                  <Clock size={14} />
                  {article.readTime} de leitura
                </div>

                <Link
                  href={`/blog/${article.slug}`}
                  className="blog-link"
                >
                  Ler artigo
                  <ArrowUpRight size={18} />
                </Link>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
