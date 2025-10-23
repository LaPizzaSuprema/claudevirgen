import type { Product, Testimonial } from '../types';

export const products: Product[] = [
  {
    id: '1',
    name: 'Venus Atrapamoscas',
    scientificName: 'Dionaea muscipula',
    price: 450,
    images: [
      '/fotos/dionaea.jpg',
      '/fotos/Dionaea-muscipula-3-1024x768.jpg',
      '/fotos/Dionaea-red-dragon.jpg'
    ],
    description: 'La planta carnívora más icónica. Sus hojas en forma de trampa se cierran rápidamente cuando detectan un insecto. Perfecta para principiantes que buscan una experiencia fascinante con plantas carnívoras.',
    difficulty: 'Principiante',
    category: 'Dionaea',
    stock: 15,
    featured: true,
    new: false,
    onSale: true,
    salePrice: 380,
    care: {
      light: 'Sol directo 6-8 horas',
      water: 'Agua destilada o de lluvia',
      humidity: '50-70%',
      temperature: '20-30°C'
    },
    size: '10-15 cm',
    rating: 4.8,
    reviews: 127
  },
  {
    id: '2',
    name: 'Drosera Capensis',
    scientificName: 'Drosera capensis',
    price: 350,
    images: [
      '/fotos/capensis-drosera-capensis-indoor-house-plants1-add844bb57dace8fcf16059885418785-1024-1024.jpg',
      '/fotos/aliciae.jpg',
      '/fotos/drosera-aliciae-pot-is-overflowing-v0-d3k0yn7yts2d1.jpg'
    ],
    description: 'También conocida como rocío del sol del Cabo. Sus hojas están cubiertas de tentáculos pegajosos que brillan al sol. Muy resistente y perfecta para iniciarse en el mundo de las carnívoras.',
    difficulty: 'Principiante',
    category: 'Drosera',
    stock: 20,
    featured: true,
    new: true,
    onSale: false,
    care: {
      light: 'Sol directo o indirecto brillante',
      water: 'Mantener sustrato húmedo',
      humidity: '40-80%',
      temperature: '15-35°C'
    },
    size: '15-20 cm',
    rating: 4.9,
    reviews: 89
  },
  {
    id: '3',
    name: 'Nepenthes Ventrata',
    scientificName: 'Nepenthes ventrata',
    price: 850,
    images: [
      '/fotos/Pitcher_Plant_(Nepenthes_×_ventrata).jpg',
      '/fotos/Nepenthes-alata.jpg',
      '/fotos/2-Nepenthes-alata-©-Giuseppe-Mazza.jpg'
    ],
    description: 'Planta tropical con impresionantes jarras colgantes que atraen y digieren insectos. Un híbrido resistente ideal para cultivadores intermedios que buscan algo espectacular.',
    difficulty: 'Intermedio',
    category: 'Nepenthes',
    stock: 8,
    featured: true,
    new: false,
    onSale: false,
    care: {
      light: 'Luz brillante indirecta',
      water: 'Riego regular, sustrato húmedo',
      humidity: '60-80%',
      temperature: '18-28°C'
    },
    size: '30-50 cm (trepadora)',
    rating: 4.7,
    reviews: 56
  },
  {
    id: '4',
    name: 'Sarracenia Purpurea',
    scientificName: 'Sarracenia purpurea',
    price: 550,
    images: [
      '/fotos/sarraceniapurpurea.jpg',
      '/fotos/sarracena.jpg',
      '/fotos/leucoopen.jpg'
    ],
    description: 'La planta de jarra del norte. Sus hojas modificadas forman tubos que atrapan insectos. Resistente al frío y perfecta para exteriores en CDMX.',
    difficulty: 'Intermedio',
    category: 'Sarracenia',
    stock: 12,
    featured: false,
    new: false,
    onSale: true,
    salePrice: 480,
    care: {
      light: 'Sol directo 6+ horas',
      water: 'Mantener 2-5cm de agua',
      humidity: '50-70%',
      temperature: '10-30°C'
    },
    size: '20-30 cm',
    rating: 4.6,
    reviews: 43
  },
  {
    id: '5',
    name: 'Cephalotus Follicularis',
    scientificName: 'Cephalotus follicularis',
    price: 1200,
    images: [
      '/fotos/cephalotus_follicularis_german_giant_x_czech_giant_82383ef7-fcba-4dc0-9cda-4203a3337147.jpg'
    ],
    description: 'La jarra enana de Albany. Una de las carnívoras más codiciadas por coleccionistas. Sus pequeñas jarras son una obra maestra de la naturaleza. Requiere cuidados específicos.',
    difficulty: 'Avanzado',
    category: 'Cephalotus',
    stock: 3,
    featured: false,
    new: true,
    onSale: false,
    care: {
      light: 'Luz brillante indirecta',
      water: 'Sustrato húmedo, no encharcado',
      humidity: '50-80%',
      temperature: '15-25°C'
    },
    size: '8-12 cm',
    rating: 4.9,
    reviews: 28
  },
  {
    id: '6',
    name: 'Pinguicula Moranensis',
    scientificName: 'Pinguicula moranensis',
    price: 300,
    images: [
      '/fotos/1200px-Pinguicula_moranensis.jpg'
    ],
    description: 'Especie mexicana de hojas grasosas y flores espectaculares. Perfecta para principiantes y nativa de zonas cercanas a CDMX. Muy fácil de cuidar.',
    difficulty: 'Principiante',
    category: 'Pinguicula',
    stock: 25,
    featured: true,
    new: false,
    onSale: false,
    care: {
      light: 'Luz brillante indirecta',
      water: 'Riego moderado',
      humidity: '40-60%',
      temperature: '15-30°C'
    },
    size: '10-15 cm',
    rating: 4.8,
    reviews: 94
  },
  {
    id: '7',
    name: 'Utricularia Graminifolia',
    scientificName: 'Utricularia graminifolia',
    price: 400,
    images: [
      '/fotos/bladderworts_utricularia_graminifolia__1_bdfcad3f-9135-4d2c-bcf5-56833957fb89.jpg',
      '/fotos/utricularia.jpg'
    ],
    description: 'Planta carnívora acuática con pequeñas flores violetas. Atrapa microorganismos con vejigas de succión microscópicas. Ideal para terrarios húmedos.',
    difficulty: 'Intermedio',
    category: 'Utricularia',
    stock: 10,
    featured: false,
    new: true,
    onSale: false,
    care: {
      light: 'Luz media-alta',
      water: 'Sustrato muy húmedo o acuático',
      humidity: '70-90%',
      temperature: '18-28°C'
    },
    size: '5-10 cm',
    rating: 4.5,
    reviews: 31
  },
  {
    id: '8',
    name: 'Heliamphora Nutans',
    scientificName: 'Heliamphora nutans',
    price: 950,
    images: [
      '/fotos/heliamphora.jpg',
      '/fotos/heliamphoras.jpg'
    ],
    description: 'La jarra del sol de los tepuyes venezolanos. Una de las carnívoras más primitivas y hermosas. Sus jarras no tienen tapa. Para cultivadores experimentados.',
    difficulty: 'Avanzado',
    category: 'Heliamphora',
    stock: 4,
    featured: false,
    new: false,
    onSale: false,
    care: {
      light: 'Luz brillante sin sol directo',
      water: 'Agua destilada, sustrato húmedo',
      humidity: '70-90%',
      temperature: '15-25°C'
    },
    size: '15-25 cm',
    rating: 4.7,
    reviews: 19
  }
];

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'María González',
    avatar: 'https://i.pravatar.cc/150?img=1',
    rating: 5,
    text: '¡Increíble! Mi Venus Atrapamoscas llegó en perfecto estado. El empaque era excelente y las instrucciones de cuidado muy claras. Ya está cazando moscas en mi jardín.',
    date: '2024-09-15'
  },
  {
    id: '2',
    name: 'Carlos Ramírez',
    avatar: 'https://i.pravatar.cc/150?img=12',
    rating: 5,
    text: 'Compré una Nepenthes Ventrata y superó mis expectativas. El servicio al cliente es excepcional y me ayudaron a configurar todo correctamente. ¡Totalmente recomendado!',
    date: '2024-09-20'
  },
  {
    id: '3',
    name: 'Ana Martínez',
    avatar: 'https://i.pravatar.cc/150?img=5',
    rating: 5,
    text: 'La Pinguicula Moranensis que pedí es hermosa y muy saludable. Me encanta que sea una especie mexicana. La entrega en CDMX fue rápida y segura.',
    date: '2024-09-25'
  },
  {
    id: '4',
    name: 'Roberto Silva',
    avatar: 'https://i.pravatar.cc/150?img=8',
    rating: 4,
    text: 'Excelente variedad de plantas carnívoras. Compré varias para mi colección y todas llegaron perfectas. Solo sugeriría más stock de las especies raras.',
    date: '2024-10-01'
  },
  {
    id: '5',
    name: 'Lupita Hernández',
    avatar: 'https://i.pravatar.cc/150?img=9',
    rating: 5,
    text: 'Mi primera planta carnívora y no pudo ser mejor experiencia. La Drosera Capensis es preciosa y muy fácil de cuidar. Gracias por el soporte post-venta.',
    date: '2024-10-05'
  }
];
