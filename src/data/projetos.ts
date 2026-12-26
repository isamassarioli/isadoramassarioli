// Projetos do portfólio da home.
// Projetos da agência abrem o detalhe na própria home (campo "imagens").
// Projetos de produto levam para a página do case (campo "href").

export type Categoria = 'produto' | 'branding' | 'social' | 'web';

// enquadramento: posição da imagem no card (CSS object-position), quando o centro corta o que importa.
export interface Imagem { src: string; alt: string; enquadramento?: string; }

// Case em 3 atos, no formato das postagens: o que o cliente pediu, o que eu fiz e o resultado.
// "curto" aparece no card da página inicial; o restante, no detalhe em /portfolio.
// Números só entram quando são reais e informados pelo cliente.
export interface Caso {
  curto: { pediu: string; fiz: string; resultado: string };
  pediu: string[];
  fiz: string[];
  resultado: string[];
  numeros?: { numero: string; rotulo: string }[];
}

export interface Projeto {
  nome: string;
  cats: Categoria[];
  tags: string[];
  desc: string;
  capa?: Imagem;
  imagens?: Imagem[];
  link?: string;
  href?: string;
  caso?: Caso;
}

export const categorias: { id: Categoria | 'todos'; rotulo: string }[] = [
  { id: 'todos', rotulo: 'Todos' },
  { id: 'produto', rotulo: 'Produto & UX' },
  { id: 'branding', rotulo: 'Identidade & Branding' },
  { id: 'social', rotulo: 'Social Media' },
  { id: 'web', rotulo: 'Páginas Web' },
];

export const rotuloCategoria: Record<Categoria, string> = {
  produto: 'Produto & UX',
  branding: 'Identidade & Branding',
  social: 'Social Media',
  web: 'Páginas Web',
};

export const projetos: Projeto[] = [
  {
    nome: 'Portal Titãs da Robótica',
    cats: ['produto', 'web'],
    tags: ['Arquitetura de informação', 'Pesquisa', 'Portal'],
    desc: 'Portal oficial da equipe de robótica do Ifes Campus Colatina, com 10 anos de história organizados num só lugar.',
    capa: { src: '/images/cases/titas-da-robotica/home.webp', alt: 'Página inicial do portal Titãs da Robótica com o logo da equipe e foto do grupo na competição CBR 2025' },
    href: '/productdesign/titas-da-robotica',
  },
  {
    nome: 'Submissão de projetos FAPES',
    cats: ['produto'],
    tags: ['UX/UI', 'Wizard', 'Figma Make'],
    desc: 'Tela de submissão em 4 etapas para editais da FAPES, feita para pesquisadores com prazo apertado.',
    capa: { src: '/images/cases/fapes-submissao/etapa-1.webp', alt: 'Primeira etapa do wizard de submissão de projetos da FAPES, com indicador de progresso e dados do coordenador pré-preenchidos' },
    href: '/productdesign/fapes-submissao',
  },
  {
    nome: 'Vello CRM',
    cats: ['produto', 'branding'],
    tags: ['Branding B2B', 'Página de vendas', 'UI'],
    desc: 'Identidade visual e página de vendas para um sistema de gestão com IA voltado a revendas de carros e motos.',
    capa: { src: '/images/cases/vello-crm/capa.webp', enquadramento: 'left top', alt: 'Topo da página de vendas do Vello CRM em azul-marinho, com o título sobre revendas de 200 veículos e os botões de demonstração' },
    href: '/productdesign/vello-crm',
  },
  {
    nome: "Yamoh Moda Praia",
    cats: ["social"],
    tags: ["Estratégia", "Social Media", "Catálogo online"],
    desc: "Comunicação para uma marca de moda praia de corpos reais vender para fora de Colatina, quebrando o medo de comprar biquíni pela internet.",
    capa: { src: "/images/cases-marca/yamoh/capa.webp", alt: "Três capas de carrosséis da Yamoh: o catálogo online, Réveillon vista uma cor e o TBT com fotos de clientes na praia" },
    caso: {
      curto: {
        pediu: "Vender para fora de Colatina e quebrar o medo de comprar biquíni pela internet.",
        fiz: "Padronizei a comunicação, criei postagens que respondem às dúvidas de quem compra online e um catálogo online.",
        resultado: "+200 seguidores no primeiro mês e os primeiros envios para fora de Colatina.",
      },
      pediu: [
        "Levar a marca para clientes de fora de Colatina, quebrando a insegurança de comprar moda praia pela internet.",
        "Mostrar o diferencial da Yamoh: modelagem que se adapta a corpos reais e estampas exclusivas, que nunca se repetem.",
      ],
      fiz: [
        "Padronizei a comunicação no tom de amiga para amiga: direto, simples e sem termo técnico.",
        "Criei postagens estratégicas que respondem ao medo de quem compra online, como o carrossel dos 3 mitos sobre biquíni comprado pela internet.",
        "Organizei a política de trocas nos destaques do Instagram, para a dúvida ser respondida antes de virar desistência.",
        "Criei o catálogo online, a porta de entrada para clientes de fora da cidade.",
        "Fiz a campanha Cardume para o desfile Colatina Tá na Moda.",
      ],
      resultado: [
        "Mais 200 seguidores no primeiro mês de projeto.",
        "Comunicação padronizada em todos os canais.",
        "Os primeiros envios para fora de Colatina.",
      ],
      numeros: [
        { numero: "+200", rotulo: "seguidores no primeiro mês" },
      ],
    },
    imagens: [
      { src: "/images/cases-marca/yamoh/capa.webp", alt: "Três capas de carrosséis da Yamoh: o catálogo online, Réveillon vista uma cor e o TBT com fotos de clientes na praia" },
      { src: "/images/cases-marca/yamoh/catalogo.webp", alt: "Capa do carrossel sobre o catálogo online da Yamoh, com um notebook aberto no site na beira da praia" },
      { src: "/images/cases-marca/yamoh/reveillon-cor.webp", alt: "Capa do carrossel de Réveillon Vista uma cor, viva um desejo, com biquínis coloridos sobre água azul" },
      { src: "/images/cases-marca/yamoh/reveillon-looks.webp", alt: "Capa do carrossel de Réveillon Onde você vai virar o ano, com biquínis e maiôs sobre água azul" },
      { src: "/images/cases-marca/yamoh/natal.webp", alt: "Capa do carrossel de Natal Qual dessas mulheres você vai presentear, com uma árvore de Natal feita de acessórios de praia" },
      { src: "/images/cases-marca/yamoh/mulher-praia.webp", alt: "Capa do carrossel Toda praia tem essas 3 mulheres, qual delas é você, em colagem com fotos de praia" },
      { src: "/images/cases-marca/yamoh/tbt.webp", alt: "Capa do TBT com fotos de clientes na praia presas em um mural" },
      { src: "/images/cases-marca/yamoh/mitos-01.webp", alt: "Capa do carrossel da Yamoh com a pergunta Será que vai servir em mim e a chamada 3 mitos que travam sua compra de biquíni online" },
      { src: "/images/cases-marca/yamoh/mitos-02.webp", alt: "Slide com a pergunta E se não servir e o texto sobre mensagens de clientes que quase desistiram de comprar biquíni pela internet" },
      { src: "/images/cases-marca/yamoh/mitos-03.webp", alt: "Slide do mito 1, biquíni comprado online nunca serve direito, sobre a imagem de uma boia salva-vidas" },
      { src: "/images/cases-marca/yamoh/mitos-04.webp", alt: "Slide com a verdade, a peça se adapta a você, e o print de uma mensagem de cliente elogiando o atendimento" },
      { src: "/images/cases-marca/yamoh/mitos-05.webp", alt: "Slide do mito 2, a peça nunca é igual à da foto, com um biquíni estampado sobre água azul" },
      { src: "/images/cases-marca/yamoh/mitos-06.webp", alt: "Grade de fotos de clientes usando os biquínis da Yamoh, com a frase o que você vê é exatamente o que a peça é" },
      { src: "/images/cases-marca/yamoh/mitos-07.webp", alt: "Slide do mito 3, moda praia online só serve pra corpo padrão, com dois manequins vestindo biquínis" },
      { src: "/images/cases-marca/yamoh/mitos-08.webp", alt: "Slide com a verdade, aqui corpo real não é exceção, é a regra, e a foto de uma cliente sorrindo" },
      { src: "/images/cases-marca/yamoh/mitos-09.webp", alt: "Slide final convidando a mandar mensagem no direct para escolher o modelo certo para o corpo" },
      { src: "/images/cases-marca/yamoh/politica-trocas.webp", alt: "Dez stories da política de trocas e devoluções da Yamoh, com prazos, como funciona a troca e direito de arrependimento" },
      { src: "/images/cases-marca/yamoh/cardume.webp", alt: "Peça da campanha Cardume com o convite Vem fazer parte do nosso cardume para o desfile Colatina Tá na Moda" },
    ],
  },
  {
    nome: "Well Cargo",
    cats: ["social"],
    tags: ["Estratégia", "Social Media", "LinkedIn", "Reels"],
    desc: "Instagram e LinkedIn de um agente de cargas internacionais, falando com empresas que já importam e exportam.",
    capa: { src: "/images/cases-marca/well-cargo/capa.webp", alt: "Três posts da Well Cargo lado a lado em verde: o que faz um agente de cargas, a carga que trava na Ásia e o erro no conhecimento de embarque" },
    caso: {
      curto: {
        pediu: "Explicar o trabalho de um agente de cargas para quem já importa e exporta, no Instagram e no LinkedIn.",
        fiz: "Diagnóstico, estratégia, linhas editoriais, um sistema de posts no Figma, calendário e roteiros de Reels.",
        resultado: "Projeto em andamento desde novembro de 2026, com calendário mensal e o mesmo padrão visual nas duas redes.",
      },
      pediu: [
        "Mostrar o que a Well Cargo faz: agenciamento de frete marítimo, principalmente de importação, e de frete aéreo.",
        "Falar com empresas que já importam ou exportam, deixando claro o que a Well não é: armador, companhia aérea, trading ou despachante aduaneiro.",
      ],
      fiz: [
        "Fiz o diagnóstico dos perfis e a estratégia para o Instagram e o LinkedIn.",
        "Organizei o conteúdo em linhas editoriais: alertas da semana, custo logístico, erros que custam caro (BL, HBL, MBL, AWB), por que a Well e a equipe.",
        "Criei no Figma um sistema de posts com as cores e fontes da marca, para carrosséis, posts e stories manterem o mesmo padrão.",
        "Escrevo os roteiros dos Reels e faço a edição. A gravação é contratada pela Well.",
      ],
      resultado: [
        "Calendário mensal planejado para as duas redes, com Reels, carrosséis, posts e stories.",
        "Um sistema de posts no Figma que mantém o mesmo padrão em cada peça.",
        "Projeto em andamento desde novembro de 2026.",
      ],
    },
    imagens: [
      { src: "/images/cases-marca/well-cargo/capa.webp", alt: "Três posts da Well Cargo lado a lado em verde: o que faz um agente de cargas, a carga que trava na Ásia e o erro no conhecimento de embarque" },
      { src: "/images/cases-marca/well-cargo/agente-01.webp", alt: "Capa do carrossel com estrada, trilho e navio vistos de cima e a frase não precisamos ter navios ou aviões para conectar sua carga ao mundo" },
      { src: "/images/cases-marca/well-cargo/agente-02.webp", alt: "Slide 01 do carrossel explicando o que é um agente de cargas internacionais" },
      { src: "/images/cases-marca/well-cargo/agente-03.webp", alt: "Slide com a tabela de com quem a Well negocia: armadores, companhias aéreas, transportadoras e parceiros" },
      { src: "/images/cases-marca/well-cargo/agente-04.webp", alt: "Slide 02 do carrossel sobre o que a Well não faz: importação, trading e despacho aduaneiro" },
      { src: "/images/cases-marca/well-cargo/agente-05.webp", alt: "Slide final com contêineres e a pergunta seu agente de cargas acompanha a operação do início ao fim" },
      { src: "/images/cases-marca/well-cargo/wca.webp", alt: "Post do LinkedIn com contêineres coloridos e o título quando a carga trava na Ásia, quem resolve é quem está lá" },
      { src: "/images/cases-marca/well-cargo/bl-01.webp", alt: "Capa do carrossel um erro no conhecimento de embarque pode gerar grandes prejuízos, da linha erros que custam caro" },
      { src: "/images/cases-marca/well-cargo/bl-03.webp", alt: "Slide com as divergências mais comuns no BL: peso, volumes, consignatário e instruções" },
      { src: "/images/cases-marca/well-cargo/bl-05.webp", alt: "Slide final perguntando se a equipe confere os drafts antes da emissão final" },
      { src: "/images/cases-marca/well-cargo/acompanha-01.webp", alt: "Capa do carrossel sobre a diferença entre informar um problema e trabalhar para resolvê-lo, com contêineres vistos de cima" },
      { src: "/images/cases-marca/well-cargo/acompanha-05.webp", alt: "Slide final com navio porta-contêineres e a frase escolha quem vai acompanhar sua operação" },
    ],
  },
  {
    nome: "Vitória Merlo",
    cats: ["branding"],
    tags: ["Identidade visual", "Refinamento de símbolo", "Manual de marca"],
    desc: "Identidade de uma psicóloga clínica a partir da tulipa que ela mesma desenhou.",
    capa: { src: "/images/cases-marca/vitoria-merlo/capa.webp", alt: "Logo de Vitória Merlo, psicóloga clínica: uma tulipa em traço contínuo azul sobre o nome escrito à mão" },
    caso: {
      curto: {
        pediu: "Refinar o símbolo de tulipa que ela mesma desenhou, sem perder o traço original.",
        fiz: "Refinei a tulipa, construí as letras V e M a partir das pétalas e entreguei as versões, a paleta e um manual de marca.",
        resultado: "Uma marca pronta para o início dos atendimentos, em 2027, aplicada da papelaria ao Instagram.",
      },
      pediu: [
        "Vitória começa a atender em 2027 e já tinha um símbolo: uma tulipa desenhada por ela.",
        "O pedido era refinar esse desenho para ele funcionar como marca, mantendo o gesto de quem o criou.",
      ],
      fiz: [
        "Refinei a tulipa em um traço contínuo e leve, para ela funcionar em tamanhos pequenos e grandes.",
        "Construí as letras V e M do nome a partir das pétalas, para o símbolo e a assinatura conversarem.",
        "Montei as versões horizontal e vertical, os arquivos em vetor e a paleta de cores.",
        "Entreguei também um manual de marca, com tipografia, direção de fotografia e exemplos de aplicação.",
      ],
      resultado: [
        "O desenho original da cliente preservado como o centro da identidade.",
        "A marca pronta para a papelaria, o consultório e o Instagram antes do primeiro atendimento.",
        "Nas palavras da cliente durante o projeto: “tô amando suas ideias e sua disposição pra me ouvir”.",
      ],
    },
    imagens: [
      { src: "/images/cases-marca/vitoria-merlo/capa.webp", alt: "Logo de Vitória Merlo, psicóloga clínica: uma tulipa em traço contínuo azul sobre o nome escrito à mão" },
      { src: "/images/cases-marca/vitoria-merlo/essencia.webp", alt: "Página do manual em vinho com a frase presença que acolhe e as palavras escuta, cuidado e singularidade ao lado da tulipa" },
      { src: "/images/cases-marca/vitoria-merlo/simbolo.webp", alt: "Página do manual com a tulipa em destaque e os atributos traço leve, forma orgânica e presença sutil" },
      { src: "/images/cases-marca/vitoria-merlo/versoes.webp", alt: "Página do manual com as três composições da marca: horizontal integrada, horizontal lateral e vertical" },
      { src: "/images/cases-marca/vitoria-merlo/paleta.webp", alt: "Paleta de cores da marca: amarelo âmbar, azul claro, vinho espresso, lilás claro e rosa" },
      { src: "/images/cases-marca/vitoria-merlo/tipografia.webp", alt: "Página de tipografia do manual com a letra manuscrita e a frase um espaço para ser você" },
      { src: "/images/cases-marca/vitoria-merlo/papelaria.webp", alt: "Página do manual sobre a assinatura, com cartões, envelope, papel timbrado e caderno da marca" },
      { src: "/images/cases-marca/vitoria-merlo/aplicacoes.webp", alt: "Página do manual com a marca aplicada em papelaria, caneca, sacola e carimbo" },
      { src: "/images/cases-marca/vitoria-merlo/digital.webp", alt: "Página do manual com o perfil do Instagram no celular e posts da marca na tela do notebook" },
      { src: "/images/cases-marca/vitoria-merlo/mockups.webp", alt: "Página de mockups com caderno, caneca, carimbo, sacola e cartão de visita da marca" },
    ],
  },
  {
    nome: "Madre Pizzas",
    cats: ["branding"],
    tags: ["Rebranding", "Estratégia", "Campanhas"],
    desc: "Rebranding de uma pizzaria artesanal que precisava parecer o que entrega: longe da cara de fast-food, perto de um presente.",
    caso: {
      curto: {
        pediu: "Afastar a marca da estética de lanchonete e mostrar a qualidade de uma pizza artesanal.",
        fiz: "Mantive a mãe pássaro do símbolo, modernizei o traço e troquei o vermelho do fast-food por azul e verde.",
        resultado: "Campanhas de sucesso, mais seguidores e uma marca vista como premium na cidade.",
      },
      pediu: [
        "Afastar a marca da estética de lanchonete popular e de fast-food.",
        "Refletir a qualidade do produto artesanal: pizza de longa fermentação, com ingredientes selecionados e massa aberta na frente do cliente.",
        "Manter a essência do símbolo da mãe pássaro alimentando o filhote, com um traço mais dinâmico.",
      ],
      fiz: [
        "Mantive o símbolo, que carrega o significado do nome: madre é mãe em italiano. Modernizei o traço e tirei o nome de dentro do ninho para a marca respirar.",
        "Troquei o vermelho, o laranja e o excesso de preto pelo azul, que traz calma e sofisticação, com o verde como complemento, ligado ao frescor dos ingredientes.",
        "Desenhei a marca para brilhar no Instagram e na embalagem de delivery, que precisava chegar como um presente.",
        "Planejei as campanhas de lançamento no Instagram.",
      ],
      resultado: [
        "Campanhas que deram certo, como a do Dia dos Namorados de 2024 e a da pizza em pedaço, uma edição única.",
        "Aumento da base de seguidores.",
        "A Madre passou a ser vista como uma marca premium na cidade inteira.",
      ],
    },
    imagens: [
      { src: "/images/cropped/04-1.png", alt: "Voucher promocional da Madre Pizzas com 15% de desconto, foto de pizzas e QR code no verso" },
      { src: "/images/cropped/04-2.png", alt: "Logo horizontal da Madre Pizzas em branco e dourado sobre fundo azul-marinho" },
      { src: "/images/cropped/04-3.png", alt: "Logo vertical da Madre Pizzas aplicado em duas versões de cor, fundo verde e fundo azul" },
      { src: "/images/cropped/04-4.png", alt: "Símbolo da Madre Pizzas em verde, formado por folhas estilizadas com um ponto dourado" },
      { src: "/images/cropped/04-5.png", alt: "Logo horizontal da Madre Pizzas em branco e dourado sobre fundo verde" },
      { src: "/images/cropped/04-6.png", alt: "Caixa de pizza aberta com o logo da Madre Pizzas em azul na tampa e uma pizza de pepperoni dentro" },
      { src: "/images/cropped/04-7.png", alt: "Caixa de pizza azul-marinho fechada com o logo da Madre Pizzas em branco e dourado" }
    ]
  },
  {
    nome: "GDN",
    cats: ["branding"],
    tags: ["Branding", "Mockups"],
    desc: "Marca construída do zero para loja de tecnologia: logo em variações de cor, aplicada em fachada, uniforme e cartão de visita.",
    imagens: [
      { src: "/images/cropped/05-1.png", alt: "Cartão de visita cinza-escuro com o logo da GDN em branco e seta amarela" },
      { src: "/images/cropped/05-2.png", alt: "Pilha de cartões de visita azul-marinho com o logo da GDN" },
      { src: "/images/cropped/05-3.png", alt: "Camiseta azul-marinho com o logo da GDN bordado no peito" },
      { src: "/images/cropped/05-4.png", alt: "Fachada de loja com placa escura e o logo GDN Store em branco e amarelo" }
    ]
  },
  {
    nome: "Nova Energy Solutions",
    cats: ["branding"],
    tags: ["Branding"],
    desc: "Identidade para empresa de energia solar, do símbolo N ao aplicativo em copo térmico, pasta institucional e cartaz de rua.",
    imagens: [
      { src: "/images/cropped/06-1.png", alt: "Símbolo da Nova Energy Solutions: letra N branca com círculos em azul e lilás sobre fundo verde-petróleo" },
      { src: "/images/cropped/06-2.png", alt: "Pilha de cartões de visita verde-petróleo com o logo da Nova Energy Solutions" },
      { src: "/images/cropped/06-3.png", alt: "Cartaz colado na parede com foto de casa e o logo da Nova Energy Solutions" },
      { src: "/images/cropped/06-4.png", alt: "Pasta institucional e papel timbrado da Nova Energy Solutions" },
      { src: "/images/cropped/06-5.png", alt: "Cartaz em moldura na parede externa com o logo da Nova Energy Solutions" },
      { src: "/images/cropped/06-6.png", alt: "Quatro variações do logo da Nova Energy Solutions em fundos verde-petróleo e creme" }
    ]
  },
  {
    nome: "Leandro Rampinelli",
    cats: ["branding"],
    tags: ["Branding", "Mockups"],
    desc: "Marca pessoal para fisioterapeuta, com símbolo de coluna vertebral em dourado aplicado em uniforme, placa de consultório e tablet.",
    imagens: [
      { src: "/images/cropped/07-1.png", alt: "Logo de Leandro Rampinelli, fisioterapeuta, com símbolo de coluna vertebral dourada sobre fundo escuro" },
      { src: "/images/cropped/07-2.png", alt: "Placa de acrílico de consultório com o logo de Leandro Rampinelli" },
      { src: "/images/cropped/07-3.png", alt: "Símbolo de silhueta humana com coluna vertebral dourada sobre fundo preto" },
      { src: "/images/cropped/07-4.png", alt: "Costas de camisa polo preta com o logo de Leandro Rampinelli" },
      { src: "/images/cropped/07-5.png", alt: "Papel texturizado sobre mesa de madeira com o logo de Leandro Rampinelli" },
      { src: "/images/cropped/07-6.png", alt: "Tablet e celular exibindo o logo de Leandro Rampinelli" },
      { src: "/images/cropped/07-7.png", alt: "Logo de Leandro Rampinelli em relevo aplicado em parede clara" }
    ]
  },
  {
    nome: "Saiph Team",
    cats: ["branding"],
    tags: ["Branding"],
    desc: "Identidade de startup inspirada em constelações, aplicada em capa de vinil conceitual, wallpaper de desktop e mockups de estúdio.",
    imagens: [
      { src: "/images/cropped/08-1.png", alt: "Arte da Saiph Team com símbolo circular em azul e laranja sobre fundo escuro" },
      { src: "/images/cropped/08-2.png", alt: "Notebook exibindo wallpaper com o logo da Saiph Team" },
      { src: "/images/cropped/08-3.png", alt: "Capa de disco de vinil conceitual com o logo da Saiph Team numa loja de discos" },
      { src: "/images/cropped/08-4.png", alt: "Estrela azul brilhante no céu escuro, referência visual da constelação que inspirou a Saiph Team" }
    ]
  },
  {
    nome: "Andréa Matos",
    cats: ["branding"],
    tags: ["Branding", "Ícones"],
    desc: "Marca para clínica de psicologia, com símbolo psi acolhedor em paleta terrosa e lilás, e conjunto de ícones para aplicativo.",
    imagens: [
      { src: "/images/cropped/09-1.png", alt: "Cartão de visita com o logo de Andréa Matos, psicóloga, sob sombra de folhagem" },
      { src: "/images/cropped/09-2.png", alt: "Logo de Andréa Matos com símbolo psi e coração lilás, fundo claro" },
      { src: "/images/cropped/09-3.png", alt: "Logo de Andréa Matos em versão clara sobre fundo marrom" }
    ]
  },
  {
    nome: "Dra. Sandra Helena Pereira",
    cats: ["branding"],
    tags: ["Rebranding"],
    desc: "Rebranding para ginecologista, com símbolo de lua crescente em rosa e verde e versão circular pronta pra redes sociais.",
    imagens: [
      { src: "/images/cropped/10-1.png", alt: "Logo circular da Dra. Sandra Helena Pereira com lua crescente e silhueta feminina em rosa, fundo verde" },
      { src: "/images/cropped/10-2.png", alt: "Logo horizontal da Dra. Sandra Helena Pereira, ginecologia, terapia sexual e climatério, fundo branco" },
      { src: "/images/cropped/10-3.png", alt: "Símbolo de lua crescente com silhueta feminina sobre círculo rosa" },
      { src: "/images/cropped/10-4.png", alt: "Logo da Dra. Sandra Helena Pereira em branco sobre fundo verde" },
      { src: "/images/cropped/10-5.png", alt: "Símbolo de lua crescente com silhueta feminina em verde-escuro" },
      { src: "/images/cropped/10-6.png", alt: "Versão circular do logo da Dra. Sandra Helena Pereira para perfil em redes sociais" }
    ]
  },
  {
    nome: "Beatriz Soares",
    cats: ["branding"],
    tags: ["Branding"],
    desc: "Marca para doceria saudável, com tipografia manuscrita em rosa vibrante e monograma BS aplicado em 2 paletas de cor.",
    imagens: [
      { src: "/images/cropped/11-1.png", alt: "Logo de Beatriz Soares, doceria saudável, em rosa escuro sobre fundo rosa claro" },
      { src: "/images/cropped/11-2.png", alt: "Logo de Beatriz Soares em rosa escuro sobre fundo verde-claro" },
      { src: "/images/cropped/11-3.png", alt: "Logo de Beatriz Soares em branco sobre fundo rosa escuro" },
      { src: "/images/cropped/11-4.png", alt: "Monograma BS com cupcake em rosa escuro sobre fundo verde-claro" }
    ]
  },
  {
    nome: "Tia Leninha",
    cats: ["branding"],
    tags: ["Branding"],
    desc: "Marca floral para uma professora de reforço, do carimbo personalizado ao luminoso de fachada.",
    imagens: [
      { src: "/images/cropped/12-1.png", alt: "Luminoso de fachada preto com o símbolo floral da Tia Leninha em branco" },
      { src: "/images/cropped/12-2.png", alt: "Logo da Tia Leninha com folhas coloridas em lilás, rosa e amarelo" },
      { src: "/images/cropped/12-3.png", alt: "Logo horizontal da Tia Leninha com folhas coloridas" },
      { src: "/images/cropped/12-4.png", alt: "Carimbo de madeira ao lado da marca impressa da Tia Leninha" }
    ]
  },
  {
    nome: "DJ Consultoria em Gestão Pública",
    cats: ["branding"],
    tags: ["Rebranding"],
    desc: "Rebranding corporativo com monograma DJ, da fachada do escritório ao cartão, ao carimbo e ao Instagram.",
    imagens: [
      { src: "/images/cases-marca/dj-consultoria/capa.webp", alt: "Fachada da DJ Consultoria em Gestão Pública com o logo em relevo, prata e azul" },
      { src: "/images/cases-marca/dj-consultoria/caixa-caneca.webp", alt: "Caixa e caneca brancas com o logo da DJ Consultoria" },
      { src: "/images/cases-marca/dj-consultoria/carimbo-cartao.webp", alt: "Carimbo de madeira e cartão de visita da DJ Consultoria" },
      { src: "/images/cases-marca/dj-consultoria/notebook.webp", alt: "Notebook sobre a mesa com o logo da DJ Consultoria na tela" },
      { src: "/images/cropped/14-1.png", alt: "Logo da DJ Consultoria em Gestão Pública: monograma DJ em prata e azul com seta, sobre fundo preto" },
      { src: "/images/cropped/14-2.png", alt: "Letra J em azul com seta, ícone reduzido da DJ Consultoria, sobre fundo preto" },
      { src: "/images/cropped/14-3.png", alt: "Símbolo J com seta em azul degradê sobre fundo preto" },
      { src: "/images/cropped/14-4.png", alt: "Logo horizontal da DJ Consultoria em Gestão Pública sobre fundo preto" },
      { src: "/images/cropped/14-5.png", alt: "Mockup de story e de post de Instagram com o logo da DJ Consultoria sobre fotos de reunião de negócios" }
    ]
  },
  {
    nome: "Dantas & Benevides",
    cats: ["branding"],
    tags: ["Branding", "Manual de marca"],
    desc: "Identidade para escritório de advocacia, com monograma em dourado aplicado em cartão, carimbo e tela.",
    imagens: [
      { src: "/images/cases-marca/dantas-benevides/carimbo-cartao.webp", alt: "Carimbo de madeira e cartão preto com o logo da Dantas & Benevides" },
      { src: "/images/cases-marca/dantas-benevides/notebook.webp", alt: "Notebook sobre a mesa com o logo da Dantas & Benevides na tela" },
    ]
  },
  {
    nome: "Jefferson Fernandes",
    cats: ["branding"],
    tags: ["Branding", "Mockups"],
    desc: "Marca pessoal para personal trainer, com escudo JF aplicado em camiseta, fachada de academia e fotos de treino.",
    imagens: [
      { src: "/images/cropped/15-1.png", alt: "Placa em fachada de prédio com o logo de Jefferson Fernandes, personal trainer" },
      { src: "/images/cropped/15-2.png", alt: "Variações do logo de Jefferson Fernandes com escudo JF e halteres, em fundo azul-marinho e fundo branco" },
      { src: "/images/cropped/15-3.png", alt: "Mulher treinando em barra fixa vestindo regata com o logo de Jefferson Fernandes" },
      { src: "/images/cropped/15-4.png", alt: "Pessoa levantando barra com anilhas em academia, foto de apoio da marca" },
      { src: "/images/cropped/15-5.png", alt: "Mulher treinando com cordas navais em frente a parede com o logo de Jefferson Fernandes" }
    ]
  },
  {
    nome: "Madre Pizzas",
    cats: ["social"],
    tags: ["Instagram", "TV"],
    desc: "Postagens sazonais para Instagram e material de apresentação em TV da pizzaria.",
    capa: { src: "/images/cases-marca/madre/capa.webp", alt: "Três posts da Madre Pizzas em azul e dourado: a verdadeira pizza italiana, o amor está no ar e a pizza em pedaço às quintas" },
    imagens: [
      { src: "/images/cases-marca/madre/capa.webp", alt: "Três posts da Madre Pizzas em azul e dourado: a verdadeira pizza italiana, o amor está no ar e a pizza em pedaço às quintas" },
      { src: "/images/cases-marca/madre/m01.webp", alt: "Post A verdadeira pizza italiana com foto de pizza e o logo da Madre" },
      { src: "/images/cases-marca/madre/m02.webp", alt: "Post do Dia da Pizza com burrata" },
      { src: "/images/cases-marca/madre/m03.webp", alt: "Post de agradecimento aos clientes com foto do salão cheio" },
      { src: "/images/cases-marca/madre/m04.webp", alt: "Post de Dia dos Namorados O amor está no ar e na Madre também, com massa em formato de coração" },
      { src: "/images/cases-marca/madre/m05.webp", alt: "Post A Madre é o lugar perfeito para celebrar o amor, com foto de um casal" },
      { src: "/images/cases-marca/madre/m06.webp", alt: "Post Presenteie seu amor com uma pizza e ganhe uma pizza doce" },
      { src: "/images/cases-marca/madre/m07.webp", alt: "Post anunciando a pizza em pedaço às quintas-feiras" },
      { src: "/images/cases-marca/madre/m08.webp", alt: "Post A tradição italiana chegou na Madre: experimente a pizza em pedaço" },
      { src: "/images/cases-marca/madre/m09.webp", alt: "Post sobre o rodízio de pedaço às quintas, explicando como funciona" },
      { src: "/images/cases-marca/madre/m10.webp", alt: "Post anunciando a reabertura em 7 de setembro com pizza decorada nas cores do Brasil" },
      { src: "/images/cases-marca/madre/m11.webp", alt: "Post A Madre te espera, e a pizza também: toda quinta tem pizza em pedaço" },
      { src: "/images/cropped/17-1.png", alt: "Grade com seis postagens da Madre Pizzas para Instagram em azul e dourado" },
      { src: "/images/cropped/17-2.png", alt: "Post da Madre Pizzas anunciando novo horário: fechado segunda e terça, aberto de quarta a domingo" },
      { src: "/images/cropped/17-3.png", alt: "Post da Madre Pizzas divulgando pizza em pedaço toda quinta-feira" },
      { src: "/images/cropped/17-4.png", alt: "Post da Madre Pizzas com a frase A verdadeira pizza italiana sobre foto de pizza" },
      { src: "/images/cropped/17-5.png", alt: "Post da Madre Pizzas sobre o Dia da Pizza com burrata" },
      { src: "/images/cropped/17-6.png", alt: "Post da Madre Pizzas para o Dia dos Namorados com massa em formato de coração" }
    ]
  },
  {
    nome: "Ízi Stays",
    cats: ["social"],
    tags: ["Social Media", "Tráfego pago"],
    desc: "Postagens e campanhas pagas para hospedagem, incluindo guia de restaurantes de Vitória.",
    imagens: [
      { src: "/images/cropped/18-1.png", alt: "Post da Ízi Stays com a pergunta Sonhando com suas próximas férias sobre foto de pés numa rede na praia" },
      { src: "/images/cropped/18-2.png", alt: "Carrossel da Ízi Stays com os 5 melhores restaurantes de Vitória" },
      { src: "/images/cropped/18-3.png", alt: "Carrossel da Ízi Stays mostrando quarto, sala e banheiro de apartamento de hospedagem" },
      { src: "/images/cropped/18-4.png", alt: "Post da Ízi Stays com depoimento de hóspede sobre foto de apartamento com vista para o mar" }
    ]
  },
  {
    nome: "E-Redação",
    cats: ["social"],
    tags: ["Social Media", "Tráfego pago"],
    desc: "Conteúdo educativo e de conversão para plataforma de correção de redação do Enem.",
    imagens: [
      { src: "/images/cropped/19-1.png", alt: "Grade com quatro postagens do E-Redação em azul e verde-limão" },
      { src: "/images/cropped/19-2.png", alt: "Post do E-Redação com fotos de alunos em varal e a frase Eles acreditaram, escreveram e conquistaram" },
      { src: "/images/cropped/19-3.png", alt: "Post do E-Redação perguntando o que os alunos aprovados têm em comum" },
      { src: "/images/cropped/19-4.png", alt: "Post do E-Redação divulgando checklist gratuito na bio" },
      { src: "/images/cropped/19-5.png", alt: "Post do E-Redação alertando sobre o erro de não responder ao tema do jeito certo" },
      { src: "/images/cropped/19-6.png", alt: "Post do E-Redação explicando que o Enem segue regras claras de correção" },
      { src: "/images/cropped/19-7.png", alt: "Post do E-Redação convidando para baixar o checklist gratuito" },
      { src: "/images/cropped/19-8.png", alt: "Post do E-Redação com a frase Redação não é dom" }
    ]
  },
  {
    nome: "SOS Energia Solar",
    cats: ["social"],
    tags: ["Estratégia", "Social Media", "Tráfego pago"],
    desc: "Estratégia de conteúdo para uma empresa de energia solar falar com três públicos e se diferenciar num mercado disputado.",
    capa: { src: "/images/cropped/20-3.png", alt: "Post da SOS Energia Solar apresentando os benefícios da energia solar para casa e escritório" },
    caso: {
      curto: {
        pediu: "Se diferenciar num mercado disputado e falar com casas, comércios e o agronegócio.",
        fiz: "Organizei a marca em três pilares e o conteúdo em quatro linhas editoriais, e harmonizei o Instagram.",
        resultado: "+50% em leads e +200 seguidores no período do trabalho.",
      },
      pediu: [
        "Uma empresa no mercado desde 2014, com atendimento forte do projeto à manutenção, precisava se diferenciar de concorrentes com marketing agressivo.",
        "Falar com três públicos diferentes: residencial, comercial e agronegócio.",
      ],
      fiz: [
        "Organizei a marca em três pilares: Sustentabilidade, Continuidade e Vibração, com a paleta de pôr do sol da marca.",
        "Dividi o conteúdo em quatro linhas editoriais: economia e sustentabilidade, qualidade e atendimento, expertise e inovação, e acessibilidade, com linguagem clara e formas de financiamento.",
        "Harmonizei o feed do Instagram.",
      ],
      resultado: [
        "Leads aumentaram mais de 50%.",
        "Mais 200 seguidores no período do trabalho.",
        "Um Instagram com cara de empresa que sabe o que faz.",
      ],
      numeros: [
        { numero: "+50%", rotulo: "em leads" },
        { numero: "+200", rotulo: "seguidores no período do trabalho" },
      ],
    },
    imagens: [
      { src: "/images/cropped/20-1.png", alt: "Logo da SOS Energia Solar em preto com símbolo de círculos concêntricos" },
      { src: "/images/cropped/20-2.png", alt: "Post da SOS Energia Solar sobre sustentabilidade e meio ambiente com foto de painéis solares" },
      { src: "/images/cropped/20-3.png", alt: "Post da SOS Energia Solar apresentando os benefícios da energia solar para casa e escritório" },
      { src: "/images/cropped/20-4.png", alt: "Post da SOS Energia Solar sobre redução da conta de luz" },
      { src: "/images/cropped/20-5.png", alt: "Post da SOS Energia Solar sobre energia infinita e renovável" },
      { src: "/images/cropped/20-6.png", alt: "Post da SOS Energia Solar sobre payback e retorno do investimento" },
      { src: "/images/cropped/20-7.png", alt: "Post da SOS Energia Solar com a frase Invista em um futuro sustentável sobre fundo escuro" }
    ]
  },
  {
    nome: "Tile Pro Services",
    cats: ["social"],
    tags: ["Portfólio", "Redes sociais"],
    desc: "Postagens de portfólio e antes/depois de obras para empresa de acabamento em pisos nos EUA.",
    imagens: [
      { src: "/images/cropped/21-1.png", alt: "Logo da Tile Pro Services em preto e vermelho com símbolo de casa" },
      { src: "/images/cropped/21-2.png", alt: "Post da Tile Pro Services mostrando piso de porcelanato finalizado, marcado como depois" },
      { src: "/images/cropped/21-3.png", alt: "Post da Tile Pro Services mostrando piso em instalação com niveladores, marcado como antes" },
      { src: "/images/cropped/21-4.png", alt: "Post da Tile Pro Services com a frase The perfection is in the details sobre borda de piscina em pedra" },
      { src: "/images/cropped/21-5.png", alt: "Post da Tile Pro Services com banheiro revestido em azulejo escama verde e banheira branca" }
    ]
  },
  {
    nome: "Dra. Marina Malacarne",
    cats: ["social"],
    tags: ["Social Media", "Tráfego pago"],
    desc: "Conteúdo educativo sobre infectologia para redes sociais e campanhas pagas.",
    capa: { src: "/images/cases-marca/marina-malacarne/capa.webp", alt: "Três posts da Dra. Marina Malacarne em rosa e vinho: como as doenças se espalham, Dia do Médico com foto dela e como prevenir doenças de verão" },
    imagens: [
      { src: "/images/cases-marca/marina-malacarne/capa.webp", alt: "Três posts da Dra. Marina Malacarne em rosa e vinho: como as doenças se espalham, Dia do Médico com foto dela e como prevenir doenças de verão" },
      { src: "/images/cases-marca/marina-malacarne/c1.webp", alt: "Capa do carrossel Como as doenças se espalham, com uma mulher gripada enrolada em cobertor" },
      { src: "/images/cases-marca/marina-malacarne/c2.webp", alt: "Slide explicando o que são doenças infecciosas e as formas de transmissão" },
      { src: "/images/cases-marca/marina-malacarne/c3.webp", alt: "Slide sobre pandemia com o exemplo da covid-19" },
      { src: "/images/cases-marca/marina-malacarne/c4.webp", alt: "Slide com cuidados para prevenir a propagação de doenças infecciosas" },
      { src: "/images/cases-marca/marina-malacarne/c5.webp", alt: "Slide final do carrossel com foto da Dra. Marina de jaleco" },
      { src: "/images/cases-marca/marina-malacarne/herpes-01.webp", alt: "Capa do carrossel sobre herpes zoster e a vacina Shingrix" },
      { src: "/images/cases-marca/marina-malacarne/herpes-02.webp", alt: "Slide explicando o que é o herpes zoster" },
      { src: "/images/cases-marca/marina-malacarne/herpes-03.webp", alt: "Slide sobre como evitar o herpes zoster com a vacina" },
      { src: "/images/cases-marca/marina-malacarne/herpes-04.webp", alt: "Slide sobre quem deve tomar a vacina contra herpes zoster" },
      { src: "/images/cases-marca/marina-malacarne/medico.webp", alt: "Post de 18 de outubro, Dia do Médico, com foto da Dra. Marina de jaleco e estetoscópio" },
      { src: "/images/cases-marca/marina-malacarne/v1.webp", alt: "Capa do carrossel Como prevenir doenças de verão, com sol, cadeira de praia e boia" },
      { src: "/images/cases-marca/marina-malacarne/v2.webp", alt: "Slide sobre o clima quente e úmido que favorece doenças no verão" },
      { src: "/images/cases-marca/marina-malacarne/v3.webp", alt: "Slide com as principais doenças de verão: conjuntivite, otite, micose, intoxicação alimentar e dengue" },
      { src: "/images/cases-marca/marina-malacarne/v4.webp", alt: "Slide com cuidados para prevenir doenças de verão, como protetor solar e lavar as mãos" },
      { src: "/images/cases-marca/marina-malacarne/v5.webp", alt: "Slide com mais dicas: beber água, evitar sol forte e usar repelente" },
      { src: "/images/cases-marca/marina-malacarne/v6.webp", alt: "Slide final com foto da Dra. Marina convidando a procurar o médico se notar algum sintoma" },
      { src: "/images/cropped/22-1.png", alt: "Logo da Dra. Marina da Rós Malacarne com símbolo orgânico em tons de rosa e vinho" },
      { src: "/images/cropped/22-2.png", alt: "Post da Dra. Marina Malacarne para o Dia do Médico com foto dela de jaleco" },
      { src: "/images/cropped/22-3.png", alt: "Post da Dra. Marina Malacarne sobre estresse e risco de infecção" },
      { src: "/images/cropped/22-4.png", alt: "Post da Dra. Marina Malacarne convidando a tirar dúvidas sobre ISTs" },
      { src: "/images/cropped/22-5.png", alt: "Post da Dra. Marina Malacarne sobre covid longa" },
      { src: "/images/cropped/22-6.png", alt: "Post da Dra. Marina Malacarne com a frase Indetectável é igual a intransmissível" },
      { src: "/images/cropped/22-7.png", alt: "Post da Dra. Marina Malacarne com cuidados ao visitar um recém-nascido" }
    ]
  },
  {
    nome: "Dra. Sandra Helena Pereira",
    cats: ["social"],
    tags: ["Social Media", "Tráfego pago"],
    desc: "Postagens institucionais e educativas sobre saúde da mulher.",
    capa: { src: "/images/cases-marca/sandra-helena/capa.webp", alt: "Três posts da Dra. Sandra Helena Pereira em rosa e verde, com fotos dela no consultório: menopausa e climatério, câncer de colo de útero é evitável e suplementação na menopausa" },
    imagens: [
      { src: "/images/cases-marca/sandra-helena/capa.webp", alt: "Três posts da Dra. Sandra Helena Pereira em rosa e verde, com fotos dela no consultório: menopausa e climatério, câncer de colo de útero é evitável e suplementação na menopausa" },
      { src: "/images/cases-marca/sandra-helena/m1.webp", alt: "Capa do carrossel Menopausa e Climatério com foto da Dra. Sandra Helena no consultório" },
      { src: "/images/cases-marca/sandra-helena/m2.webp", alt: "Slide explicando o que é a menopausa" },
      { src: "/images/cases-marca/sandra-helena/m3.webp", alt: "Slide sobre o climatério, com uma ampulheta" },
      { src: "/images/cases-marca/sandra-helena/m4.webp", alt: "Slide lembrando que a menopausa não é uma doença" },
      { src: "/images/cases-marca/sandra-helena/m5.webp", alt: "Slide final com o símbolo da marca e foto da Dra. Sandra Helena" },
      { src: "/images/cases-marca/sandra-helena/s1.webp", alt: "Capa do carrossel A importância da suplementação na menopausa" },
      { src: "/images/cases-marca/sandra-helena/s2.webp", alt: "Slide com os quatro suplementos considerados indispensáveis" },
      { src: "/images/cases-marca/sandra-helena/s3.webp", alt: "Slide sobre outros suplementos importantes para a mulher na menopausa" },
      { src: "/images/cases-marca/sandra-helena/s4.webp", alt: "Slide com exemplos de suplementos e para que servem" },
      { src: "/images/cases-marca/sandra-helena/s5.webp", alt: "Slide sobre suplementação personalizada e convite para consulta" },
      { src: "/images/cases-marca/sandra-helena/s6.webp", alt: "Slide final com foto da Dra. Sandra Helena convidando a entender mais na legenda" },
      { src: "/images/cases-marca/sandra-helena/u1.webp", alt: "Capa do carrossel O câncer de colo de útero é evitável, com flores formando um útero" },
      { src: "/images/cases-marca/sandra-helena/u2.webp", alt: "Slide explicando o que é o câncer de colo de útero e a relação com o HPV" },
      { src: "/images/cases-marca/sandra-helena/u3.webp", alt: "Slide sobre prevenção com vacina e exame preventivo" },
      { src: "/images/cases-marca/sandra-helena/u4.webp", alt: "Slide com dados sobre o HPV no Brasil e a vacina pelo SUS" },
      { src: "/images/cases-marca/sandra-helena/u5.webp", alt: "Slide final com o símbolo da marca da Dra. Sandra Helena" },
      { src: "/images/cropped/23-1.png", alt: "Símbolo da Dra. Sandra Helena Pereira: lua crescente com silhueta feminina sobre círculo rosa" },
      { src: "/images/cropped/23-2.png", alt: "Post de apresentação com foto da Dra. Sandra Helena e a pergunta Quem é Sandra Helena" },
      { src: "/images/cropped/23-3.png", alt: "Post com foto da Dra. Sandra Helena falando dos mais de 40 anos cuidando da saúde de mulheres" },
      { src: "/images/cropped/23-4.png", alt: "Post da Dra. Sandra Helena Pereira sobre terapia sexual" },
      { src: "/images/cropped/23-5.png", alt: "Post da Dra. Sandra Helena Pereira sobre menopausa e climatério com foto dela no consultório" },
      { src: "/images/cropped/23-6.png", alt: "Post da Dra. Sandra Helena Pereira sobre prevenção do câncer de colo de útero" },
      { src: "/images/cropped/23-7.png", alt: "Post com foto antiga em preto e branco da Dra. Sandra Helena sobre sua carreira como obstetra" }
    ]
  },
  {
    nome: "Rações Agromais",
    cats: ["social"],
    tags: ["Social Media", "Stories"],
    desc: "Posts e stories para uma fábrica de rações que atende produtores do Espírito Santo, de Minas Gerais e da Bahia.",
    capa: { src: "/images/cases-marca/agromais/capa.webp", alt: "Três posts da Rações Agromais em verde: potes de ração na prateleira, os estados atendidos e qualidade, confiança e eficiência no trato do rebanho" },
    imagens: [
      { src: "/images/cases-marca/agromais/capa.webp", alt: "Três posts da Rações Agromais em verde: potes de ração na prateleira, os estados atendidos e qualidade, confiança e eficiência no trato do rebanho" },
      { src: "/images/cases-marca/agromais/a1.webp", alt: "Post com potes de ração na prateleira e a frase cada detalhe é supervisionado para seus animais receberem o melhor" },
      { src: "/images/cases-marca/agromais/a2.webp", alt: "Post com carga de ração a granel e a frase qualidade imbatível, confiança garantida" },
      { src: "/images/cases-marca/agromais/b1.webp", alt: "Post com os estados atendidos: Espírito Santo, Minas Gerais e Bahia, e o WhatsApp para contato" },
      { src: "/images/cases-marca/agromais/b2.webp", alt: "Post com produtor tratando o rebanho e os valores qualidade, confiança e eficiência" },
      { src: "/images/cases-marca/agromais/b3.webp", alt: "Post com gado no cocho em uma fazenda e o logo da Agromais" },
    ]
  },
  {
    nome: "Arte no Cuidar",
    cats: ["social"],
    tags: ["Social Media", "Conteúdo educativo"],
    desc: "Conteúdo educativo sobre tratamento de feridas, feito por enfermeiras especialistas para outros profissionais de saúde.",
    capa: { src: "/images/cases-marca/arte-no-cuidar/capa.webp", alt: "Três posts da Arte no Cuidar em verde e dourado: limpeza do sítio cirúrgico, apresentação da enfermeira Valéria e o carrossel sobre skin tears" },
    imagens: [
      { src: "/images/cases-marca/arte-no-cuidar/capa.webp", alt: "Três posts da Arte no Cuidar em verde e dourado: limpeza do sítio cirúrgico, apresentação da enfermeira Valéria e o carrossel sobre skin tears" },
      { src: "/images/cases-marca/arte-no-cuidar/limpeza.webp", alt: "Post sobre limpeza do sítio cirúrgico e qual produto usar, com foto de cirurgia" },
      { src: "/images/cases-marca/arte-no-cuidar/p1.webp", alt: "Capa do carrossel Conheça quem está por trás do cuidado" },
      { src: "/images/cases-marca/arte-no-cuidar/p2.webp", alt: "Slide de apresentação da enfermeira Valéria com a formação e a experiência dela" },
      { src: "/images/cases-marca/arte-no-cuidar/p3.webp", alt: "Slide de apresentação da enfermeira Aline com a formação e a experiência dela" },
      { src: "/images/cases-marca/arte-no-cuidar/p4.webp", alt: "Slide sobre o propósito do perfil: compartilhar conhecimento e inspirar outros profissionais" },
      { src: "/images/cases-marca/arte-no-cuidar/s1.webp", alt: "Capa do carrossel Skin tears, sobre lesões por fricção e como preveni-las" },
      { src: "/images/cases-marca/arte-no-cuidar/s2.webp", alt: "Slide explicando o que é a lesão por fricção" },
      { src: "/images/cases-marca/arte-no-cuidar/s3.webp", alt: "Slide com as causas da lesão por fricção" },
      { src: "/images/cases-marca/arte-no-cuidar/s4.webp", alt: "Slide com dicas de prevenção da lesão por fricção" },
      { src: "/images/cases-marca/arte-no-cuidar/s5.webp", alt: "Slide final convidando a compartilhar as informações" },
    ]
  },
  {
    nome: "Chiuba Store",
    cats: ["web"],
    tags: ["E-commerce", "Landing page"],
    desc: "Landing page, loja Shopify e loja integrada para marca de moda contemporânea.",
    imagens: [
      { src: "/images/cropped/29-1.png", alt: "Logo da Chiuba em tipografia serifada preta sobre fundo claro" },
      { src: "/images/cropped/29-2.png", alt: "Três modelos vestindo blazers com o monograma CH ao fundo" },
      { src: "/images/cropped/29-3.png", alt: "Banner da Chiuba com três modelos em frente a um lago" },
      { src: "/images/cropped/29-4.png", alt: "Modelo de jaqueta vermelha em frente ao monograma CH" },
      { src: "/images/cropped/29-5.png", alt: "Landing page da Chiuba com a chamada Vista sua identidade" },
      { src: "/images/cropped/29-6.png", alt: "Loja Shopify da Chiuba com banner e vitrine de produtos" },
      { src: "/images/cropped/29-7.png", alt: "Loja integrada da Chiuba com grade de produtos e menu de categorias" }
    ],
    link: "https://chiuba-brand-experience.lovable.app/"
  },
];

// Endereço curto de cada projeto, usado em /portfolio#slug (abre o detalhe direto).
// Inclui a categoria porque alguns clientes aparecem em mais de uma (ex.: Madre Pizzas).
export function slugProjeto(p: Projeto): string {
  const base = p.nome
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  return `${base}-${p.cats[0]}`;
}
