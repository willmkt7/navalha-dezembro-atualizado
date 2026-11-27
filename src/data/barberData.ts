import { ServiceItem, ComfortFeature, GalleryImage } from '../types';
import bigodeImg from '../assets/images/bigode_sobrancelha_1790794950792.jpg';
import luzesImg from '../assets/images/luzes_alinhado_1790794918959.jpg';
import nevouImg from '../assets/images/nevou_platinado_1790794940340.jpg';
import toalhaQuenteImg from '../assets/images/toalha_quente_barba_1790879781128.jpg';
import sobrancelhaImg from '../assets/images/sobrancelha_navalha_1790879795042.jpg';
import hidratacaoImg from '../assets/images/hidratacao_capilar_1790879806407.jpg';
import matizacaoImg from '../assets/images/matizacao_violeta_1790879821311.jpg';
import hidrataMatizaImg from '../assets/images/cabelo_platinado_sedoso_1790879835342.jpg';
import comboPremiumImg from '../assets/images/combo_cabelo_barba_1790879854927.jpg';
import barbaSimplesImg from '../assets/images/barba_simples_navalha_1790879870229.jpg';
const salaoNavalhaImg = '/assets/aistudio/WhatsApp_Image_2026-10-16_at_17.18.42_8d90a401.jpeg';

export {
  bigodeImg,
  luzesImg,
  nevouImg,
  toalhaQuenteImg,
  sobrancelhaImg,
  hidratacaoImg,
  matizacaoImg,
  hidrataMatizaImg,
  comboPremiumImg,
  barbaSimplesImg,
  salaoNavalhaImg
};

export const BUSINESS_INFO = {
  name: 'Barbearia Navalha',
  tagline: 'Barbearia Local • Preço Acessível e Atendimento Individual',
  headline: 'Corte de qualidade, preço acessível e atendimento individual.',
  subheadline: 'Sua barbearia no Centro de Cascavel - Ce. Nossos profissionais barbeiros estão prontos pra te atender com maquinário profissional, ambiente limpo, organizado e climatizado, vagas para estacionar o carro disponíveis, atendemos por agendamento e ordem de chegada.',
  phoneFormatted: '(85) 99156-4729',
  phoneRaw: '5585991564729',
  address: 'R. Prof. José Antônio de Queiroz, 1972 - Centro, Cascavel - CE, 62850-000',
  shortAddress: 'Centro, Cascavel - CE',
  hours: 'Segunda a Sábado: 08:00 - 19:00 | Domingo: 08:00 - 12:00',
  hoursDetail: [
    { days: 'Segunda-feira', time: '08:00 - 19:00', status: 'Aberto' },
    { days: 'Terça-feira', time: '08:00 - 19:00', status: 'Aberto' },
    { days: 'Quarta-feira', time: '08:00 - 19:00', status: 'Aberto' },
    { days: 'Quinta-feira', time: '08:00 - 19:00', status: 'Aberto' },
    { days: 'Sexta-feira', time: '08:00 - 19:00', status: 'Aberto' },
    { days: 'Sábado', time: '08:00 - 19:00', status: 'Aberto' },
    { days: 'Domingo', time: '08:00 - 12:00', status: 'Aberto' },
  ],
  googleMapsUrl: 'https://maps.google.com/?q=R.+Prof.+Jos%C3%A9+Ant%C3%B4nio+de+Queiroz,+1972+-+Centro,+Cascavel+-+CE,+62850-000',
  instagram: '@barbearianavalha.ce',
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'social-express',
    name: 'Social Express',
    category: 'cabelo',
    price: 30,
    duration: '30 min',
    description: 'Corte social na máquina dos lados e tesoura em cima, lateral a partir do pente 2, sem lavagem.',
    image: 'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=800&q=80',
    features: [],
    isPopular: false
  },
  {
    id: 'corte-premium',
    name: 'Corte Premium',
    category: 'cabelo',
    price: 40,
    duration: '40 min',
    description: 'Qualquer estilo de corte de cabelo com lavagem inclusa com shampoo e condicionador.',
    image: 'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=800&q=80',
    features: [],
    isPopular: true
  },
  {
    id: 'barba-express',
    name: 'Barba Express',
    category: 'barba',
    price: 25,
    duration: '20 min',
    description: 'Fazer a barba apenas na máquina, sem navalha e sem toalha aquecida.',
    image: barbaSimplesImg,
    features: [],
    isPopular: false
  },
  {
    id: 'barboterapia',
    name: 'Barboterapia',
    category: 'barba',
    price: 30,
    duration: '25 min',
    description: 'Barba com desenho na navalha e toalha aquecida para facilitar o barbear.',
    image: toalhaQuenteImg,
    features: [],
    isPopular: true
  },
  {
    id: 'barba-do-rei',
    name: 'Barba do Rei',
    category: 'barba',
    price: 40,
    duration: '35 min',
    description: 'Vapor de Ozônio para abrir os poros da sua pele e proporcionar a experiência de um barbear mais que confortável (com desenho na navalha e vaporizador de ozônio).',
    image: bigodeImg,
    features: [],
    isPopular: true
  },
  {
    id: 'combo-navalha',
    name: 'Combo Navalha',
    category: 'combo',
    price: 60,
    duration: '55 min',
    description: 'Corte Premium + Barboterapia.',
    image: comboPremiumImg,
    features: [],
    isPopular: true
  },
  {
    id: 'sobrancelhas',
    name: 'Sobrancelhas',
    category: 'sobrancelha',
    price: 10,
    duration: '10 min',
    description: 'Retirar os pelos em excesso mantendo o design natural, feito na navalha.',
    image: sobrancelhaImg,
    features: [],
    isPopular: true
  },
  {
    id: 'hidratacao',
    name: 'Hidratação',
    category: 'tratamento',
    price: 30,
    duration: '20 min',
    description: 'Hidratação profunda no cabelo, para a restauração nutricional dos fios.',
    image: hidratacaoImg,
    features: [],
    isPopular: false
  },
  {
    id: 'matizacao',
    name: 'Matização',
    category: 'tratamento',
    price: 30,
    duration: '20 min',
    description: 'Desamarelar os fios, deixando a cor mais clara e sólida, para fios brancos ou Platinado/Luzes.',
    image: matizacaoImg,
    features: [],
    isPopular: false
  },
  {
    id: 'corte-hidratacao',
    name: 'Corte/Hidratação',
    category: 'combo',
    price: 60,
    duration: '50 min',
    description: 'Corte Premium + Hidratação.',
    image: hidrataMatizaImg,
    features: [],
    isPopular: true
  },
  {
    id: 'limpeza-de-pele',
    name: 'Limpeza de Pele',
    category: 'tratamento',
    price: 30,
    duration: '25 min',
    description: 'Limpeza de pele utilizando produtos e vaporizador de ozônio.',
    image: toalhaQuenteImg,
    features: [],
    isPopular: false
  },
  {
    id: 'corte-luzes',
    name: 'Corte/Luzes',
    category: 'luzes',
    price: 130,
    duration: '1h 40min',
    description: 'Corte Premium + Luzes + Hidratação + Matização.',
    image: luzesImg,
    features: [],
    isPopular: false
  },
  {
    id: 'corte-platinado',
    name: 'Corte/Platinado',
    category: 'luzes',
    price: 160,
    duration: '2h',
    description: 'Corte Premium + Descoloração Global + Hidratação + Matização.',
    image: nevouImg,
    features: [],
    isPopular: true
  },
  {
    id: 'combo-do-rei',
    name: 'Combo do Rei',
    category: 'combo',
    price: 100,
    duration: '1h 30min',
    description: 'Corte Premium + Barba do Rei + Sobrancelhas + Hidratação + Limpeza de Pele.',
    image: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=800&q=80',
    features: [],
    isPopular: true
  }
];

export const COMFORT_FEATURES: ComfortFeature[] = [
  {
    id: 'toalha-quente-lavagem',
    title: 'Toalha Aquecida & Lavagem',
    description: 'Ritual clássico que abre os poros e amacia os pelos da barba para um corte sem irritações, com lavagem capilar refrescante pós-corte para você sair pronto.',
    highlight: 'Toalha Aquecida & Lavagem',
    image: toalhaQuenteImg
  },
  {
    id: 'preco-justo',
    title: 'Preço Acessível e Atendimento Individual',
    description: 'Valores acessíveis e atendimento individualizado para você manter o visual sempre alinhado no seu dia a dia, sem surpresas.',
    highlight: 'Preço Acessível',
    image: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'ambiente-novo',
    title: 'Espaço Novo, Limpo & Climatizado',
    description: 'Barbearia nova no Centro de Cascavel. Ambiente climatizado, higienizado e organizado para atender você com conforto.',
    highlight: 'Ambiente Limpo',
    image: salaoNavalhaImg
  },
  {
    id: 'corte-regua',
    title: 'Corte na Régua & Máquinas Profissionais',
    description: 'Degradê bem disfarçado, corte social alinhado e navalhas 100% descartáveis trocadas a cada cliente. Atendimento por agendamento ou ordem de chegada.',
    highlight: 'Corte na Régua',
    image: luzesImg
  }
];

export const BARBER_TIPS = [
  {
    step: '01',
    title: 'Higiene & Lavagem',
    desc: 'A lavagem correta com água e produtos adequados remove oleosidade, poeira e resíduos de fios cortados sem ressecar o couro cabeludo.',
  },
  {
    step: '02',
    title: 'Toalha Aquecida no Barbear',
    desc: 'O vapor da toalha aquecida abre os poros e amacia a haste do pelo, prevenindo foliculite e proporcionando um barbear suave na navalha.',
  },
  {
    step: '03',
    title: 'Apare Regularmente',
    desc: 'Manter a linha da navalha a cada 10 a 15 dias garante que o desenho permaneça nítido e que o fade não perca a transição suave.',
  },
  {
    step: '04',
    title: 'Penteie Corretamente',
    desc: 'Utilize pentes de madeira anti-estática para alinhar os fios na direção natural do crescimento sem quebrar a fibra capilar.',
  },
  {
    step: '05',
    title: 'Alimentação & Água',
    desc: 'Beba no mínimo 2 litros de água por dia. Fios fortes dependem de boa circulação sanguínea e nutrição de dentro para fora.',
  },
  {
    step: '06',
    title: 'Deixe Crescer com Desenho',
    desc: 'Mesmo deixando a barba crescer, nunca deixe a linha do pescoço e bochechas sem acabamento na navalha.',
  }
];

export const GALLERY_ITEMS: GalleryImage[] = [
  {
    id: '1',
    title: 'Fade Cirúrgico & Linhas Definidas',
    category: 'cortes',
    image: 'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=800&q=80',
    tag: 'Degradê Navalhado'
  },
  {
    id: '2',
    title: 'Bigode & Barba na Linha da Navalha',
    category: 'barba',
    image: bigodeImg,
    tag: 'Barba & Bigode'
  },
  {
    id: '3',
    title: 'Luzes Alinhadas com Degradê',
    category: 'pigmentacao',
    image: luzesImg,
    tag: 'Luzes & Reflexo'
  },
  {
    id: '4',
    title: 'Platinado Global Nevou',
    category: 'cortes',
    image: nevouImg,
    tag: 'Nevou'
  },
  {
    id: '5',
    title: 'Aço Esterilizado & Navalhete',
    category: 'detalhes',
    image: 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=800&q=80',
    tag: 'Esterilização & Lâmina'
  },
  {
    id: '6',
    title: 'Ambiente Climatizado & Organizado',
    category: 'ambiente',
    image: salaoNavalhaImg,
    tag: 'Cascavel - CE'
  }
];

export const TIME_SLOTS = [
  '08:00',
  '08:30',
  '09:00',
  '09:30',
  '10:00',
  '10:30',
  '11:00',
  '11:30',
  '12:00',
  '12:30',
  '13:00',
  '13:30',
  '14:00',
  '14:30',
  '15:00',
  '15:30',
  '16:00',
  '16:30',
  '17:00',
  '17:30',
  '18:00',
  '18:30',
  '19:00'
];
