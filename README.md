<div align="center">

# LEXORA ADVOCACIA

### Website institucional de advocacia

![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=next.js&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)

**Ética • Responsabilidade • Compromisso**

</div>

---


## Demonstração online

[![Acessar Website](https://img.shields.io/badge/ACESSAR_WEBSITE-1B422F?style=for-the-badge&logo=netlify&logoColor=white)](https://lexora-advocacia.netlify.app)

**Website:** https://lexora-advocacia.netlify.app

**Status:** Online e disponível publicamente.

---

## Sobre o projeto

LEXORA ADVOCACIA é um website institucional desenvolvido
como projeto de portfólio, voltado para escritórios de
advocacia e consultoria jurídica.

O projeto combina uma identidade visual sofisticada,
design responsivo, animações suaves e tecnologias modernas
de desenvolvimento web.

## Funcionalidades

- Página inicial institucional.
- Menu responsivo.
- Apresentação do escritório.
- Nove áreas de atuação jurídica.
- Apresentação da equipe de advogados.
- Blog jurídico com nove artigos.
- Animações de rolagem bidirecionais.
- Estrutura para integração com WhatsApp.
- Estrutura para integração com Google Maps.
- Estrutura para integração com Instagram.
- Política de privacidade demonstrativa.
- Página 404 personalizada.
- SEO e metadados.
- Sitemap dinâmico.
- Robots.txt.
- Open Graph.
- Cabeçalhos de segurança HTTP.
- Otimização de imagens em WebP.

## Tecnologias utilizadas

| Tecnologia | Finalidade |
|---|---|
| Next.js | Framework principal |
| React | Interface de usuário |
| TypeScript | Tipagem estática |
| Tailwind CSS | Estilização |
| Framer Motion | Animações |
| Lucide React | Ícones |
| Sharp | Otimização de imagens |
| ESLint | Qualidade de código |
| Node.js | Ambiente de execução |

## Identidade visual

| Cor | Hexadecimal |
|---|---|
| Verde escuro | #02110C |
| Verde floresta | #1B422F |
| Creme | #F3EBD6 |
| Dourado | #C6A567 |

### Tipografia

- Cormorant Garamond
- Inter

## Estrutura do projeto

    LEXORA/
    ├── public/
    │   └── images/
    │       ├── backgrounds/
    │       ├── branding/
    │       ├── office/
    │       └── team/
    ├── scripts/
    ├── src/
    │   ├── app/
    │   │   ├── blog/
    │   │   ├── privacidade/
    │   │   ├── layout.tsx
    │   │   ├── page.tsx
    │   │   ├── globals.css
    │   │   ├── not-found.tsx
    │   │   ├── sitemap.ts
    │   │   └── robots.ts
    │   ├── components/
    │   │   ├── layout/
    │   │   └── sections/
    │   └── data/
    ├── next.config.ts
    ├── package.json
    └── README.md

## Instalação

Instale as dependências:

    npm install

Inicie o servidor de desenvolvimento:

    npm run dev

Acesse:

    http://localhost:3000

## Variáveis de ambiente

Crie um arquivo .env.local:

    NEXT_PUBLIC_SITE_URL=
    SITE_INDEXABLE=false

A indexação deve permanecer desativada enquanto o
projeto for demonstrativo.

## Validação

    npx tsc --noEmit
    npm run lint

## Build de produção

    npm run build
    npm run start

## Otimização de imagens

    node scripts/optimize-images.mjs

## Segurança

![Security](https://img.shields.io/badge/Security-Hardened-1B422F?style=for-the-badge&logo=github)
![HTTPS](https://img.shields.io/badge/HTTPS-Enabled-228B22?style=for-the-badge)
![Deploy](https://img.shields.io/badge/Netlify-Production-00C7B7?style=for-the-badge&logo=netlify)

O projeto incorpora práticas de segurança web, proteção do código-fonte e auditoria de dependências.

### Segurança da aplicação

- HTTPS e HSTS.
- Content Security Policy (CSP).
- Proteção parcial contra Cross-Site Scripting (XSS).
- Restrição de scripts externos não autorizados.
- Bloqueio de eval() e new Function().
- Bloqueio de eventos JavaScript inline.
- Proteção contra clickjacking.
- Proteção contra MIME sniffing.
- Permissions Policy.
- Referrer Policy.

### Segurança do repositório

- GitHub Secret Scanning.
- Push Protection.
- Dependabot Alerts.
- Dependabot Security Updates.
- CodeQL Analysis.
- Proteção da branch principal.
- Auditoria de credenciais com Gitleaks.
- Proteção dos arquivos de ambiente.

### Resultados da auditoria

| Validação | Resultado |
|---|---|
| Build de produção | Aprovado |
| TypeScript | Aprovado |
| Páginas geradas no build | 18 |
| Páginas testadas com Playwright | 5 de 5 |
| Erros JavaScript no teste | 0 |
| Violações da CSP ativa no carregamento | 0 |
| Vulnerabilidades detectadas pelo npm audit | 0 |
| Credenciais expostas detectadas no Git | 0 |
| Cabeçalhos de segurança em produção | Validados |

### Manutenção preventiva

A segurança do projeto deve ser revisada continuamente.
As auditorias realizadas não garantem ausência de vulnerabilidades.
A política CSP mantém compatibilidade com scripts inline do Next.js,
portanto a proteção contra XSS permanece parcial.

## Status do projeto

- Desenvolvimento concluído.
- Build de produção aprovado.
- TypeScript validado.
- ESLint validado.
- Publicado na Netlify.

## Aviso

Este projeto foi desenvolvido para fins demonstrativos
e de portfólio.

Os profissionais, conteúdos e informações institucionais
são demonstrativos e não representam um escritório real.

Os conteúdos jurídicos e a política de privacidade devem
ser revisados antes de qualquer utilização comercial.

---

<div align="center">

**LEXORA ADVOCACIA**

Desenvolvido por Luiz.

</div>