export const siteConfig = {
  name: "Império Digital",
  instagram: {
    handle: "@imperio.digital_305",
    url: "https://www.instagram.com/imperio.digital_305/",
  },
  whatsappUrl:
    "https://wa.me/5531998786967?text=Ol%C3%A1%2C%20Imp%C3%A9rio%20Digital!%20Gostaria%20de%20solicitar%20um%20or%C3%A7amento.",
  whatsappDisplay: "(31) 99878-6967",
  contactDestination: "whatsapp" as "whatsapp" | "instagram",
} as const;

export const contactUrl =
  siteConfig.contactDestination === "whatsapp" ? siteConfig.whatsappUrl : siteConfig.instagram.url;

export const navigation = [
  { label: "Início", href: "#inicio" },
  { label: "Serviços", href: "#servicos" },
  { label: "Portfólio", href: "#portfolio" },
  { label: "Sobre", href: "#sobre" },
  { label: "Contato", href: "#contato" },
] as const;

export const services = [
  {
    number: "01",
    title: "Design para redes sociais",
    description:
      "Posts profissionais que valorizam sua marca e tornam sua comunicação mais atrativa.",
    tag: "Social media",
    layout: "wide",
  },
  {
    number: "02",
    title: "Banners e materiais publicitários",
    description: "Peças gráficas desenvolvidas para divulgar produtos, serviços e campanhas.",
    tag: "Publicidade",
    layout: "standard",
  },
  {
    number: "03",
    title: "Vídeos curtos",
    description:
      "Conteúdos visuais dinâmicos para apresentar sua marca, produtos e serviços nas redes sociais.",
    tag: "Motion & vídeo",
    layout: "standard",
  },
  {
    number: "04",
    title: "Identidade visual",
    description:
      "Uma identidade visual personalizada para transmitir a personalidade e os valores da sua empresa.",
    tag: "Branding",
    layout: "wide",
  },
] as const;

export type PortfolioCategory = "Identidade visual" | "Posts" | "Banners" | "Vídeos";

export interface PortfolioItem {
  id: number;
  category: PortfolioCategory;
  format: string;
  placeholder: true;
  art: "identity" | "posts" | "banner" | "video";
}

export const portfolioItems: readonly PortfolioItem[] = [
  {
    id: 1,
    category: "Identidade visual",
    format: "Sistema de marca",
    placeholder: true,
    art: "identity",
  },
  { id: 2, category: "Posts", format: "Conteúdo para redes", placeholder: true, art: "posts" },
  { id: 3, category: "Banners", format: "Peça publicitária", placeholder: true, art: "banner" },
  { id: 4, category: "Vídeos", format: "Vídeo vertical", placeholder: true, art: "video" },
  { id: 5, category: "Posts", format: "Série de conteúdo", placeholder: true, art: "posts" },
  {
    id: 6,
    category: "Identidade visual",
    format: "Aplicação de marca",
    placeholder: true,
    art: "identity",
  },
];

export const portfolioCategories = [
  "Todos",
  "Identidade visual",
  "Posts",
  "Banners",
  "Vídeos",
] as const;

export type PortfolioFilter = (typeof portfolioCategories)[number];

export function filterPortfolio(filter: PortfolioFilter): readonly PortfolioItem[] {
  return filter === "Todos"
    ? portfolioItems
    : portfolioItems.filter((item) => item.category === filter);
}

export const differentials = [
  {
    number: "01",
    title: "Criatividade personalizada",
    description: "Cada projeto deve refletir a personalidade da marca.",
  },
  {
    number: "02",
    title: "Identidade consistente",
    description: "Comunicação visual alinhada à imagem que a empresa deseja transmitir.",
  },
  {
    number: "03",
    title: "Atenção aos detalhes",
    description: "Cuidado com composição, cores, tipografia e acabamento.",
  },
  {
    number: "04",
    title: "Foco em comunicação",
    description: "Materiais desenvolvidos para comunicar melhor e valorizar negócios.",
  },
] as const;
