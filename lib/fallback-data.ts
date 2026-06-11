import type { Gallery, SiteSettings, Video, WeddingPlan } from './types'

export const fallbackSettings: SiteSettings = {
  title: 'F2 Fotografía',
  heroPhrase: 'Historias reales contadas con luz, emoción y detalle.',
  welcomeText:
    'En F2 Fotografía contamos historias de amor a través de imágenes cuidadas, emotivas y atemporales. Nos enfocamos en capturar lo que realmente se vive: las miradas, los abrazos, los detalles y cada instante que hace única una boda.',
  whatsapp: '6442484484',
  instagram: 'fotografia_f2',
  cities: ['Hermosillo', 'Nogales', 'Obregón', 'Navojoa', 'Los Mochis'],
  aboutTitle: 'Sobre F2 Fotografía',
  aboutText:
    'Somos F2 Fotografía, un equipo de 6 personas con 14 años de experiencia documentando bodas. Nuestro estilo combina elegancia, naturalidad y emoción. Nos enfocamos en capturar momentos reales, cuidando la luz, la composición y los detalles que hacen que cada historia sea única. Trabajamos bodas en Hermosillo, Nogales, Obregón, Navojoa y Los Mochis.',
  heroImage: '/images/hero.jpg',
  aboutImage: '/images/detail-01.jpg',
  logo: '/images/logo-f2.png'
}

export const fallbackGalleries: Gallery[] = [
  {
    _id: 'ana-jose',
    title: 'Ana y Jose',
    slug: 'ana-y-jose',
    city: 'Álamos, Sonora',
    place: 'Álamos, Sonora',
    coverImage: '/images/ana-jose-cover.jpg',
    images: [
      '/images/ana-jose-cover.jpg',
      '/images/ana-jose-01.jpg',
      '/images/ana-jose-02.jpg',
      '/images/ana-jose-03.jpg',
      '/images/detail-01.jpg'
    ],
    featured: true,
    order: 1
  },
  {
    _id: 'marisol-roberto',
    title: 'Marisol y Roberto',
    slug: 'marisol-y-roberto',
    city: 'Hermosillo, Sonora',
    place: 'Hermosillo, Sonora',
    coverImage: '/images/marisol-roberto-cover.jpg',
    images: [
      '/images/marisol-roberto-cover.jpg',
      '/images/marisol-roberto-01.jpg',
      '/images/marisol-roberto-02.jpg',
      '/images/detail-02.jpg'
    ],
    featured: true,
    order: 2
  }
]

export const fallbackPlans: WeddingPlan[] = [
  {
    _id: 'bronze',
    name: 'Bronze Wedding',
    slug: 'bronze-wedding',
    description: 'Una cobertura esencial para bodas íntimas o eventos que buscan conservar los momentos más importantes del día.',
    includes: [
      'Sesión principal',
      'Locaciones: jardín, ceremonia y recepción',
      'Impresiones y ampliaciones',
      'Memoria USB',
      'Imágenes en digital'
    ],
    order: 1,
    active: true
  },
  {
    _id: 'gold',
    name: 'Gold Wedding',
    slug: 'gold-wedding',
    description: 'Una cobertura más completa para parejas que desean documentar su boda con mayor detalle.',
    includes: [
      'Sesión Save the Date',
      'Sesión principal',
      'Locaciones: jardín, ceremonia y recepción',
      'Impresiones y ampliaciones',
      'Memoria USB personalizada',
      'Fotografías impresas'
    ],
    order: 2,
    active: true
  },
  {
    _id: 'platino',
    name: 'Platino Wedding',
    slug: 'platino-wedding',
    description: 'La cobertura más completa para contar la historia de tu boda con fotografía, detalles impresos y contenido audiovisual.',
    includes: [
      'Sesión Save the Date',
      'Sesión principal',
      'Sesión familiar',
      'Locaciones: jardín, ceremonia y recepción',
      'Impresiones y ampliaciones',
      'Photobook',
      'Memoria USB personalizada',
      'Todas las imágenes en digital',
      'Cortometraje'
    ],
    order: 3,
    active: true
  }
]


export const fallbackVideos: Video[] = []
