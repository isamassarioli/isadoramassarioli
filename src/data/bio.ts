// Página de links (/bio), a que vai na bio do Instagram.
import { contato, whatsapp } from './site';

export const bio = {
  meta: {
    titulo: 'Isadora Massarioli · Links',
    descricao: 'Transformo negócios de alto valor em marcas que o cliente certo deseja. Cases, serviços e contato de Isadora Massarioli.',
  },

  frase: 'Seu negócio é bom, mas a marca ainda não mostra isso.',

  // Botão em destaque, primeiro da página: leva ao briefing.
  orcamento: { titulo: 'Quero um orçamento', href: '/#briefing' },

  cases: { titulo: 'Ver cases e resultados', href: '/#cases' },

  // Link discreto no rodapé, para quem ainda não quer preencher o briefing.
  duvida: {
    texto: 'Ainda em dúvida?',
    link: 'Me chama no WhatsApp',
    href: whatsapp('Oi, Isadora! Vim pelo Instagram e quero tirar uma dúvida sobre a minha marca.'),
  },

  servicos: [
    { titulo: 'Social media com estratégia', sub: 'Quero um perfil à altura do que minha marca entrega', href: '/#servicos' },
    { titulo: 'Consultoria de marca', sub: 'Quero saber o que dizer e para quem', href: '/#estrategia' },
    { titulo: 'Identidade visual e branding', sub: 'Logo, cores, tipografia e manual de marca', href: '/portfolio?cat=branding' },
  ],

  // Guia gratuito: preencha "href" com o link do guia. Com o link vazio, o card não aparece.
  guia: {
    href: '',
    selo: 'Gratuito',
    titulo: 'Guia completo do Criador de Conteúdo',
    sub: 'Teste se o nicho que você tá pensando é o certo, ou só o mais óbvio, e crie conteúdos e ganchos que convertem.',
    cta: 'Baixar o guia',
  },

  redes: [
    { rotulo: 'Instagram', href: contato.instagram },
    { rotulo: 'TikTok', href: 'https://www.tiktok.com/@isadoramassarioli' },
    { rotulo: 'LinkedIn', href: contato.linkedin },
    { rotulo: 'Behance', href: contato.behance },
  ],
};
