export type Photo = { file: string; caption: string; category: string };
export type Chapter = {
  title: string;
  description: string;
  image: string;
  note: string;
};
export type Question = { question: string; answer: string };

export const weddingPhotos: Photo[] = [
  {
    file: "wedding-13",
    caption: "O começo de uma nova história",
    category: "Celebração",
  },
  {
    file: "wedding-05",
    caption: "A calma antes do sim",
    category: "Preparativos",
  },
  {
    file: "wedding-07",
    caption: "Os detalhes que também contam",
    category: "Preparativos",
  },
  {
    file: "wedding-15",
    caption: "Só os dois, por um instante",
    category: "Retratos",
  },
  {
    file: "wedding-03",
    caption: "O encontro na cerimônia",
    category: "Cerimônia",
  },
  {
    file: "wedding-06",
    caption: "O vestido, a luz, a expectativa",
    category: "Preparativos",
  },
  {
    file: "wedding-hero",
    caption: "Perto de quem faz parte",
    category: "Celebração",
  },
  {
    file: "wedding-10",
    caption: "Um gesto no meio da cerimônia",
    category: "Cerimônia",
  },
  {
    file: "wedding-08",
    caption: "Um retrato antes de sair",
    category: "Retratos",
  },
  {
    file: "wedding-14",
    caption: "Quando a noite vira cenário",
    category: "Retratos",
  },
  {
    file: "wedding-12",
    caption: "O beijo depois do sim",
    category: "Cerimônia",
  },
  {
    file: "wedding-02",
    caption: "O cenário pronto para receber",
    category: "Celebração",
  },
  {
    file: "wedding-04",
    caption: "Os preparativos do noivo",
    category: "Preparativos",
  },
  {
    file: "wedding-09",
    caption: "A chegada de quem importa",
    category: "Cerimônia",
  },
  {
    file: "wedding-11",
    caption: "A alegria de celebrar junto",
    category: "Celebração",
  },
  {
    file: "wedding-16",
    caption: "A primeira dança dessa história",
    category: "Celebração",
  },
  {
    file: "wedding-01",
    caption: "Um último olhar para os detalhes",
    category: "Retratos",
  },
];

export const fifteenPhotos: Photo[] = [
  { file: "fifteen-hero", caption: "Quinze, do seu jeito", category: "Festa" },
  {
    file: "fifteen-08",
    caption: "Um ensaio entre o verde e a luz",
    category: "Ensaio",
  },
  {
    file: "fifteen-05",
    caption: "Os preparativos começam aqui",
    category: "Preparativos",
  },
  {
    file: "fifteen-11",
    caption: "Encontros no meio da celebração",
    category: "Festa",
  },
  {
    file: "fifteen-15",
    caption: "Um ensaio com a sua personalidade",
    category: "Ensaio",
  },
  {
    file: "fifteen-02",
    caption: "Um retrato, um novo capítulo",
    category: "Retratos",
  },
  {
    file: "fifteen-06",
    caption: "A expectativa antes da festa",
    category: "Preparativos",
  },
  {
    file: "fifteen-14",
    caption: "A dança e quem está por perto",
    category: "Festa",
  },
  {
    file: "fifteen-09",
    caption: "Pequenas pausas no ensaio",
    category: "Ensaio",
  },
  {
    file: "fifteen-03",
    caption: "Com a família, para guardar",
    category: "Festa",
  },
  {
    file: "fifteen-13",
    caption: "Detalhes que têm significado",
    category: "Retratos",
  },
  { file: "fifteen-04", caption: "Leveza em movimento", category: "Ensaio" },
  {
    file: "fifteen-07",
    caption: "Um abraço entre os preparativos",
    category: "Preparativos",
  },
  { file: "fifteen-10", caption: "Um olhar de perto", category: "Retratos" },
  {
    file: "fifteen-12",
    caption: "A noite vista de outro ângulo",
    category: "Festa",
  },
  {
    file: "fifteen-16",
    caption: "A cidade também pode ser cenário",
    category: "Ensaio",
  },
  {
    file: "fifteen-01",
    caption: "Pessoas que fazem parte da história",
    category: "Festa",
  },
];

export const weddingFilms = [
  {
    file: "wedding-film",
    title: "Alexsandria & Bruno",
    label: "Casamento",
    description:
      "Um recorte de encontros, gestos e emoções que dão identidade a esse dia.",
    duration: "02:30",
  },
  {
    file: "wedding-vic",
    title: "Vic & Kiko",
    label: "Filme de casamento",
    description:
      "Um filme mais longo para acompanhar a história e a atmosfera da celebração.",
    duration: "10:52",
  },
  {
    file: "wedding-compact",
    title: "Ari & Rodrigo",
    label: "Compacto de casamento",
    description:
      "Os momentos da celebração reunidos em uma narrativa para rever.",
    duration: "02:40",
  },
  {
    file: "wedding-pre",
    title: "Ari & Rodrigo",
    label: "Pré-wedding",
    description:
      "Antes do casamento, um espaço para contar a história dos dois com outro ritmo.",
    duration: "05:27",
  },
  {
    file: "wedding-dariane",
    title: "Dariane & Guilherme",
    label: "Ensaio",
    description:
      "Um encontro com a câmera fora do tempo e do roteiro da festa.",
    duration: "04:03",
  },
];

export const fifteenFilms = [
  {
    file: "fifteen-ingrid-ensaio",
    title: "Ingrid, 15 anos",
    label: "Ensaio cinematográfico",
    description: "Ensaio cinematográfico da Ingrid.",
    duration: "03:03",
  },
  {
    file: "fifteen-alice-post",
    title: "Alice, 15 anos",
    label: "Teaser de 15 anos",
    description: "Teaser da celebração de 15 anos da Alice.",
    duration: "02:43",
  },
  {
    file: "fifteen-isabela-ensaio",
    poster: "/feerfilmes/fifteen-isabela-hero.jpg",
    title: "Isabela, 15 anos",
    label: "Ensaio cinematográfico",
    description: "Ensaio cinematográfico da Isabela.",
    duration: "02:35",
  },
  {
    file: "fifteen-pi-save-the-date",
    driveId: "1pPXw3bM9p7jBfG0JG83y2-yimt-Uvulc",
    title: "Pi, 15 anos",
    label: "Save the date",
    description: "Save the date de 15 anos.",
    duration: "",
  },
  {
    file: "fifteen-isa-filme-completo",
    driveId: "1oow-8XMbV3e7kWrWHTuPZOhyplnT4-zB",
    title: "Isa, 15 anos",
    label: "Filme de 15 anos",
    description: "O filme da celebração de 15 anos da Isa.",
    duration: "",
  },
  {
    file: "fifteen-camille",
    driveId: "1MEl3SUvmFk6cqcBWGUfvVIHnaO3GSpSf",
    title: "Camille, 15 anos",
    label: "Filme de 15 anos",
    description: "O vídeo da celebração de 15 anos da Camille.",
    duration: "",
  },
  {
    file: "fifteen-pi-teaser",
    driveId: "1RlK2gbVGFzxlZisz9dRW3y6teaQ5rV4Y",
    title: "Pi, 15 anos",
    label: "Teaser de 15 anos",
    description: "Teaser da celebração de 15 anos.",
    duration: "",
  },
  {
    file: "fifteen-alice",
    title: "Alice, 15 anos",
    label: "Teaser de 15 anos",
    description:
      "Os momentos da celebração da Alice em um teaser cheio de brilho e emoção.",
    duration: "02:49",
  },
  {
    file: "fifteen-isadora-teaser",
    title: "Isadora, 15 anos",
    label: "Teaser de 15 anos",
    description:
      "Um recorte vibrante da festa de 15 anos da Isadora para reviver cada instante.",
    duration: "01:40",
  },
  {
    file: "fifteen-film",
    title: "Isa, 15 anos",
    label: "Teaser de 15 anos",
    description:
      "Dos preparativos à pista. Uma noite contada em movimento, com a energia de quem estava lá.",
    duration: "02:27",
  },
  {
    file: "fifteen-isadora-ensaio",
    title: "Isadora, 15 anos",
    label: "Ensaio cinematográfico",
    description:
      "Um ensaio antes da grande noite para traduzir a personalidade da debutante em filme.",
    duration: "02:23",
  },
];

const bookingQuestion: Question = {
  question: "Como consulto uma data e escolho o pacote?",
  answer:
    "Envie a data, o local e uma ideia da programação pelo WhatsApp. Esses detalhes ajudam a conferir disponibilidade e a escolher horas de cobertura e equipe. Condições de contratação, pagamento e prazo de entrega são confirmadas no atendimento.",
};

export const questions = {
  fotoscasamentos: [
    {
      question: "Qual a diferença entre as quatro coberturas?",
      answer:
        "O Essencial cobre até 4 horas com 1 fotógrafo; o Plus, até 6 horas com 1 fotógrafo. O Premium amplia para até 8 horas com 2 fotógrafos; o Epic, até 10 horas com 2 fotógrafos. Confira as etapas incluídas em cada pacote, além da duração.",
    },
    {
      question: "O making of dos dois está incluso?",
      answer:
        "O Plus e o Premium incluem making of da noiva. O Epic inclui making of da noiva e do noivo. O Essencial é voltado ao registro da cerimônia e início da recepção.",
    },
    {
      question: "Quantas fotos recebo? Como é a entrega?",
      answer:
        "O Essencial prevê até 250 fotos editadas e entrega digital em alta resolução. Nos demais pacotes, o material passa por curadoria e edição conforme os itens listados. O Epic inclui galeria digital completa, entrega prioritária e backup. As tabelas não definem um número de fotos para os demais pacotes.",
    },
    {
      question: "Posso incluir ensaio e álbum físico?",
      answer:
        "Sim. O ensaio fotográfico está na tabela como adicional de R$ 1.200. O álbum físico é sob orçamento. A hora extra de fotografia de casamento custa R$ 400.",
    },
    bookingQuestion,
  ],
  videoscasamentos: [
    {
      question: "O Essencial também entrega um filme longo?",
      answer:
        "Não. O Essencial inclui teaser de 1min30s a 2min30s e não inclui filme de destaques. O Premium inclui filme cinematográfico de até 10 minutos; o Cinematográfico, até 15 minutos; o Signature, até 20 minutos.",
    },
    {
      question: "Em quais pacotes a cerimônia vem na íntegra?",
      answer:
        "A cerimônia na íntegra está listada nos pacotes Cinematográfico e Signature. O teaser e o filme de destaques têm propostas diferentes e não substituem esse registro completo.",
    },
    {
      question: "O drone está garantido?",
      answer:
        "O drone está previsto nos pacotes Cinematográfico e Signature, sujeito à autorização do local e à viabilidade das condições de voo. Também pode ser contratado como adicional por R$ 800, com as mesmas condições.",
    },
    {
      question: "O que é Same Day Edit?",
      answer:
        "É uma edição preparada para exibição no dia do evento. O serviço consta no Signature e também aparece como adicional de R$ 1.500. A viabilidade e a estrutura de exibição devem ser alinhadas no atendimento.",
    },
    {
      question: "O ensaio antes do casamento está incluso?",
      answer:
        "O ensaio cinematográfico aparece como adicional de R$ 1.500. Os filmes de ensaio do portfólio mostram essa proposta e não significam que o serviço esteja incluso em todos os pacotes.",
    },
    bookingQuestion,
  ],
  fotos15anos: [
    {
      question: "Qual cobertura combina com a minha programação?",
      answer:
        "O Essencial tem até 4 horas e 1 fotógrafo. O Plus, até 6 horas e 1 fotógrafo, com making of da debutante. O Premium tem até 8 horas e 2 fotógrafos. O Epic chega a até 10 horas e 2 fotógrafos. Confira também as etapas previstas em cada um.",
    },
    {
      question: "O ensaio fotográfico está incluso?",
      answer:
        "O Epic inclui ensaio fotográfico, e o contratante paga apenas o deslocamento. Para os outros pacotes, o ensaio está na tabela como adicional de R$ 1.500.",
    },
    {
      question: "Quantas fotos recebo?",
      answer:
        "O Essencial prevê até 200 fotos editadas com entrega digital em alta resolução. Os outros pacotes trabalham com curadoria e edição das imagens selecionadas, sem quantidade definida na tabela. O Epic inclui galeria digital completa, entrega prioritária e backup.",
    },
    {
      question: "Posso contratar álbum e mais tempo de cobertura?",
      answer:
        "O álbum físico está disponível sob orçamento. A hora extra de fotografia de 15 anos consta como adicional de R$ 350. A disponibilidade é confirmada no atendimento.",
    },
    bookingQuestion,
  ],
  videos15anos: [
    {
      question: "Qual a diferença entre teaser e filme?",
      answer:
        "O teaser reúne um recorte breve da celebração. O Essencial prevê teaser cinematográfico de 2 a 3 minutos. O Plus inclui teaser e filme de até 8 minutos; o Premium inclui teaser e filme de até 15 minutos. O Epic prevê filme de até 15 minutos e outros recursos próprios; o teaser não está listado nesse pacote.",
    },
    {
      question: "O ensaio cinematográfico está incluso?",
      answer:
        "O Epic inclui ensaio cinematográfico, com deslocamento pago pelo contratante. Também é possível contratar o ensaio como adicional de R$ 1.500.",
    },
    {
      question: "Quais recursos fazem parte do Epic?",
      answer:
        "Até 12 horas com 2 filmmakers, making of completo, ensaio cinematográfico, drone sujeito à autorização e viabilidade, Same Day Edit produzido e exibido durante a festa, filme de até 15 minutos e entrega prioritária e digital. Confira os detalhes e a programação no atendimento.",
    },
    {
      question: "Posso incluir depoimentos dos convidados?",
      answer:
        "Sim. Depoimentos de convidados estão na tabela como adicional de R$ 600. A gravação das fotos protocolares aparece por R$ 500; o drone avulso, por R$ 800; e o Same Day Edit, por R$ 1.500.",
    },
    bookingQuestion,
  ],
};

export const weddingChapters: Chapter[] = [
  {
    title: "Antes do sim",
    description:
      "O vestido, os preparativos, o abraço antes de sair. A história começa bem antes da cerimônia.",
    image: "wedding-05",
    note: "Making of conforme o pacote escolhido",
  },
  {
    title: "O encontro",
    description:
      "O caminho até o altar, as mãos que se encontram, a reação de quem acompanha. O centro dessa história.",
    image: "wedding-10",
    note: "Cerimônia e detalhes da celebração",
  },
  {
    title: "Só vocês",
    description:
      "Um intervalo para os dois. Retratos, gestos e a oportunidade de olhar para tudo o que está acontecendo.",
    image: "wedding-15",
    note: "Retratos e momentos do casal",
  },
  {
    title: "Todo mundo junto",
    description:
      "As pessoas queridas, a primeira dança e a energia da recepção. A alegria ganha outros rostos.",
    image: "wedding-11",
    note: "Recepção e pista conforme a cobertura",
  },
];

export const fifteenChapters: Chapter[] = [
  {
    title: "O seu universo",
    description:
      "Um ensaio pode começar na natureza ou ter a cidade como cenário. A ideia é ter a ver com quem você é.",
    image: "fifteen-15",
    note: "Ensaio como adicional ou no Epic",
  },
  {
    title: "A expectativa",
    description:
      "O penteado, os últimos detalhes, a família por perto. Os preparativos também fazem parte da lembrança.",
    image: "fifteen-05",
    note: "Making of conforme o pacote escolhido",
  },
  {
    title: "O grande momento",
    description:
      "A entrada, a dança e os abraços. O que estava na programação encontra o que acontece de forma espontânea.",
    image: "fifteen-14",
    note: "Cerimônia e festa conforme a cobertura",
  },
  {
    title: "A noite é sua",
    description:
      "A festa fica ainda mais sua quando aparecem as pessoas que fazem parte da história. É sobre celebrar junto.",
    image: "fifteen-03",
    note: "Família, encontros e celebração",
  },
];
