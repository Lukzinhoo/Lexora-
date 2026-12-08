export interface Lawyer {
  id: number;
  name: string;
  role: string;
  specialty: string;
  oab: string;
  image: string;
  description: string;
}

export const team: Lawyer[] = [
  {
    id: 1,
    name: "Advogado",
    role: "Perfil demonstrativo",
    specialty: "Direito Civil",
    oab: "",
    image: "/images/team/lawyer-01.webp",
    description: "Apresentação profissional em breve.",
  },
  {
    id: 2,
    name: "Advogada",
    role: "Perfil demonstrativo",
    specialty: "Direito de Família",
    oab: "",
    image: "/images/team/lawyer-02.webp",
    description: "Apresentação profissional em breve.",
  },
  {
    id: 3,
    name: "Advogado",
    role: "Perfil demonstrativo",
    specialty: "Direito Empresarial",
    oab: "",
    image: "/images/team/lawyer-03.webp",
    description: "Apresentação profissional em breve.",
  },
];

