"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { navigation } from "../../data/site";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header className={`header ${scrolled ? "scrolled" : ""}`}>
      <Link
        href="/#inicio"
        className="brand"
        onClick={() => setOpen(false)}
      >
        <Image
          src="/images/branding/lexora-logo-clean.png"
          alt="Lexora Advocacia"
          width={180}
          height={120}
          className="brand-logo"
          priority
        />
      </Link>

      <nav
        id="main-navigation"
        aria-label="Navegação principal"
        className={`navigation ${open ? "active" : ""}`}
      >
        {navigation.map((link) => (
          <Link
            key={link.href}
            href={`/${link.href}`}
            onClick={() => setOpen(false)}
          >
            {link.label}
          </Link>
        ))}
      </nav>

      <Link
        href="/#contato"
        className="header-contact"
        onClick={() => setOpen(false)}
      >
        Fale conosco
        <ArrowUpRight size={17} />
      </Link>

      <button
        type="button"
        className="mobile-menu"
        onClick={() => setOpen(!open)}
        aria-label={open ? "Fechar menu" : "Abrir menu"}
        aria-expanded={open}
        aria-controls="main-navigation"
      >
        {open ? <X size={28} /> : <Menu size={28} />}
      </button>
    </header>
  );
}

