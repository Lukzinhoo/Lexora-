export interface Article {
  id: number;
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  content: string[];
  readTime: string;
}

export const articles: Article[] = [
  {
    id: 1,
    slug: "aposentadoria-inss",
    title: "Aposentadoria e benefícios do INSS",
    category: "Direito Previdenciário",
    excerpt: "Conheça os benefícios previdenciários e seus principais requisitos.",
    content: [
      "O INSS administra benefícios previdenciários, como aposentadorias, pensões por morte e benefícios por incapacidade.",
      "Cada benefício possui requisitos específicos, que podem envolver idade, tempo de contribuição e qualidade de segurado.",
      "A análise do histórico previdenciário é importante para identificar os direitos de cada pessoa."
    ],
    readTime: "1 min"
  },
  {
    id: 2,
    slug: "direitos-na-demissao",
    title: "Quais são seus direitos na demissão?",
    category: "Direito Trabalhista",
    excerpt: "Entenda as principais verbas e direitos relacionados à rescisão trabalhista.",
    content: [
      "Os direitos na rescisão do contrato de trabalho variam conforme a modalidade de desligamento.",
      "Saldo de salário, férias, décimo terceiro, aviso prévio e FGTS podem integrar as verbas rescisórias, conforme o caso.",
      "A conferência dos documentos e valores recebidos é importante para identificar eventuais irregularidades."
    ],
    readTime: "1 min"
  },
  {
    id: 3,
    slug: "pensao-alimenticia",
    title: "Como funciona a pensão alimentícia?",
    category: "Direito de Família",
    excerpt: "Entenda como são definidos os valores e as obrigações alimentares.",
    content: [
      "A pensão alimentícia busca atender às necessidades de quem possui direito aos alimentos.",
      "O valor considera as necessidades do beneficiário e as possibilidades financeiras de quem deve pagar.",
      "Alterações nas condições financeiras podem justificar um pedido de revisão da pensão."
    ],
    readTime: "1 min"
  },
  {
    id: 4,
    slug: "cobranca-indevida",
    title: "O que fazer em caso de cobrança indevida?",
    category: "Direito do Consumidor",
    excerpt: "Saiba como proceder diante de cobranças incorretas ou não reconhecidas.",
    content: [
      "O consumidor pode contestar cobranças que considere incorretas ou não reconhecidas.",
      "É importante guardar comprovantes, contratos e protocolos de atendimento.",
      "Em determinadas circunstâncias, valores pagos indevidamente podem ser restituídos, conforme a legislação aplicável."
    ],
    readTime: "1 min"
  },
  {
    id: 5,
    slug: "direito-a-indenizacao",
    title: "Quando é possível solicitar uma indenização?",
    category: "Direito Civil",
    excerpt: "Conheça os principais aspectos da responsabilidade civil.",
    content: [
      "A responsabilidade civil pode envolver a reparação de danos materiais e morais.",
      "A existência do dano, sua causa e os requisitos legais devem ser analisados conforme cada situação.",
      "Documentos, registros e outras provas podem contribuir para a análise do direito à reparação."
    ],
    readTime: "1 min"
  },
  {
    id: 6,
    slug: "juros-abusivos",
    title: "Como identificar juros abusivos?",
    category: "Direito Bancário",
    excerpt: "Entenda a importância da análise dos contratos e encargos bancários.",
    content: [
      "Contratos bancários podem envolver juros, tarifas e outros encargos financeiros.",
      "A análise das condições contratadas e das taxas praticadas no mercado pode auxiliar na identificação de possíveis irregularidades.",
      "Uma taxa elevada, isoladamente, não caracteriza necessariamente abusividade."
    ],
    readTime: "1 min"
  },
  {
    id: 7,
    slug: "negativa-plano-de-saude",
    title: "Plano de saúde negou seu tratamento?",
    category: "Direito da Saúde",
    excerpt: "Conheça os aspectos jurídicos relacionados às negativas de cobertura.",
    content: [
      "As negativas de cobertura devem ser analisadas considerando o contrato, a legislação e as normas aplicáveis.",
      "É importante solicitar a justificativa da negativa e reunir os relatórios médicos.",
      "A possibilidade de contestação depende das circunstâncias específicas de cada caso."
    ],
    readTime: "1 min"
  },
  {
    id: 8,
    slug: "como-funciona-usucapiao",
    title: "Entenda como funciona a usucapião",
    category: "Direito Imobiliário",
    excerpt: "Conheça uma das possibilidades legais de regularização da propriedade.",
    content: [
      "A usucapião é uma forma de aquisição da propriedade mediante o cumprimento de requisitos legais.",
      "Existem diferentes modalidades, com prazos e condições específicas.",
      "A documentação do imóvel e o histórico da posse são elementos importantes para a análise."
    ],
    readTime: "1 min"
  },
  {
    id: 9,
    slug: "direitos-processo-criminal",
    title: "Conheça seus direitos em um processo criminal",
    category: "Direito Criminal",
    excerpt: "Entenda as principais garantias fundamentais da defesa criminal.",
    content: [
      "A Constituição assegura garantias fundamentais às pessoas investigadas ou acusadas em processos criminais.",
      "Entre essas garantias estão o direito ao silêncio, à ampla defesa e ao contraditório.",
      "A assistência jurídica é importante para assegurar o respeito aos direitos durante o procedimento."
    ],
    readTime: "1 min"
  }
];
