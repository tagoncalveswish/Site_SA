/*
  ============================================================================
  Self Amor Club — WORKSHOPS E EVENTOS
  ============================================================================
  Edita esta lista para atualizar os eventos que aparecem no site.

  Campos de cada evento:
    id          identificador único, sem espaços (ex.: 'pintura-janeiro')
    pillar      'crafts' | 'wellness' | 'community'
    icon        ilustração: 'canvas' | 'hoop' | 'collage' | 'paw' | 'lotus' | 'hills' | 'cup' | 'rainbow'
    title       título em inglês (en) e português (pt)
    description descrição curta em inglês (en) e português (pt)
    date        data no formato 'AAAA-MM-DD' (ex.: '2027-01-18'). Vazio ('') = "A anunciar".
    time        hora (ex.: '10:00–13:00'). Opcional.
    location    local em inglês (en) e português (pt). Vazio = "A anunciar".
    price       preço em inglês (en) e português (pt) (ex.: '35 €'). Vazio = não aparece.
    link        link de inscrição/bilhetes (ex.: formulário ou página de pagamento). Opcional.
                Com link, o botão passa a "Reservar lugar"; sem link, mostra "Tenho interesse".
    interests   interesses do formulário que ficam marcados ao clicar em "Tenho interesse":
                'painting' | 'embroidery' | 'sewing' | 'scrapbooking' | 'vision-boards' |
                'pet-portraits' | 'outdoor-yoga' | 'walks' | 'beach-brunch' | 'boho-events'
    hidden      true para esconder o evento sem o apagar. Opcional.

  Regras automáticas:
    • Eventos com data aparecem primeiro, por ordem cronológica.
    • O evento com data mais próxima aparece em destaque ("A seguir").
    • Eventos cuja data já passou deixam de aparecer.
  ============================================================================
*/
window.SAC_EVENTS = [
  {
    id: 'canvas-painting',
    pillar: 'crafts',
    icon: 'canvas',
    title: { en: 'Canvas Painting', pt: 'Pintura em Tela' },
    description: {
      en: 'Brushes, colour and a blank canvas — paint at your own pace, with zero pressure.',
      pt: 'Pincéis, cor e uma tela em branco — pinta ao teu ritmo, sem pressão nenhuma.'
    },
    date: '',
    time: '',
    location: { en: '', pt: '' },
    price: { en: '', pt: '' },
    link: '',
    interests: ['painting']
  },
  {
    id: 'embroidery-sewing',
    pillar: 'crafts',
    icon: 'hoop',
    title: { en: 'Embroidery & Sewing', pt: 'Bordado & Costura' },
    description: {
      en: 'Slow down stitch by stitch and make something you’ll love to keep.',
      pt: 'Abranda ponto a ponto e cria algo que vais gostar de guardar.'
    },
    date: '',
    time: '',
    location: { en: '', pt: '' },
    price: { en: '', pt: '' },
    link: '',
    interests: ['embroidery', 'sewing']
  },
  {
    id: 'scrapbooking-vision-boards',
    pillar: 'crafts',
    icon: 'collage',
    title: { en: 'Scrapbooking & Vision Boards', pt: 'Scrapbooking & Vision Boards' },
    description: {
      en: 'Cut, glue and dream: turn your memories and intentions into something you can see.',
      pt: 'Recorta, cola e sonha: transforma memórias e intenções em algo que podes ver.'
    },
    date: '',
    time: '',
    location: { en: '', pt: '' },
    price: { en: '', pt: '' },
    link: '',
    interests: ['scrapbooking', 'vision-boards']
  },
  {
    id: 'pet-portraits',
    pillar: 'crafts',
    icon: 'paw',
    title: { en: 'Pet Portraits', pt: 'Retratos de Animais' },
    description: {
      en: 'Paint a portrait of your favourite furry (or feathered) friend.',
      pt: 'Pinta o retrato do teu animal de estimação favorito.'
    },
    date: '',
    time: '',
    location: { en: '', pt: '' },
    price: { en: '', pt: '' },
    link: '',
    interests: ['pet-portraits']
  },
  {
    id: 'outdoor-yoga',
    pillar: 'wellness',
    icon: 'lotus',
    title: { en: 'Outdoor Yoga', pt: 'Yoga ao Ar Livre' },
    description: {
      en: 'Move, breathe and be present in the open air — every body is welcome.',
      pt: 'Mexe-te, respira e está presente ao ar livre — todos os corpos são bem-vindos.'
    },
    date: '',
    time: '',
    location: { en: '', pt: '' },
    price: { en: '', pt: '' },
    link: '',
    interests: ['outdoor-yoga']
  },
  {
    id: 'mindful-walks',
    pillar: 'wellness',
    icon: 'hills',
    title: { en: 'Mindful Walks', pt: 'Caminhadas Conscientes' },
    description: {
      en: 'Walk together, notice the little things and come back feeling lighter.',
      pt: 'Caminha em grupo, repara nos pequenos detalhes e volta mais leve.'
    },
    date: '',
    time: '',
    location: { en: '', pt: '' },
    price: { en: '', pt: '' },
    link: '',
    interests: ['walks']
  },
  {
    id: 'beach-brunch',
    pillar: 'community',
    icon: 'cup',
    title: { en: 'Beach Brunch', pt: 'Brunch na Praia' },
    description: {
      en: 'Good food, sea breeze and creating side by side with new friends.',
      pt: 'Boa comida, brisa do mar e criar lado a lado com novas amizades.'
    },
    date: '',
    time: '',
    location: { en: '', pt: '' },
    price: { en: '', pt: '' },
    link: '',
    interests: ['beach-brunch']
  },
  {
    id: 'boho-gathering',
    pillar: 'community',
    icon: 'rainbow',
    title: { en: 'Boho Outdoor Gathering', pt: 'Encontro Boho ao Ar Livre' },
    description: {
      en: 'An open-air afternoon to create, connect and simply be.',
      pt: 'Uma tarde ao ar livre para criar, conviver e simplesmente estar.'
    },
    date: '',
    time: '',
    location: { en: '', pt: '' },
    price: { en: '', pt: '' },
    link: '',
    interests: ['boho-events']
  }
];
