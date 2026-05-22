import type { HeroData } from "@/types/hero";

export const mockHeroData: HeroData = {
  featuredPost: {
    eyebrow: "Post em destaque",
    title: "Dinheiro não perdoa falta de disciplina.",
    description:
      "Estratégia, mentalidade e construção de riqueza sem romantizar a realidade.",
    primaryCta: {
      href: "/articles",
      label: "Ler Artigo",
    },
    secondaryCta: {
      href: "https://youtube.com/",
      label: "Explorar conteúdos",
    },
  },
  highlights: [
    {
      iconKey: "focus",
      title: "Foco total",
      description: "Sem distrações",
    },
    {
      iconKey: "strategy",
      title: "Estratégia",
      description: "Antes da ação",
    },
    {
      iconKey: "results",
      title: "Resultados",
      description: "Riqueza é consequência.",
    },
  ],
  stats: [
    {
      iconKey: "readers",
      value: "+35K",
      title: "Leitores",
      description: "Comunidade em crescimento.",
    },
    {
      iconKey: "articles",
      value: "46+",
      title: "Artigos",
      description: "Conteúdo profundo e prático.",
    },
    {
      iconKey: "youtube",
      value: "135K",
      title: "Inscritos",
      description: "No Youtube.",
    },
    {
      iconKey: "essence",
      value: "100%",
      title: "Focado no essencial",
      description: "Sem enrolação, sem filtro.",
    },
  ],
  figure: {
    alt: "Jhonatan Santana em terno escuro.",
    src: "/jhonatan.png",
    outlineSrc: "/jsoutline.svg",
  },
};
