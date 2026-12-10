// Página de links (/bio), a que vai na bio do Instagram.
import { contato } from './site';

export const bio = {
  meta: {
    titulo: 'Isadora Massarioli · Links',
    descricao: 'Transformo negócios de alto valor em marcas que o cliente certo deseja. Cases, serviços e contato de Isadora Massarioli.',
  },
  apresentacao: 'estratégia, branding e social media',
  // Mesma frase da identidade no Figma. A parte destacada fica em itálico.
  frase: { antes: 'transformo negócios de alto valor em marcas que o cliente certo ', destaque: 'deseja' },

  // Botão em destaque, primeiro da página. Usa um número de WhatsApp próprio, só para a análise.
  analise: {
    titulo: 'Peça sua análise de perfil gratuita',
    sub: 'Me manda seu @ no WhatsApp',
    href: 'https://wa.me/5527988531270?text=' + encodeURIComponent('Oi, Isadora! Vim pelo Instagram e quero a análise gratuita do meu perfil. Meu @ é '),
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
