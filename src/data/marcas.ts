// Marcas da pasta com abas, na página inicial. "projeto" só é preciso quando o nome no portfólio é diferente.
export interface Marca { nome: string; ramo: string; img: string; projeto?: string }
export interface AreaMarcas { id: string; titulo: string; clipe: string; larg: number; alt: number; marcas: Marca[] }

export const areasMarcas: AreaMarcas[] = [
  {
    id: "saude",
    titulo: "Saúde e bem-estar",
    clipe: "/images/papelaria/pasta-saude.webp",
    larg: 130,
    alt: 84,
    marcas: [
      {
        nome: "Vitória Merlo",
        ramo: "psicóloga",
        img: "/images/marcas/vitoria-merlo.webp"
      },
      {
        nome: "Dra. Sandra Helena Pereira",
        ramo: "ginecologista",
        img: "/images/marcas/dra-sandra-helena-pereira.webp"
      },
      {
        nome: "Leandro Rampinelli",
        ramo: "fisioterapeuta",
        img: "/images/marcas/leandro-rampinelli.webp"
      },
      {
        nome: "Dra. Marina Malacarne",
        ramo: "infectologista",
        img: "/images/marcas/dra-marina-malacarne.webp"
      },
      {
        nome: "Arte no Cuidar",
        ramo: "tratamento de feridas",
        img: "/images/marcas/arte-no-cuidar.webp"
      },
      {
        nome: "Andréa Matos",
        ramo: "clínica de psicologia",
        img: "/images/marcas/andrea-matos.webp"
      },
      {
        nome: "Jefferson Fernandes",
        ramo: "personal trainer",
        img: "/images/marcas/jefferson-fernandes.webp"
      }
    ]
  },
  {
    id: "moda",
    titulo: "Moda e gastronomia",
    clipe: "/images/papelaria/pasta-moda.webp",
    larg: 115,
    alt: 150,
    marcas: [
      {
        nome: "Yamoh Moda Praia",
        ramo: "moda praia",
        img: "/images/marcas/yamoh-moda-praia.webp"
      },
      {
        nome: "Madre Pizzas",
        ramo: "pizzaria artesanal",
        img: "/images/marcas/madre-pizzas.webp"
      },
      {
        nome: "Chiuba Store",
        ramo: "moda contemporânea",
        img: "/images/marcas/chiuba-store.webp"
      },
      {
        nome: "Beatriz Soares",
        ramo: "doceria saudável",
        img: "/images/marcas/beatriz-soares.webp"
      }
    ]
  },
  {
    id: "energia",
    titulo: "Energia, obra e agro",
    clipe: "/images/papelaria/pasta-energia.webp",
    larg: 130,
    alt: 134,
    marcas: [
      {
        nome: "Well Cargo",
        ramo: "cargas internacionais",
        img: "/images/marcas/well-cargo.webp"
      },
      {
        nome: "SOS Energia Solar",
        ramo: "energia solar",
        img: "/images/marcas/sos-energia-solar.webp"
      },
      {
        nome: "Nova Energy Solutions",
        ramo: "energia solar",
        img: "/images/marcas/nova-energy-solutions.webp"
      },
      {
        nome: "Rações Agromais",
        ramo: "fábrica de rações",
        img: "/images/marcas/racoes-agromais.webp"
      },
      {
        nome: "Tile Pro Services",
        ramo: "acabamento em pisos, EUA",
        img: "/images/marcas/tile-pro-services.webp"
      }
    ]
  },
  {
    id: "servicos",
    titulo: "Serviços e educação",
    clipe: "/images/papelaria/pasta-servicos.webp",
    larg: 106,
    alt: 150,
    marcas: [
      {
        nome: "GDN",
        ramo: "loja de tecnologia",
        img: "/images/marcas/gdn.webp"
      },
      {
        nome: "E-Redação",
        ramo: "correção de redação do Enem",
        img: "/images/marcas/e-redacao.webp"
      },
      {
        nome: "Ízi Stays",
        ramo: "hospedagem",
        img: "/images/marcas/izi-stays.webp"
      },
      {
        nome: "Dantas & Benevides",
        ramo: "advocacia",
        img: "/images/marcas/dantas-benevides.webp"
      },
      {
        nome: "DJ Consultoria",
        ramo: "gestão pública",
        img: "/images/marcas/dj-consultoria.webp",
        projeto: "DJ Consultoria em Gestão Pública"
      },
      {
        nome: "Tia Leninha",
        ramo: "aulas de reforço",
        img: "/images/marcas/tia-leninha.webp"
      },
      {
        nome: "Saiph Team",
        ramo: "startup",
        img: "/images/marcas/saiph-team.webp"
      }
    ]
  }
];
