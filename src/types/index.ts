export interface Product {
  id: string
  name: string
  nameHt: string
  description: string
  descriptionHt: string
  price: number
  originalPrice?: number
  image: string
  images: string[]
  category: string
  categoryHt: string
  rating: number
  reviews: number
  inStock: boolean
  ingredients: string[]
  benefits: string[]
  benefitsHt: string[]
  howToUse: string
  howToUseHt: string
  size: string
}

export interface CartItem {
  product: Product
  quantity: number
}

export interface Category {
  id: string
  name: string
  nameHt: string
  description: string
  descriptionHt: string
  image: string
}

export interface Testimonial {
  id: string
  name: string
  location: string
  text: string
  textHt: string
  rating: number
  image: string
}

export interface OrderDetails {
  firstName: string
  lastName: string
  email: string
  phone: string
  address: string
  city: string
  country: string
  notes: string
}
