// Carta completa. Nombres y descripciones: barpapas.es. Precios: carta a domicilio (PDF).
// `precio: null` = producto que aparece en la web pero no en el PDF (se muestra «Consultar»).

export type Item = {
  nombre: string;
  descripcion?: string;
  precio: string | null;
  variantes?: { etiqueta: string; precio: string }[];
};
export type Grupo = { titulo?: string; items: Item[]; nota?: string };
export type Categoria = {
  slug: string;
  nombre: string;
  titulo: string;
  entradilla: string;
  foto: keyof typeof import('./images').files;
  grupos: Grupo[];
};

export const carta: Categoria[] = [
  {
    slug: 'hamburguesas',
    nombre: 'Hamburguesas',
    titulo: 'HAMBURGUESAS',
    entradilla: 'Las de toda la vida y las gourmet: Wagyū, buey con foie, Angus, crispy chicken y vegana.',
    foto: 'hamburguesas',
    grupos: [
      {
        titulo: 'Hamburguesas gourmet',
        items: [
          { nombre: 'Hamburguesa de Wagyū', descripcion: '170 gr. de ternera de Wagyū, lechuga, tomate, queso Havarti, bacon, huevo, salsa Real Burger.', precio: '12,90 €' },
          { nombre: 'Hamburguesa de Buey', descripcion: '200 gr. de vacuno, cebolla confitada, foie de pato, canónigos, balsámico de frambuesa.', precio: '12,50 €' },
          { nombre: 'Hamburguesa Angus', descripcion: '180 gr. de ternera Angus, ensalada gourmet, bacon, queso Provolone, cebolla crujiente, BBQ sweet whisky.', precio: '12,30 €' },
          { nombre: 'Hamburguesa Crispy Chicken', descripcion: '135 gr. de pechuga de pollo con rebozado especial con copos de maíz y avena con un toque picante, lechuga, tomate, salsa de yogur y bacon.', precio: '8,00 €' },
          { nombre: 'Hamburguesa Vegana', descripcion: '130 gr. de hamburguesa vegana, lechuga, tomate y cebolla frita.', precio: '6,00 €' },
        ],
        nota: 'Doble carne: Crispy 3,00 € · Buey y Angus 4,00 € · Wagyū 5,00 €',
      },
      {
        titulo: 'Hamburguesas',
        items: [
          { nombre: 'Hamburguesa Papas', descripcion: 'Carne, lechuga, tomate, cebolla, queso y tortilla.', precio: '6,50 €' },
          { nombre: 'Hamburguesa Especial', descripcion: 'Carne, lechuga, tomate, cebolla y queso.', precio: '6,20 €' },
          { nombre: 'Hamburguesa Queso', descripcion: 'Carne y queso.', precio: '4,80 €' },
          { nombre: 'Hamburguesa Normal', descripcion: 'Sólo carne.', precio: '4,30 €' },
          { nombre: 'Hamburguesa Súper', descripcion: 'Carne, queso, york, huevo, bacon, lechuga y tomate.', precio: '6,90 €' },
          { nombre: 'Hamburguesa de Pollo', descripcion: '100 gr. de carne de pollo, lechuga, tomate y mahonesa.', precio: '6,10 €' },
        ],
        // La web dice «Pollo 2,20 € / Ternera y Cerdo 2,30 €»; el PDF, más reciente, dice 1,50 €.
        nota: 'Doble de carne: 1,50 €',
      },
    ],
  },
  {
    slug: 'sandwiches',
    nombre: 'Sándwiches',
    titulo: 'SÁNDWICHES',
    entradilla: 'Del mixto de siempre a la torre con huevo frito.',
    foto: 'sandwiches',
    grupos: [
      {
        items: [
          { nombre: 'Sandwich Papas', descripcion: 'Lomo, lechuga, tomate y tortilla.', precio: '6,50 €' },
          { nombre: 'Sandwich Vegetal con huevo', descripcion: 'Lechuga, tomate, espárragos, mahonesa y huevo frito.', precio: '6,00 €' },
          { nombre: 'Sandwich Mixto', descripcion: 'York y queso.', precio: '4,30 €' },
          { nombre: 'Sandwich Mixto con huevo', descripcion: 'York, queso y huevo frito.', precio: '4,80 €' },
          { nombre: 'Sandwich Bacon', descripcion: 'Bacon y queso.', precio: '4,80 €' },
          { nombre: 'Sandwich Mixto Doble', descripcion: 'York y queso.', precio: '5,50 €' },
          { nombre: 'Sandwich Torre con huevo', descripcion: 'Mixto, vegetal y huevo frito.', precio: '6,80 €' },
          { nombre: 'Sandwich Pechugas con lechuga y tomate', precio: '6,50 €' },
          { nombre: 'Sandwich Pechugas con york y queso', precio: '6,50 €' },
          { nombre: 'Sandwich Jamón Asado con lechuga y tomate', precio: '6,50 €' },
          { nombre: 'Sandwich Jamón Asado con york y queso', precio: '6,50 €' },
        ],
      },
    ],
  },
  {
    slug: 'bocadillos',
    nombre: 'Bocadillos',
    titulo: 'BOCADILLOS',
    entradilla: 'Pan crujiente y relleno generoso. Añade los extras que quieras.',
    foto: 'bocadillos',
    grupos: [
      {
        items: [
          { nombre: 'Perrito', precio: '3,50 €' },
          { nombre: 'Bacon', precio: '4,60 €' },
          { nombre: 'Tortilla francesa', precio: '4,50 €' },
          { nombre: 'Panceta', precio: '5,00 €' },
          { nombre: 'Lomo', precio: '5,50 €' },
          { nombre: 'Pechugas', precio: '5,50 €' },
          { nombre: 'Calamares', precio: '5,50 €' },
          { nombre: 'Ternera', precio: '6,00 €' },
          { nombre: 'Jamón Ibérico con tomate', precio: '6,00 €' },
          { nombre: 'Jamón Asado', precio: '5,50 €' },
          { nombre: 'Tortilla de patata', precio: '5,50 €' },
        ],
      },
      {
        titulo: 'Ingredientes extra',
        items: [
          { nombre: 'Lechuga', precio: '0,50 €' },
          { nombre: 'Tomate', precio: '0,50 €' },
          { nombre: 'Queso', precio: '0,50 €' },
          { nombre: 'Cebolla', precio: '0,50 €' },
          { nombre: 'Pimientos', precio: '0,60 €' },
          { nombre: 'Huevo', precio: '0,60 €' },
          { nombre: 'Bacon', precio: '0,60 €' },
        ],
      },
    ],
  },
  {
    slug: 'raciones-y-ensaladas',
    nombre: 'Raciones y ensaladas',
    titulo: 'RACIONES Y ENSALADAS',
    entradilla: 'Para picar y compartir: croquetas, alitas, calamares, plancha y más.',
    foto: 'raciones',
    grupos: [
      {
        titulo: 'Raciones',
        items: [
          { nombre: 'Nuggets', precio: null, variantes: [{ etiqueta: '6 unid.', precio: '4,50 €' }, { etiqueta: '10 unid.', precio: '6,00 €' }] },
          { nombre: 'Croquetas', precio: null, variantes: [{ etiqueta: '6 unid.', precio: '5,50 €' }, { etiqueta: '10 unid.', precio: '8,00 €' }] },
          { nombre: 'Alitas', precio: null, variantes: [{ etiqueta: '6 unid.', precio: '5,50 €' }, { etiqueta: '10 unid.', precio: '8,00 €' }] },
          { nombre: 'Sepia Rebozada', precio: '5,00 €' },
          { nombre: 'Calamares', precio: '9,00 €' },
          { nombre: 'Gambón a la plancha', precio: '12,00 €' },
          { nombre: 'Panceta a la plancha', precio: '8,00 €' },
          { nombre: 'Lomo a la plancha', precio: '8,50 €' },
          { nombre: 'Jamón Asado a la plancha', precio: '8,50 €' },
          { nombre: 'Palomitas de pollo', precio: '5,50 €' },
          { nombre: 'Palitos de mozzarella', descripcion: '8 unid.', precio: '5,80 €' },
          { nombre: 'Fingers de pollo', descripcion: '6 unid.', precio: '7,00 €' },
          { nombre: 'Tequeños con mermelada de mango', precio: '8,30 €' },
        ],
        nota: 'Bollo de pan: 0,80 €',
      },
    ],
  },
  {
    slug: 'papas',
    nombre: 'Papas',
    titulo: 'PAPAS',
    entradilla: 'Nuestra especialidad desde hace más de 25 años. Elige la salsa.',
    foto: 'papas',
    grupos: [
      {
        items: [
          { nombre: 'De la Casa', descripcion: 'La receta secreta.', precio: '2,80 €' },
          { nombre: 'Ali-Oli', precio: '2,80 €' },
          { nombre: 'Brava', precio: '2,80 €' },
          { nombre: 'Mahonesa', precio: '2,80 €' },
          { nombre: 'Ketchup', precio: '2,80 €' },
          { nombre: 'Sin salsa', precio: '2,80 €' },
        ],
        nota: 'Salsa extra: 0,30 €',
      },
    ],
  },
  {
    slug: 'bebidas',
    nombre: 'Bebidas',
    titulo: 'BEBIDAS',
    entradilla: 'Bien frías, para acompañar.',
    foto: 'bebidas',
    grupos: [
      {
        items: [
          { nombre: 'Agua', precio: '1,50 €' },
          { nombre: 'Lata Coca-Cola', precio: '1,90 €' },
          { nombre: 'Lata Fanta de Naranja', precio: '1,90 €' },
          { nombre: 'Lata Fanta de Limón', precio: '1,90 €' },
          { nombre: 'Lata Cerveza', precio: '1,90 €' },
          { nombre: 'Zumo', precio: '2,00 €' },
        ],
      },
    ],
  },
  {
    slug: 'postres',
    nombre: 'Postres',
    titulo: 'POSTRES',
    entradilla: 'Para terminar con algo dulce.',
    foto: 'postres',
    grupos: [
      {
        items: [
          { nombre: 'Tartufo Limoncello', precio: '4,00 €' },
          { nombre: 'Tartufo Coco - Nutella', precio: '4,00 €' },
          // Aparecen en la web pero no en la carta a domicilio: sin precio publicado.
          { nombre: 'Coulant de chocolate', precio: null },
          { nombre: 'Coulant de chocolate blanco', precio: null },
        ],
      },
    ],
  },
];

export const getCategoria = (slug: string) => carta.find((c) => c.slug === slug)!;
