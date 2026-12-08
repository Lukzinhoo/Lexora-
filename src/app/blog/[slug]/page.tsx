import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, Clock } from "lucide-react";

import Header from "../../../components/layout/Header";
import { articles } from "../../../data/articles";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return articles.map((article) => ({
    slug: article.slug
  }));
}

export async function generateMetadata(
  { params }: Props
): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);

  if (!article) return {};

  return {
    title: `${article.title} | LEXORA`,
    description: article.excerpt
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);

  if (!article) notFound();

  return (
    <>
      <Header />

      <main className="article-page">
        <article className="article-container">
          <Link href="/#blog" className="article-back">
            <ArrowLeft size={18} />
            Voltar ao blog
          </Link>

          <span className="article-category">
            {article.category}
          </span>

          <h1>{article.title}</h1>

          <div className="article-meta">
            <Clock size={16} />
            {article.readTime} de leitura
          </div>

          <div className="article-body">
            {article.content.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <div className="article-notice">
            Este conteúdo possui caráter informativo e não
            substitui uma orientação jurídica individualizada.
          </div>

          <Link href="/#blog" className="article-back">
            <ArrowLeft size={18} />
            Ver outros artigos
          </Link>
        </article>
      </main>

      <footer className="footer">
        LEXORA ADVOCACIA
      </footer>
    </>
  );
}
