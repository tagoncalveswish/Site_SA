/*
  ============================================================================
  Self Amor Club — WORKSHOPS E EVENTOS
  ============================================================================
  Edita esta lista para atualizar os eventos que aparecem no site.

  Campos de cada evento:
    id          identificador único, sem espaços (ex.: 'pintura-janeiro')
    pillar      'crafts' | 'wellness' | 'community'
    image       fotografia do cartão (ex.: 'assets/img/photos/event-canvas-painting.webp').
                Tamanho recomendado: 704 x 528 px (proporção 4:3). Opcional.
    icon        ilustração usada quando não há fotografia:
                'canvas' | 'hoop' | 'collage' | 'paw' | 'lotus' | 'hills' | 'cup' | 'rainbow'
    title       título em inglês (en) e português (pt)
    description frase curta em inglês (en) e português (pt)
    date        data no formato 'AAAA-MM-DD' (ex.: '2027-01-18'). Vazio ('') = "Em breve".
    time        hora (ex.: '10:00–13:00'). Opcional.
    location    local em inglês (en) e português (pt). Opcional.
    price       preço em inglês (en) e português (pt) (ex.: '35 €'). Vazio = não aparece.
    link        link de inscrição/bilhetes (ex.: formulário ou página de pagamento). Opcional.
                Com link, o botão passa a "Reservar lugar"; sem link, mostra "Tenho interesse".
    interests   interesses do formulário que ficam marcados ao clicar em "Tenho interesse":
                'painting' | 'embroidery' | 'sewing' | 'scrapbooking' | 'vision-boards' |
                'pet-portraits' | 'outdoor-yoga' | 'walks' | 'beach-brunch' | 'boho-events'
    hidden      true para esconder o evento sem o apagar. Opcional.

  Regras automáticas:
    • Eventos com data aparecem primeiro, por ordem cronológica.
    • O evento com data mais próxima aparece em destaque ("A seguir"), com a fotografia.
    • Eventos cuja data já passou deixam de aparecer.
    • Sem data nem local, o cartão mostra só a etiqueta "Em breve" (sem linhas "A anunciar").

  As fotografias atuais são ilustrativas (Pexels, uso gratuito). Troca-as pelas fotografias
  reais dos workshops quando existirem.
  ============================================================================
*/
window.SAC_EVENTS = [
  {
    id: 'canvas-painting',
    pillar: 'crafts',
    image: 'assets/img/photos/event-canvas-painting.webp',
    icon: 'canvas',
    title: { en: 'Canvas Painting', pt: 'Pintura em Tela' },
    description: {
      en: 'Brushes, colour and a blank canvas. Zero pressure.',
      pt: 'Pincéis, cor e uma tela em branco. Sem pressão.'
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
    image: 'assets/img/photos/event-embroidery-sewing.webp',
    icon: 'hoop',
    title: { en: 'Embroidery & Sewing', pt: 'Bordado & Costura' },
    description: {
      en: 'Slow down, stitch by stitch.',
      pt: 'Abranda, ponto a ponto.'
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
    image: 'assets/img/photos/event-scrapbooking.webp',
    icon: 'collage',
    title: { en: 'Scrapbooking & Vision Boards', pt: 'Scrapbooking & Vision Boards' },
    description: {
      en: 'Cut, glue and dream.',
      pt: 'Recorta, cola e sonha.'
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
    image: 'assets/img/photos/event-pet-portraits.webp',
    icon: 'paw',
    title: { en: 'Pet Portraits', pt: 'Retratos de Animais' },
    description: {
      en: 'Paint your favourite furry friend.',
      pt: 'Pinta o teu animal favorito.'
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
    image: 'assets/img/photos/event-outdoor-yoga.webp',
    icon: 'lotus',
    title: { en: 'Outdoor Yoga', pt: 'Yoga ao Ar Livre' },
    description: {
      en: 'Move and breathe in the open air.',
      pt: 'Mexe-te e respira ao ar livre.'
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
    image: 'assets/img/photos/event-mindful-walks.jpg',
    icon: 'hills',
    title: { en: 'Mindful Walks', pt: 'Caminhadas Conscientes' },
    description: {
      en: 'Walk together, come back lighter.',
      pt: 'Caminha em grupo e volta mais leve.'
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
    image: 'assets/img/photos/event-beach-brunch.webp',
    icon: 'cup',
    title: { en: 'Beach Brunch', pt: 'Brunch na Praia' },
    description: {
      en: 'Good food, sea breeze, new friends.',
      pt: 'Boa comida, brisa do mar, novas amizades.'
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
    image: 'assets/img/photos/event-boho-gathering.webp',
    icon: 'rainbow',
    title: { en: 'Boho Outdoor Gathering', pt: 'Encontro Boho ao Ar Livre' },
    description: {
      en: 'An open-air afternoon to create and connect.',
      pt: 'Uma tarde ao ar livre para criar e conviver.'
    },
    date: '',
    time: '',
    location: { en: '', pt: '' },
    price: { en: '', pt: '' },
    link: '',
    interests: ['boho-events']
  }
];
