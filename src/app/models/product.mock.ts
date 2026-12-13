
import { Product } from './product';

export const MOCK_PRODUCTS: Product[] = [
  {
    id: '00000000-0000-4000-8000-000000000001',
    name: 'Café Orgánico',
    category: 'Bebidas',
    price: 25,
    cantidad: 1,
    unit: 'kg',
    location: 'Bogotá',
    producer: 'Finca El Paraíso',
    image: 'assets/images/cafe.jpg',
    description: 'Café orgánico cultivado en las montañas de Colombia, con aroma intenso y sabor excepcional.',
    available: true
  },
  {
    id: '00000000-0000-4000-8000-000000000002',
    name: 'Miel Natural',
    category: 'Alimentos',
    price: 18,
    cantidad: 1,
    unit: 'frasco',
    location: 'Medellín',
    producer: 'Apicultores Unidos',
    image: 'assets/images/miel.jpg',
    description: 'Miel 100% natural producida artesanalmente, sin conservantes ni aditivos.',
    available: true
  },
  {
    id: '00000000-0000-4000-8000-000000000003',
    name: 'Queso Artesanal',
    category: 'Lácteos',
    price: 12,
    cantidad: 1,
    unit: 'unidad',
    location: 'Boyacá',
    producer: 'Lácteos La Montaña',
    image: 'assets/images/queso.jpg',
    description: 'Queso artesanal elaborado con leche fresca de vacas criadas en pastoreo.',
    available: true
  },
  {
    id: '00000000-0000-4000-8000-000000000004',
    name: 'Aguacate Hass',
    category: 'Frutas',
    price: 8,
    cantidad: 1,
    unit: 'kg',
    location: 'Cali',
    producer: 'Frutales del Valle',
    image: 'assets/images/aguacate.jpg',
    description: 'Aguacates Hass frescos, ideales para ensaladas y preparaciones saludables.',
    available: true
  },
  {
    id: '00000000-0000-4000-8000-000000000005',
    name: 'Chocolate Artesanal',
    category: 'Alimentos',
    price: 35,
    cantidad: 1,
    unit: 'barra',
    location: 'Santander',
    producer: 'Cacao Colombiano',
    image: 'assets/images/chocolate.jpg',
    description: 'Chocolate artesanal elaborado con cacao colombiano de alta calidad.',
    available: true
  },
  {
    id: '00000000-0000-4000-8000-000000000006',
    name: 'Fresas Orgánicas',
    category: 'Frutas',
    price: 15,
    cantidad: 1,
    unit: 'kg',
    location: 'Bogotá',
    producer: 'Cultivos Verdes',
    image: 'assets/images/fresas.jpg',
    description: 'Fresas orgánicas frescas, cultivadas sin pesticidas químicos.',
    available: true
  },
  {
    id: '00000000-0000-4000-8000-000000000007',
    name: 'Leche Entera',
    category: 'Lácteos',
    price: 5,
    cantidad: 1,
    unit: 'litro',
    location: 'Boyacá',
    producer: 'Productos Campesinos',
    image: 'assets/images/leche.jpg',
    description: 'Leche fresca de producción campesina, con excelente calidad.',
    available: false
  },
  {
    id: '00000000-0000-4000-8000-000000000008',
    name: 'Panela Orgánica',
    category: 'Alimentos',
    price: 4,
    cantidad: 1,
    unit: 'unidad',
    location: 'Santander',
    producer: 'Dulce Tradición',
    image: 'https://cdn.elcocinerocasero.com/media/panela-que-es-y-para-que-sirve.jpg',
    description: 'Panela artesanal producida mediante procesos tradicionales.',
    available: true
  }
];
