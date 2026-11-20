// Textos da página inicial (landing page). Para mudar qualquer frase, edite aqui.
// Seções com lista vazia (depoimentos) não aparecem na página.
import { projetos } from './projetos';

export const lp = {
  meta: {
    titulo: 'Isadora Massarioli · Estratégia, branding e social media',
    descricao:
      'Transformo negócios de alto valor em marcas que o cliente certo deseja. Estratégia, branding e social media, com mais de 50 marcas atendidas desde 2020.',
  },

  hero: {
    eyebrow: 'Estratégia · Branding · Social media',
    // A parte destacada ganha o sublinhado rosa que se desenha sozinho.
    tituloAntes: 'Transformo negócios de alto valor em marcas que o cliente certo ',
    tituloDestaque: 'deseja',
    tituloDepois: '.',
    apoio: 'Seu negócio entrega muito mais do que a marca mostra hoje. Eu cuido da estratégia, do branding e das redes sociais para a marca transmitir o mesmo padrão do que você entrega e atrair quem valoriza isso.',
    objecao: 'Antes do visual, vem o diagnóstico.',
    cta: 'Pedir orçamento',
    cta2: 'Ver cases',
    selo: { numero: '50+', rotulo: 'marcas atendidas desde 2020' },
    fotoAlt: 'Isadora Massarioli com lenço estampado na cabeça e uma orquídea no cabelo, olhando por cima do ombro no meio da mata, com folhas desfocadas em primeiro plano',
  },

  dor: {
    titulo: 'Seu negócio é bom, mas a marca ainda não mostra isso.',
    perguntas: [
      'Será que meu logo passa confiança?',
      'O feed ficou lindo. E o cliente certo?',
      'Por que o concorrente parece mais profissional do que eu?',
      'Meu perfil recebe visitas. Mas isso vira conversa?',
      'Será que o meu Instagram parece o de quem cobra o preço que eu cobro?',
      'Meu perfil explica o que eu faço, mas explica por que me pagar caro?',
      'Preciso refazer tudo para conseguir postar com consistência?',
      'Vale investir em marca antes de vender mais?',
    ],
    fecho: 'Se você já se perguntou alguma dessas coisas, a sua marca provavelmente ainda não está trabalhando por você.',
  },

  estrategia: {
    eyebrow: 'Antes do visual, a estratégia',
    titulo: 'Estratégia não é o post bonito. É o que tá por trás dele.',
    texto: [
      'Antes de abrir o Illustrator, eu monto um diagnóstico da sua marca. É esse documento que decide o que a identidade, o perfil e o conteúdo vão dizer, e para quem.',
      'A estética cria desejo. A estratégia garante que ele chegue em quem pode comprar.',
    ],
    nota: 'Modelo do documento. Os dados de cada cliente ficam só com ele.',
    blocos: [
      { titulo: 'Diagnóstico', texto: 'Onde a marca está hoje: o perfil, a concorrência e o que o cliente vê primeiro.' },
      { titulo: 'Público', texto: 'Quem compra, o que essa pessoa procura e o que ela precisa ouvir para confiar.' },
      { titulo: 'Posicionamento', texto: 'O lugar que a marca ocupa e por que alguém escolheria você, e não o outro.' },
      { titulo: 'Tom de voz', texto: 'Como a marca fala: as palavras que usa e as que evita.' },
      { titulo: 'Pilares de conteúdo', texto: 'Os assuntos que sustentam o perfil, para cada post ter um motivo.' },
      { titulo: 'Calendário', texto: 'O que postar, quando e com qual objetivo.' },
    ],
  },

  prova: {
    titulo: 'Marcas que já passaram por aqui',
    numeros: [
      { numero: '50+', rotulo: 'marcas atendidas' },
      { numero: '2020', rotulo: 'criando marcas desde' },
      { numero: '4', rotulo: 'etapas no método da agência' },
    ],
    // Nomes tirados dos projetos do portfólio, sem repetir.
    marcas: Array.from(new Set(projetos.filter((p) => !p.cats.includes('produto')).map((p) => p.nome))),
    // Só resultados reais, informados pelos clientes.
    resultados: [
      { numero: '+50%', rotulo: 'em leads', cliente: 'SOS Energia Solar' },
      { numero: '+200', rotulo: 'seguidores no primeiro mês', cliente: 'Yamoh Moda Praia' },
      { numero: '+10', rotulo: 'lançamentos planejados', cliente: 'Massarioli Studio' },
    ] as { numero: string; rotulo: string; cliente: string }[],
  },

  cases: {
    eyebrow: 'Cases',
    titulo: 'O que o cliente pediu, o que eu fiz e o resultado',
    // Troque os nomes para mudar os destaques. A categoria escolhe entre projetos com o mesmo nome.
    // Só entram projetos com o campo "caso" preenchido em src/data/projetos.ts.
    destaques: [
      { nome: 'Madre Pizzas', cat: 'branding' },
      { nome: 'Yamoh Moda Praia', cat: 'social' },
      { nome: 'SOS Energia Solar', cat: 'social' },
    ] as { nome: string; cat: 'produto' | 'branding' | 'social' | 'web' }[],
    atos: { pediu: 'O que o cliente pediu', fiz: 'O que eu fiz', resultado: 'O resultado' },
    ver: 'Ver o case completo',
    todos: 'Ver todos os projetos',
  },

  metodo: {
    eyebrow: 'Como funciona',
    titulo: 'Como o projeto acontece',
    texto: 'Todo projeto começa com perguntas, antes de eu abrir o Illustrator. Em cada etapa você sabe o que vai receber.',
    rotuloEntrega: 'Você recebe',
    etapas: [
      { titulo: 'Escuta', texto: 'Uma conversa sobre o negócio, o cliente do seu cliente e o que incomoda na marca hoje.', entrega: 'Briefing e diagnóstico do perfil' },
      { titulo: 'Posicionamento', texto: 'O que a marca diz, para quem e com que tom de voz.', entrega: 'Público, posicionamento e tom de voz' },
      { titulo: 'Identidade', texto: 'Logo, tipografia, paleta e as regras de uso, reunidas no manual de marca.', entrega: 'Identidade visual e manual de marca' },
      { titulo: 'Conteúdo e aplicação', texto: 'A marca nos lugares onde ela aparece: Instagram, embalagem, papelaria e site.', entrega: 'Pilares de conteúdo, calendário e peças' },
    ],
    cta: 'Preencher briefing',
  },

  servicos: {
    eyebrow: 'O que ofereço',
    titulo: 'Serviços',
    itens: [
      { titulo: 'Social media com estratégia', ganho: 'Um perfil à altura do que você entrega.', texto: 'Gestão mensal com diagnóstico, calendário e carrosséis pensados para atrair quem valoriza o seu trabalho. Sem pacote fixo de posts: o plano segue o que a marca precisa.', href: '/portfolio?cat=social', destaque: true },
      { titulo: 'Consultoria estratégica de marca', ganho: 'Saber o que dizer antes de decidir como mostrar.', texto: 'Diagnóstico, público, posicionamento, tom de voz, pilares de conteúdo e calendário, reunidos num guia que orienta todo o resto.', href: '#estrategia' },
      { titulo: 'Identidade visual e branding', ganho: 'Uma marca que desperta desejo onde aparece.', texto: 'Logo, tipografia, paleta e manual de marca, do zero ou num rebranding, da estratégia ao visual aplicado.', href: '/portfolio?cat=branding' },
    ] as { titulo: string; ganho: string; texto: string; href: string; destaque?: boolean }[],
  },

  // Preencha com depoimentos reais. Com a lista vazia, a seção some.
  depoimentos: {
    titulo: 'O que os clientes dizem',
    itens: [] as { texto: string; nome: string; negocio: string }[],
  },

  sobre: {
    eyebrow: 'Sobre',
    titulo: 'Uma marca à altura do que você entrega.',
    textos: [
      'Crio marcas desde 2020. Na minha agência, cuido da estratégia, do branding e das redes sociais de negócios de alto valor: moda, gastronomia, produtos artesanais, exportadores e empresas que entregam mais do que a marca mostra hoje.',
      'Todo projeto começa com perguntas antes de abrir o Illustrator: quem é o cliente do meu cliente, o que ele precisa ver pra confiar e onde essa marca vai aparecer no dia a dia.',
      'Uma marca bonita chama atenção. Uma marca coerente faz o cliente certo escolher você.',
    ],
    fotoAlt: 'Isadora Massarioli com lenço estampado e orquídea no cabelo, mãos no rosto, vista entre folhas verdes desfocadas na mata',
    cta: 'Pedir orçamento',
  },

  faq: {
    eyebrow: 'Dúvidas',
    titulo: 'Perguntas frequentes',
    itens: [
      {
        p: 'Quanto custa um projeto?',
        r: 'Depende do que a sua marca precisa hoje: estratégia, uma identidade nova, um manual, posts, um site ou tudo junto. Com as respostas do briefing, preparo uma proposta com escopo, entregas e investimento.',
      },
      {
        p: 'Por onde eu começo?',
        r: 'Preencha o briefing no fim da página e deixe seu contato. Vou ler suas respostas e conversar com você sobre os próximos passos.',
      },
      {
        p: 'Você faz só o logo ou o pacote completo?',
        r: 'As duas coisas. Dá para contratar só a estratégia, a identidade visual, o manual de marca, as redes sociais ou o branding completo, do posicionamento até a aplicação.',
      },
      {
        p: 'Já tenho logo. Preciso refazer?',
        r: 'Nem sempre. Às vezes a marca é boa e o que falta é estratégia: saber o que dizer, para quem e onde. O diagnóstico mostra se o problema está no visual ou na mensagem.',
      },
      {
        p: 'Com que tipo de negócio você trabalha?',
        r: 'Com negócios de alto valor que já entregam bem e precisam que a marca mostre isso: moda, gastronomia, produtos artesanais, exportadores e empresas de serviço. Marca pessoal e posts avulsos não são o meu foco.',
      },
    ] as { p: string; r: string; link?: { href: string; rotulo: string } }[],
  },

  final: {
    eyebrow: 'Vamos conversar',
    titulo: 'Vamos trabalhar juntos?',
    texto: 'Me conta o que sua marca precisa hoje. Preencha o briefing para eu entender seu projeto e preparar uma proposta.',
    cta: 'Pedir orçamento',
  },
};
