import { Product, Category, Testimonial } from '../types'

export const categories: Category[] = [
  {
    id: 'lwil-natirèl',
    name: 'Natural Oils',
    nameHt: 'Lwil Natirèl',
    description: 'Pure natural oils for hair growth and moisture',
    descriptionHt: 'Lwil natirèl pou fè cheve grandi ak idrate',
    image: 'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=400'
  },
  {
    id: 'chanpou',
    name: 'Shampoos',
    nameHt: 'Chanpou',
    description: 'Gentle cleansing shampoos for all hair types',
    descriptionHt: 'Chanpou dous pou tout kalite cheve',
    image: 'https://images.unsplash.com/photo-1556227703-e9bf09779b7c?w=400'
  },
  {
    id: 'kondisyonè',
    name: 'Conditioners',
    nameHt: 'Kondisyonè',
    description: 'Deep conditioning treatments for soft hair',
    descriptionHt: 'Tretman kondisyonman pwofon pou cheve dous',
    image: 'https://images.unsplash.com/photo-1526947425960-945c6e72858f?w=400'
  },
  {
    id: 'mask-cheve',
    name: 'Hair Masks',
    nameHt: 'Mask Cheve',
    description: 'Intensive repair masks for damaged hair',
    descriptionHt: 'Mask reparasyon entansif pou cheve domaje',
    image: 'https://images.unsplash.com/photo-1599305090598-fe179d501227?w=400'
  },
  {
    id: 'pwodui-styling',
    name: 'Styling Products',
    nameHt: 'Pwodui pou Style',
    description: 'Define and style your natural curls',
    descriptionHt: 'Defini epi style boukle natirèl ou',
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400'
  }
]

export const products: Product[] = [
  {
    id: '1',
    name: 'Haitian Black Castor Oil',
    nameHt: 'Lwil Maskreti Nwa Ayisyen',
    description: 'Pure Haitian black castor oil for hair growth and thickness',
    descriptionHt: 'Lwil maskreti nwa Ayisyen ki bon pou fè cheve grandi ak vin pi epè',
    price: 24.99,
    originalPrice: 29.99,
    image: 'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=600',
    images: [
      'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=600',
      'https://images.unsplash.com/photo-1556227703-e9bf09779b7c?w=600'
    ],
    category: 'lwil-natirèl',
    categoryHt: 'Lwil Natirèl',
    rating: 4.9,
    reviews: 234,
    inStock: true,
    ingredients: ['100% Pure Ricinus Communis (Castor) Seed Oil'],
    benefits: [
      'Promotes hair growth',
      'Strengthens hair follicles',
      'Adds shine and moisture',
      'Reduces breakage'
    ],
    benefitsHt: [
      'Fè cheve grandi pi vit',
      'Ranfòse rasin cheve',
      'Ajoute briyan ak idratasyon',
      'Diminye kase'
    ],
    howToUse: 'Apply to scalp and massage gently. Leave overnight or for 2-4 hours. Wash with shampoo.',
    howToUseHt: 'Aplike sou po tèt epi mase dousman. Kite pandan tout nwit la oswa 2-4 èdtan. Lave ak chanpou.',
    size: '4 oz / 118ml'
  },
  {
    id: '2',
    name: 'Coconut & Hibiscus Shampoo',
    nameHt: 'Chanpou Kokoye ak Choublak',
    description: 'Gentle cleansing shampoo with coconut and hibiscus for soft, manageable hair',
    descriptionHt: 'Chanpou dous ak kokoye epi choublak pou cheve mou ki fasil pou jere',
    price: 18.99,
    image: 'https://images.unsplash.com/photo-1556227703-e9bf09779b7c?w=600',
    images: [
      'https://images.unsplash.com/photo-1556227703-e9bf09779b7c?w=600',
      'https://images.unsplash.com/photo-1526947425960-945c6e72858f?w=600'
    ],
    category: 'chanpou',
    categoryHt: 'Chanpou',
    rating: 4.7,
    reviews: 189,
    inStock: true,
    ingredients: ['Coconut Oil', 'Hibiscus Extract', 'Aloe Vera', 'Shea Butter'],
    benefits: [
      'Gently cleanses without stripping',
      'Adds moisture and shine',
      'Reduces frizz',
      'Safe for color-treated hair'
    ],
    benefitsHt: [
      'Netwaye dousman san retire lwil natirèl',
      'Ajoute idratasyon ak briyan',
      'Diminye cheve frize',
      'San danje pou cheve ki gen koulè'
    ],
    howToUse: 'Wet hair, apply shampoo, massage into scalp, rinse thoroughly. Repeat if needed.',
    howToUseHt: 'Mouye cheve, aplike chanpou, mase nan po tèt, rense byen. Repete si nesesè.',
    size: '12 oz / 355ml'
  },
  {
    id: '3',
    name: 'Deep Moisture Conditioner',
    nameHt: 'Kondisyonè Idratasyon Pwofon',
    description: 'Intensive hydrating conditioner for dry and damaged hair',
    descriptionHt: 'Kondisyonè idratant entansif pou cheve sèk ak domaje',
    price: 21.99,
    image: 'https://images.unsplash.com/photo-1526947425960-945c6e72858f?w=600',
    images: [
      'https://images.unsplash.com/photo-1526947425960-945c6e72858f?w=600',
      'https://images.unsplash.com/photo-1599305090598-fe179d501227?w=600'
    ],
    category: 'kondisyonè',
    categoryHt: 'Kondisyonè',
    rating: 4.8,
    reviews: 156,
    inStock: true,
    ingredients: ['Shea Butter', 'Avocado Oil', 'Honey', 'Keratin'],
    benefits: [
      'Deeply hydrates dry hair',
      'Repairs damage',
      'Improves elasticity',
      'Detangles easily'
    ],
    benefitsHt: [
      'Idrate cheve sèk anpil',
      'Repare domaj',
      'Amelyore elastisite',
      'Demele fasil'
    ],
    howToUse: 'After shampooing, apply to hair from mid-length to ends. Leave for 3-5 minutes, then rinse.',
    howToUseHt: 'Aprè chanpou, aplike sou cheve depi nan mitan rive nan pwent. Kite 3-5 minit, epi rense.',
    size: '12 oz / 355ml'
  },
  {
    id: '4',
    name: 'Protein Repair Hair Mask',
    nameHt: 'Mask Reparasyon Pwoteyin',
    description: 'Intensive protein treatment to strengthen and repair damaged hair',
    descriptionHt: 'Tretman pwoteyin entansif pou ranfòse ak repare cheve domaje',
    price: 28.99,
    originalPrice: 34.99,
    image: 'https://images.unsplash.com/photo-1599305090598-fe179d501227?w=600',
    images: [
      'https://images.unsplash.com/photo-1599305090598-fe179d501227?w=600',
      'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=600'
    ],
    category: 'mask-cheve',
    categoryHt: 'Mask Cheve',
    rating: 4.9,
    reviews: 98,
    inStock: true,
    ingredients: ['Hydrolyzed Keratin', 'Egg Protein', 'Biotin', 'Argan Oil'],
    benefits: [
      'Strengthens weak hair',
      'Reduces breakage by 90%',
      'Restores elasticity',
      'Adds body and volume'
    ],
    benefitsHt: [
      'Ranfòse cheve fèb',
      'Diminye kase pa 90%',
      'Restore elastisite',
      'Ajoute kò ak volim'
    ],
    howToUse: 'Apply to clean, damp hair. Leave for 15-20 minutes. Rinse with cool water.',
    howToUseHt: 'Aplike sou cheve pwòp ak mouye. Kite 15-20 minit. Rense ak dlo fret.',
    size: '8 oz / 237ml'
  },
  {
    id: '5',
    name: 'Curl Defining Cream',
    nameHt: 'Krèm pou Defini Boukle',
    description: 'Define and enhance your natural curls without crunch',
    descriptionHt: 'Defini ak amelyore boukle natirèl ou san rann li di',
    price: 19.99,
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600',
    images: [
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600',
      'https://images.unsplash.com/photo-1556227703-e9bf09779b7c?w=600'
    ],
    category: 'pwodui-styling',
    categoryHt: 'Pwodui pou Style',
    rating: 4.6,
    reviews: 212,
    inStock: true,
    ingredients: ['Flaxseed Gel', 'Coconut Milk', 'Aloe Vera', 'Vitamin E'],
    benefits: [
      'Defines curls beautifully',
      'No crunch or stiffness',
      'Controls frizz all day',
      'Lightweight formula'
    ],
    benefitsHt: [
      'Defini boukle bèlman',
      'Pa gen diris oswa rèd',
      'Kontwole frizz tout jounen',
      'Fòmil lejè'
    ],
    howToUse: 'Apply to damp hair, scrunch and air dry or diffuse.',
    howToUseHt: 'Aplike sou cheve mouye, prese ak sèch nan lè oswa ak difizè.',
    size: '10 oz / 296ml'
  },
  {
    id: '6',
    name: 'Moringa & Vetiver Hair Oil',
    nameHt: 'Lwil Cheve Moringa ak Vetivè',
    description: 'Luxurious blend of moringa and vetiver for scalp health',
    descriptionHt: 'Melanj lik moringa ak vetivè pou sante po tèt',
    price: 32.99,
    image: 'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=600',
    images: [
      'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=600',
      'https://images.unsplash.com/photo-1556227703-e9bf09779b7c?w=600'
    ],
    category: 'lwil-natirèl',
    categoryHt: 'Lwil Natirèl',
    rating: 4.8,
    reviews: 87,
    inStock: true,
    ingredients: ['Moringa Oil', 'Vetiver Essential Oil', 'Vitamin E', 'Jojoba Oil'],
    benefits: [
      'Promotes healthy scalp',
      'Stimulates hair growth',
      'Anti-inflammatory',
      'Aromatherapy benefits'
    ],
    benefitsHt: [
      'Ankouraje po tèt an sante',
      'Estimile kwasans cheve',
      'Anti-enflamatwa',
      'Benefis awomatewapi'
    ],
    howToUse: 'Massage into scalp 2-3 times per week. Can be used as a hot oil treatment.',
    howToUseHt: 'Mase nan po tèt 2-3 fwa pa semèn. Ka itilize kòm tretman lwil cho.',
    size: '4 oz / 118ml'
  },
  {
    id: '7',
    name: 'Leave-In Detangler Spray',
    nameHt: 'Espre Demèlan San Rense',
    description: 'Instant detangling spray for knot-free, manageable hair',
    descriptionHt: 'Espre demèlan enstantan pou cheve san ne ki fasil pou jere',
    price: 15.99,
    image: 'https://images.unsplash.com/photo-1526947425960-945c6e72858f?w=600',
    images: [
      'https://images.unsplash.com/photo-1526947425960-945c6e72858f?w=600',
      'https://images.unsplash.com/photo-1556227703-e9bf09779b7c?w=600'
    ],
    category: 'kondisyonè',
    categoryHt: 'Kondisyonè',
    rating: 4.7,
    reviews: 145,
    inStock: true,
    ingredients: ['Marshmallow Root', 'Slippery Elm', 'Coconut Water', 'Silk Proteins'],
    benefits: [
      'Instant detangling',
      'Reduces breakage during combing',
      'Adds slip and moisture',
      'Heat protection'
    ],
    benefitsHt: [
      'Demèlan enstantan',
      'Diminye kase pandan peny',
      'Ajoute glise ak idratasyon',
      'Pwoteksyon kont chalè'
    ],
    howToUse: 'Spray on damp or dry hair before combing. Focus on ends and tangled areas.',
    howToUseHt: 'Vaporize sou cheve mouye oswa sèk anvan peny. Konsantre sou pwent ak zòn ki mare.',
    size: '8 oz / 237ml'
  },
  {
    id: '8',
    name: 'Edge Control Gel',
    nameHt: 'Jèl pou Kontwole Bòdi',
    description: 'Strong hold edge control without flaking',
    descriptionHt: 'Kontwòl bòdi ak kenbe fò san tonbe an moso',
    price: 12.99,
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600',
    images: [
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600',
      'https://images.unsplash.com/photo-1599305090598-fe179d501227?w=600'
    ],
    category: 'pwodui-styling',
    categoryHt: 'Pwodui pou Style',
    rating: 4.5,
    reviews: 178,
    inStock: true,
    ingredients: ['Flaxseed', 'Aloe Vera', 'Castor Oil', 'Biotin'],
    benefits: [
      'Strong hold all day',
      'No flaking or residue',
      'Nourishes edges',
      'Promotes edge growth'
    ],
    benefitsHt: [
      'Kenbe fò tout jounen',
      'Pa gen tonbe oswa rès',
      'Nouri bòdi',
      'Ankouraje kwasans bòdi'
    ],
    howToUse: 'Apply small amount to edges and smooth with brush or fingers.',
    howToUseHt: 'Aplike ti kantite sou bòdi epi lise ak bwòs oswa dwèt.',
    size: '4 oz / 118ml'
  }
]

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Marie-Claire Joseph',
    location: 'Pòtoprens, Ayiti',
    text: 'These products transformed my hair! After years of damage, my curls are finally healthy and defined.',
    textHt: 'Pwodui sa yo transfòme cheve m! Aprè plizyè ane domaj, boukle m yo finalman an sante epi byen defini.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=150'
  },
  {
    id: '2',
    name: 'Fabiola Pierre',
    location: 'Miyami, Florid',
    text: 'The castor oil is incredible. My edges have grown back completely in just 3 months!',
    textHt: 'Lwil maskreti a encrwayab. Bòdi m yo grandi tounen nèt nan sèlman 3 mwa!',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150'
  },
  {
    id: '3',
    name: 'Stephanie Jean-Baptiste',
    location: 'Nouyòk, USA',
    text: 'Finally, products made for our hair type! The moisture levels are unmatched.',
    textHt: 'Finalman, pwodui ki fèt pou tip cheve nou! Nivo idratasyon an pa gen parèy.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150'
  }
]
