export interface NavDestinationDto {
  id: string;
  label: string;
  href: string;
}

export interface RealFigureDto {
  id: string;
  value: string;
  label: string;
}

export interface ServiceCaseDto {
  id: string;
  title: string;
  ctaLabel: string;
  imageSrc: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  points: readonly [string, string, string];
  whatsappTopic: string;
}

export interface PaymentBenefitDto {
  id: string;
  title: string;
  detail: string;
  iconKey: "zap" | "wallet" | "shield";
}

export interface PaymentMethodBadgeDto {
  id: string;
  name: string;
  src: string;
}

export interface TrajectoryRowDto {
  id: string;
  title: string;
  description: string;
}

export interface LandingContentDto {
  brand: {
    name: string;
    shortName: string;
    legalName: string;
    tagline: string;
    logoSrc: string;
    logoWidth: number;
    logoHeight: number;
    sinceYears: number;
  };
  navigation: readonly NavDestinationDto[];
  hero: {
    kicker: string;
    headline: string;
    lead: string;
    primaryCtaLabel: string;
    secondaryCtaLabel: string;
    secondaryCtaHref: string;
    imageSrc: string;
    imageAlt: string;
    imageWidth: number;
    imageHeight: number;
    videoMp4Src: string;
    videoWebmSrc: string;
  };
  locationBand: {
    heading: string;
    lead: string;
    figures: readonly RealFigureDto[];
  };
  servicesSection: {
    heading: string;
    lead: string;
    items: readonly ServiceCaseDto[];
  };
  paymentSection: {
    heading: string;
    lead: string;
    ctaLabel: string;
    cardsNote: string;
    benefits: readonly PaymentBenefitDto[];
    methods: readonly PaymentMethodBadgeDto[];
  };
  trajectorySection: {
    heading: string;
    lead: string;
    rows: readonly TrajectoryRowDto[];
  };
  contact: {
    closingStatement: string;
    address: string;
    phoneDisplay: string;
    phoneHref: string;
    email: string;
    emailHref: string;
    whatsappQuoteUrl: string;
    whatsappDirectUrl: string;
    instagramUrl: string;
    instagramHandle: string;
    ctaLabel: string;
  };
  whatsappWidget: {
    chatTitle: string;
    chatSubtitle: string;
    senderName: string;
    welcomeMessage: string;
    buttonLabel: string;
    avatarSrc: string;
    whatsappUrl: string;
  };
}

const LANDING_CONTENT: LandingContentDto = {
  brand: {
    name: "Infinity Engenharias",
    shortName: "Infinity +",
    legalName: "Espaço Infinity + Reformas",
    tagline: "12 Anos Construindo Confiança",
    logoSrc: "/assets/logo/logo-infinityengenharias.png",
    logoWidth: 827,
    logoHeight: 801,
    sinceYears: 12,
  },
  navigation: [
    { id: "servicos", label: "Serviços", href: "#servicos" },
    { id: "parcelamento", label: "Parcelamento", href: "#parcelamento" },
    { id: "trajetoria", label: "Trajetória", href: "#trajetoria" },
    { id: "contato", label: "Contato", href: "#contato" },
  ],
  hero: {
    kicker: "Goiânia e região",
    headline: "Reformas e Construção em 12 vezes sem juros.",
    lead: "Reformas residenciais, construção de casas, reparos e segurança eletrônica com mão de obra parcelada no cartão.",
    primaryCtaLabel: "Solicitar orçamento gratuito",
    secondaryCtaLabel: "Ver serviços",
    secondaryCtaHref: "#servicos",
    imageSrc: "/assets/editorial/hero-cinema.jpg",
    imageAlt:
      "Residência contemporânea iluminada no crepúsculo com fachada em concreto, madeira e espelho d'água em projeto residencial da Infinity Engenharias",
    imageWidth: 1344,
    imageHeight: 756,
    videoMp4Src: "/assets/editorial/hero-video.mp4",
    videoWebmSrc: "/assets/editorial/hero-video.webm",
  },
  locationBand: {
    heading: "Atendimento em Goiânia e região.",
    lead: "Acompanhamento técnico do projeto à entrega das chaves na capital e região metropolitana.",
    figures: [
      {
        id: "anos",
        value: "12 anos",
        label: "De atuação contínua em obras residenciais",
      },
      {
        id: "projetos",
        value: "+1.000",
        label: "Projetos realizados em reformas, construções e reparos",
      },
      {
        id: "parcelas",
        value: "12x",
        label: "Parcelamento da mão de obra sem juros no cartão",
      },
    ],
  },
  servicesSection: {
    heading: "Soluções completas para sua casa.",
    lead: "Equipe própria para reformar, construir do zero, fazer reparos e instalar segurança eletrônica.",
    items: [
      {
        id: "reformas-residenciais",
        title: "Reformas Residenciais",
        ctaLabel: "Orçar reforma",
        imageSrc: "/assets/editorial/service-reformas.jpg",
        imageAlt:
          "Profissional assentando revestimento em pedra natural de grande formato em parede de sala residencial com pé-direito duplo",
        imageWidth: 1024,
        imageHeight: 768,
        points: [
          "Transformação completa do seu espaço",
          "Projetos personalizados",
          "Acabamento premium",
        ],
        whatsappTopic: "Reformas Residenciais",
      },
      {
        id: "construcao-de-casas",
        title: "Construção de Casas",
        ctaLabel: "Orçar construção",
        imageSrc: "/assets/editorial/service-construcao.jpg",
        imageAlt:
          "Engenheiro revisando plantas no canteiro e equipe estruturando casa contemporânea de dois pavimentos em concreto aparente e forro de madeira",
        imageWidth: 1024,
        imageHeight: 768,
        points: [
          "Do projeto à entrega das chaves",
          "Acompanhamento técnico",
          "Materiais de qualidade",
        ],
        whatsappTopic: "Construção de Casas",
      },
      {
        id: "reparos-e-manutencao",
        title: "Reparos e Manutenção",
        ctaLabel: "Orçar reparo",
        imageSrc: "/assets/editorial/service-reparos.jpg",
        imageAlt:
          "Técnico eletricista com multímetro e maleta organizada realizando manutenção em quadro elétrico embutido em parede de concreto e madeira ripada",
        imageWidth: 1024,
        imageHeight: 768,
        points: [
          "Atendimento rápido",
          "Solução definitiva",
          "Profissionais especializados",
        ],
        whatsappTopic: "Reparos e Manutenção",
      },
      {
        id: "seguranca-eletronica",
        title: "Segurança Eletrônica",
        ctaLabel: "Orçar segurança",
        imageSrc: "/assets/editorial/service-seguranca.jpg",
        imageAlt:
          "Técnico instalando câmera de segurança eletrônica discreta sob o beiral de madeira e concreto aparente de uma fachada residencial",
        imageWidth: 1024,
        imageHeight: 768,
        points: [
          "Sistemas modernos",
          "Instalação profissional",
          "Monitoramento eficiente",
        ],
        whatsappTopic: "Segurança Eletrônica",
      },
    ],
  },
  paymentSection: {
    heading: "Parcele sua mão de obra sem juros.",
    lead: "Simule o valor da mão de obra e veja quanto fica por mês antes de pedir seu orçamento.",
    ctaLabel: "Orçar esta obra no WhatsApp",
    cardsNote: "Aceitamos todos os cartões, boleto e Pix",
    benefits: [
      {
        id: "aprovacao",
        title: "Aprovação rápida e sem burocracia",
        detail: "Parcelas e prazo definidos antes da obra começar.",
        iconKey: "zap",
      },
      {
        id: "planejamento",
        title: "Planejamento financeiro que cabe no seu bolso",
        detail: "Parcelas fixas mensais sem pesar no orçamento da casa.",
        iconKey: "wallet",
      },
      {
        id: "sem-juros",
        title: "Comece agora mesmo, sem juros",
        detail: "Vale para reformas, construções, reparos e segurança.",
        iconKey: "shield",
      },
    ],
    methods: [
      { id: "mastercard", name: "Mastercard", src: "/assets/pagamentos/mastercard.svg" },
      { id: "caixa", name: "Caixa", src: "/assets/pagamentos/caixa.svg" },
      { id: "banco-do-brasil", name: "Banco do Brasil", src: "/assets/pagamentos/banco-do-brasil.svg" },
      { id: "bradesco", name: "Bradesco", src: "/assets/pagamentos/bradesco.svg" },
      { id: "boleto", name: "Boleto Bancário", src: "/assets/pagamentos/boleto-bancario.svg" },
      { id: "pix", name: "Pix", src: "/assets/pagamentos/pix.svg" },
    ],
  },
  trajectorySection: {
    heading: "Do orçamento à entrega das chaves.",
    lead: "Acompanhamento direto da vistoria gratuita no imóvel até o acabamento final.",
    rows: [
      {
        id: "vistoria-gratuita",
        title: "Vistoria e orçamento gratuito",
        description: "Visitamos o imóvel em Goiânia ou região e entregamos o escopo fechado antes de começar.",
      },
      {
        id: "equipe-especializada",
        title: "Equipe especializada",
        description: "Profissionais próprios em reformas, construção, reparos e segurança eletrônica.",
      },
      {
        id: "garantia-qualidade",
        title: "Garantia de qualidade",
        description: "Materiais especificados no orçamento e supervisão técnica em cada etapa da obra.",
      },
      {
        id: "atendimento-personalizado",
        title: "Atendimento personalizado",
        description: "Fale direto com a nossa equipe pelo WhatsApp ou telefone, sem intermediários.",
      },
    ],
  },
  contact: {
    closingStatement: "Tire sua obra do papel com orçamento gratuito.",
    address: "Avenida Madri, 1494, Faiçalville, Goiânia, GO",
    phoneDisplay: "62 98496-5368",
    phoneHref: "tel:62984965368",
    email: "tl_felipe@hotmail.com",
    emailHref: "mailto:tl_felipe@hotmail.com?subject=Solicita%C3%A7%C3%A3o%20de%20Or%C3%A7amento%20-%20Infinity%20Engenharias",
    whatsappQuoteUrl: "https://wa.me/556284965368",
    whatsappDirectUrl: "https://wa.me/556284965368",
    instagramUrl: "https://www.instagram.com/infinityengenharias",
    instagramHandle: "@infinityengenharias",
    ctaLabel: "Solicitar orçamento gratuito",
  },
  whatsappWidget: {
    chatTitle: "Infinity Engenharias",
    chatSubtitle: "12 Anos Construindo Confiança",
    senderName: "Infinity Engenharias",
    welcomeMessage: "Ei, como posso te ajudar hoje?",
    buttonLabel: "Solicitar orçamento gratuito",
    avatarSrc: "/assets/fotos/perfil-whatsapp.jpg",
    whatsappUrl: "https://wa.me/556284965368",
  },
};

export function getLandingContent(): LandingContentDto {
  return LANDING_CONTENT;
}
