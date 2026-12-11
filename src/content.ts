// Todo o texto do site mora aqui. Itens marcados com PENDENTE dependem de informação do cliente
// (ver "Pendências do cliente" no briefing) e precisam ser trocados antes de publicar.

import type { IconName } from './components/Icon';

export const brand = {
  name: 'ELO Forja',
  slogan: ['Conectamos pessoas.', 'Desenvolvemos talentos.', 'Geramos resultados.'],
  impact: ['Processo sem gente preparada', 'não se sustenta.', 'Gente preparada sem processo', 'não cresce.'],
  reach: 'Atendimento em todo o Brasil',
};

export const contact = {
  // PENDENTE: número oficial de WhatsApp (só dígitos, com DDI 55 + DDD).
  whatsapp: '5500000000000',
  whatsappLabel: '(00) 00000-0000',
  whatsappMessage: 'Olá! Vim pelo site da ELO Forja e quero saber mais sobre o Diagnóstico 360°.',
  // PENDENTE: e-mail provisório do responsável até o domínio oficial ficar pronto.
  email: 'contato@eloforja.com.br',
  instagram: 'https://www.instagram.com/elo.forja/',
  instagramHandle: '@elo.forja',
  linkedin: '', // futuramente
  // PENDENTE: CNPJ oficial.
  cnpj: '00.000.000/0001-00',
  // Endpoint que recebe os formulários (Formspree, API própria etc.). Vazio = abre o e-mail do visitante.
  formEndpoint: '',
};

export const nav = [
  { to: '/', label: 'Início' },
  { to: '/sobre', label: 'Sobre nós' },
  { to: '/servicos', label: 'Serviços' },
  { to: '/diagnostico-360', label: 'Diagnóstico 360°' },
  { to: '/contato', label: 'Contato' },
];

export const cta = {
  primary: 'Agendar Diagnóstico 360°',
  secondary: 'Conhecer as frentes',
  band: {
    eyebrow: 'Diagnóstico 360°',
    title: ['Transforme pessoas e processos', 'em resultados.'],
    body: 'Conheça as oportunidades de melhoria da sua empresa com o Diagnóstico 360°: clima organizacional, RH e processos analisados em três a quatro semanas, com um plano de ação na entrega.',
  },
};

export const home = {
  hero: {
    eyebrow: 'Consultoria para pequenas e médias empresas',
    lead: 'Integramos pessoas, processos e tecnologia, do diagnóstico à implementação, com resultados acompanhados por indicadores.',
    nodes: ['Pessoas', 'Processos', 'Tecnologia', 'Resultados'],
  },
  fronts: {
    eyebrow: 'Frentes de atuação',
    title: ['Três frentes.', 'Um mesmo elo.'],
    lead: 'Cada frente funciona sozinha, mas o resultado aparece quando elas trabalham juntas.',
  },
  differentials: {
    eyebrow: 'Por que a ELO Forja',
    title: ['A gente não entrega', 'só o diagnóstico.'],
    items: [
      { icon: 'route' as IconName, k: 'Além do diagnóstico', v: 'Saímos do relatório e entramos na rotina: atuamos na implementação das soluções junto com o seu time.' },
      { icon: 'chart' as IconName, k: 'Resultado medido', v: 'Cada ação vira indicador. O avanço é acompanhado e revisado, não presumido.' },
      { icon: 'link' as IconName, k: 'Pessoas e processos juntos', v: 'Gestão de pessoas, sistemas de gestão e ferramentas digitais pensados como um só projeto.' },
      { icon: 'building' as IconName, k: 'Feito para PMEs', v: 'Soluções do tamanho da sua empresa, sem a burocracia de uma consultoria de grande porte.' },
      { icon: 'pin' as IconName, k: 'Atuação nacional', v: 'Atendemos empresas em todo o Brasil, presencialmente ou a distância.' },
    ],
  },
  gallery: {
    eyebrow: 'Na prática',
    title: ['Lado a lado', 'com o seu time.'],
    lead: 'Do treinamento à auditoria interna, a gente está onde o trabalho acontece.',
  },
  instagram: {
    eyebrow: 'Acompanhe',
    body: 'Conteúdo sobre gestão de pessoas, processos e certificações, toda semana no Instagram.',
    action: 'Seguir no Instagram',
  },
};

export type Front = {
  id: string;
  icon: IconName;
  index: string;
  title: string;
  short: string;
  summary: string;
  services: string[];
};

export const fronts: Front[] = [
  {
    id: 'pessoas',
    icon: 'users',
    index: '01',
    title: 'Gestão de Pessoas',
    short: 'Gente preparada para crescer com a empresa.',
    summary: 'Estruturamos o RH da sua empresa, da contratação ao desenvolvimento de líderes, e acompanhamos mês a mês.',
    services: [
      'Recrutamento e seleção',
      'Pesquisa de clima organizacional',
      'Treinamentos',
      'Cargos e salários',
      'Desenvolvimento de líderes',
      'Avaliação de desempenho',
      'Acompanhamento mensal de RH',
    ],
  },
  {
    id: 'sgi',
    icon: 'shield',
    index: '02',
    title: 'SGI — Sistema de Gestão Integrado',
    short: 'Processos organizados e mentoria para a certificação ISO.',
    summary: 'Organizamos processos e indicadores e conduzimos uma mentoria para que a sua empresa implante as normas de qualidade, meio ambiente e saúde e segurança e conquiste a certificação.',
    services: [
      'Mentoria para a ISO 9001 (qualidade)',
      'Mentoria para a ISO 14001 (meio ambiente)',
      'Mentoria para a ISO 45001 (saúde e segurança)',
      'Auditorias internas',
      'Organização de processos',
      'Indicadores de desempenho',
      'Preparação para a auditoria de certificação',
    ],
  },
  {
    id: 'digital',
    icon: 'monitor',
    index: '03',
    title: 'Plataformas Digitais',
    short: 'Tecnologia que sustenta a gestão.',
    summary: 'Ferramentas digitais que ajudam a executar e manter os sistemas de gestão sem depender de planilhas soltas.',
    services: [
      'Ferramentas para execução dos sistemas de gestão',
      'Apoio à manutenção dos processos implantados',
      'Acompanhamento de indicadores',
    ],
  },
];

// Mentoria ISO: a ELO Forja NÃO tem nem emite ISOs. Ela conduz a empresa até a certificação.
// PENDENTE: validar com os sócios as etapas da mentoria.
export const iso = {
  eyebrow: 'Mentoria para certificação ISO',
  title: ['Sua empresa pronta', 'para a certificação.'],
  lead: 'Conduzimos uma mentoria que prepara processos, documentação e pessoas para que a sua empresa conquiste a certificação ISO.',
  action: 'Falar sobre a mentoria ISO',
  norms: [
    { icon: 'badge' as IconName, code: 'ISO 9001', name: 'Qualidade', body: 'Processos padronizados, foco no cliente e melhoria contínua.' },
    { icon: 'leaf' as IconName, code: 'ISO 14001', name: 'Meio ambiente', body: 'Controle de impactos ambientais e atendimento à legislação.' },
    { icon: 'hardhat' as IconName, code: 'ISO 45001', name: 'Saúde e segurança', body: 'Prevenção de riscos e um ambiente de trabalho mais seguro.' },
  ],
  stepsTitle: 'Como funciona a mentoria',
  steps: [
    { icon: 'searchCheck' as IconName, title: 'Diagnóstico de aderência', body: 'Comparamos a rotina da empresa com os requisitos da norma.' },
    { icon: 'map' as IconName, title: 'Plano de implantação', body: 'Prioridades, responsáveis e prazos definidos com o seu time.' },
    { icon: 'file' as IconName, title: 'Processos e documentação', body: 'Estruturamos procedimentos, registros e indicadores.' },
    { icon: 'graduation' as IconName, title: 'Capacitação', body: 'Preparamos líderes e equipes para viver o sistema no dia a dia.' },
    { icon: 'clipboard' as IconName, title: 'Auditoria interna', body: 'Testamos o sistema e corrigimos o que for preciso.' },
    { icon: 'award' as IconName, title: 'Rumo à certificação', body: 'Acompanhamos a empresa até a auditoria do organismo certificador.' },
  ],
};

export const diagnostic = {
  eyebrow: 'Diagnóstico 360°',
  title: ['Uma volta completa', 'pela sua empresa.'],
  lead: 'Uma análise de clima organizacional, RH e processos empresariais, realizada em três a quatro semanas, com entrega de um plano de ação.',
  duration: '3 a 4 semanas',
  // PENDENTE: validar com os sócios a ordem e o nome de cada etapa.
  steps: [
    { icon: 'chat' as IconName, deg: 90, title: 'Clima organizacional', body: 'Ouvimos as pessoas: como está o ambiente, a comunicação e o engajamento do time.' },
    { icon: 'users' as IconName, deg: 180, title: 'RH', body: 'Olhamos as práticas de pessoas: contratação, cargos, avaliação e desenvolvimento.' },
    { icon: 'flow' as IconName, deg: 270, title: 'Processos', body: 'Mapeamos como o trabalho acontece de fato, onde trava e o que pode ser medido.' },
    { icon: 'clipboard' as IconName, deg: 360, title: 'Plano de ação', body: 'Você recebe as oportunidades de melhoria priorizadas, com próximos passos claros.' },
  ],
  deliverables: [
    { icon: 'search' as IconName, k: 'O que analisamos', v: 'Clima organizacional, rotinas de RH e processos empresariais.' },
    { icon: 'clock' as IconName, k: 'Quanto tempo leva', v: 'De três a quatro semanas, conforme o porte e a estrutura da empresa.' },
    { icon: 'clipboard' as IconName, k: 'O que você recebe', v: 'Um plano de ação com as oportunidades de melhoria e as prioridades.' },
    { icon: 'trend' as IconName, k: 'E depois?', v: 'Se fizer sentido, seguimos juntos na implementação e no acompanhamento por indicadores.' },
  ],
  formTitle: 'Agende seu Diagnóstico 360°',
  formLead: 'Conte um pouco sobre a sua empresa. Retornamos para combinar os próximos passos.',
};

export const about = {
  eyebrow: 'Sobre nós',
  title: ['Pessoas preparadas,', 'processos confiáveis.'],
  lead: 'A ELO Forja é uma consultoria fundada por dois sócios, com atuação nacional, voltada ao desenvolvimento de pequenas e médias empresas por meio da integração entre pessoas, processos e tecnologia.',
  // PENDENTE: história completa da empresa.
  story: [
    'Nascemos de uma constatação simples: processo sem gente preparada não se sustenta, e gente preparada sem processo não cresce.',
    'Por isso não paramos no diagnóstico. Atuamos na implementação das soluções e acompanhamos os resultados por meio de indicadores, lado a lado com quem faz a empresa acontecer.',
  ],
  // PENDENTE: nome, foto, formação e trajetória dos fundadores.
  founders: [
    { name: 'Sócio-fundador', role: 'Apresentação em breve', initials: 'EF' },
    { name: 'Sócio-fundador', role: 'Apresentação em breve', initials: 'EF' },
  ],
  purpose: {
    eyebrow: 'Propósito',
    lines: brand.slogan,
  },
  values: [
    { icon: 'link' as IconName, k: 'Elo', v: 'Conectar pessoas, áreas e objetivos em torno do mesmo resultado.' },
    { icon: 'flame' as IconName, k: 'Forja', v: 'Desenvolver talentos com prática, método e acompanhamento.' },
    { icon: 'target' as IconName, k: 'Resultado', v: 'Medir o que muda e ajustar o caminho com base em indicadores.' },
  ],
};

export const services = {
  eyebrow: 'Serviços',
  title: ['Soluções que saem', 'do papel.'],
  lead: 'Conheça em detalhe cada frente de atuação. Você pode começar por uma delas ou integrar as três.',
  materials: {
    eyebrow: 'Materiais de estudo',
    title: 'Conteúdo para quem quer se aprofundar.',
    // PENDENTE: materiais reais (e-books, guias, checklists) quando estiverem prontos.
    body: 'Em breve, guias e materiais gratuitos sobre gestão de pessoas, sistemas de gestão e certificações ISO.',
    action: 'Avise-me quando sair',
  },
};

export const contactPage = {
  eyebrow: 'Contato',
  title: ['Vamos conversar sobre', 'a sua empresa.'],
  lead: 'Fale com a gente pelo WhatsApp, por e-mail ou pelo formulário. Atendemos empresas em todo o Brasil.',
};

export const footer = {
  blurb: 'Consultoria em gestão de pessoas, sistemas de gestão integrados e plataformas digitais para pequenas e médias empresas.',
  isoNote: 'A ELO Forja faz mentoria para empresas conquistarem certificações ISO e não é organismo certificador.',
};

export const cookies = {
  text: 'Usamos apenas cookies essenciais para o site funcionar e lembrar suas escolhas. Saiba mais na nossa',
  link: 'Política de Privacidade',
  accept: 'Entendi',
};

// ---------------------------------------------------------------------------------------------
// IMAGENS — cada espaço abaixo mostra um mockup até receber um arquivo.
// Para usar a foto do cliente: coloque o arquivo em public/images/ e preencha `src`
// (ex.: src: 'images/home-equipe.jpg'). `hint` é só a orientação do mockup; `alt` vai para o site.
// ---------------------------------------------------------------------------------------------
export type Img = { src?: string; alt: string; hint: string; ratio: string; size: string };

export const images = {
  homeGallery: [
    { alt: 'Equipe da ELO Forja em reunião com cliente', hint: 'Sócios em reunião com cliente', ratio: '4 / 5', size: '1200×1500' },
    { alt: 'Treinamento de líderes conduzido pela ELO Forja', hint: 'Treinamento ou workshop com equipe', ratio: '4 / 5', size: '1200×1500' },
    { alt: 'Mapeamento de processos em quadro', hint: 'Mapeamento de processos / auditoria', ratio: '4 / 5', size: '1200×1500' },
  ] as Img[],
  homeDiff: { alt: 'Os sócios da ELO Forja', hint: 'Foto dos sócios juntos (horizontal)', ratio: '16 / 10', size: '1600×1000' } as Img,
  aboutTeam: { alt: 'Equipe ELO Forja', hint: 'Foto ampla: sócios no escritório ou em campo', ratio: '21 / 9', size: '2100×900' } as Img,
  founders: [
    { alt: 'Retrato do sócio-fundador', hint: 'Retrato do sócio 1', ratio: '1 / 1', size: '800×800' },
    { alt: 'Retrato do sócio-fundador', hint: 'Retrato do sócio 2', ratio: '1 / 1', size: '800×800' },
  ] as Img[],
  services: {
    pessoas: { alt: 'Gestão de pessoas', hint: 'Pessoas: treinamento, entrevista ou time', ratio: '4 / 3', size: '1400×1050' },
    sgi: { alt: 'Sistema de gestão integrado', hint: 'SGI: auditoria, processo, chão de fábrica', ratio: '4 / 3', size: '1400×1050' },
    digital: { alt: 'Plataformas digitais', hint: 'Digital: tela da plataforma / dashboard', ratio: '4 / 3', size: '1400×1050' },
  } as Record<string, Img>,
  diagnostic: { alt: 'Diagnóstico 360° em andamento', hint: 'Entrevista ou dinâmica com colaboradores', ratio: '16 / 9', size: '1920×1080' } as Img,
};

// ---------------------------------------------------------------------------------------------
// TEMA SAZONAL — decoração de datas especiais (incluída na mensalidade).
// O Natal está LIGADO por padrão. Para desligar, troque a linha abaixo por:
//   export const SEASON: 'natal' | null = null;
// (ou, sem mexer no código, rode o build com VITE_SEASON=off)
// ---------------------------------------------------------------------------------------------
export const SEASON: 'natal' | null = import.meta.env.VITE_SEASON === 'off' ? null : 'natal';

export const natal = {
  bar: 'Boas festas! Comece 2027 com o Diagnóstico 360°.',
  barAction: 'Agendar para janeiro',
  heroEyebrow: 'Boas festas',
  heroEyebrowRest: ' · consultoria para pequenas e médias empresas',
  band: {
    eyebrow: 'Fim de ano · Diagnóstico 360°',
    title: ['Comece 2027 com pessoas', 'e processos no lugar.'],
    body: 'Aproveite o fim de ano para agendar o Diagnóstico 360°: clima organizacional, RH e processos analisados em três a quatro semanas, com um plano de ação para começar o ano.',
  },
  footer: 'Boas festas e um 2027 de pessoas preparadas e processos confiáveis.',
};
