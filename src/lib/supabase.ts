import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || ''
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || ''

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Database Types
export interface DbProduct {
  id: string
  name: string
  name_ht: string
  description: string
  description_ht: string
  price: number
  original_price: number | null
  image: string
  images: string[]
  category_id: string
  rating: number
  reviews_count: number
  in_stock: boolean
  ingredients: string[]
  benefits: string[]
  benefits_ht: string[]
  how_to_use: string
  how_to_use_ht: string
  size: string
  created_at: string
}

export interface DbCategory {
  id: string
  name: string
  name_ht: string
  description: string
  description_ht: string
  image: string
}

export interface DbOrder {
  id: string
  user_id: string | null
  customer_email: string
  customer_phone: string
  customer_name: string
  shipping_address: string
  shipping_city: string
  shipping_country: string
  notes: string | null
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled'
  total_amount: number
  shipping_cost: number
  created_at: string
}

export interface DbOrderItem {
  id: string
  order_id: string
  product_id: string
  quantity: number
  unit_price: number
}

export interface DbTestimonial {
  id: string
  name: string
  location: string
  text: string
  text_ht: string
  rating: number
  image: string
  approved: boolean
  created_at: string
}

// API Functions
export async function getProducts() {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) throw error
  return data as DbProduct[]
}

export async function getProductById(id: string) {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('id', id)
    .single()

  if (error) throw error
  return data as DbProduct
}

export async function getCategories() {
  const { data, error } = await supabase
    .from('categories')
    .select('*')
    .order('name')

  if (error) throw error
  return data as DbCategory[]
}

export async function getProductsByCategory(categoryId: string) {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('category_id', categoryId)
    .order('created_at', { ascending: false })

  if (error) throw error
  return data as DbProduct[]
}

export async function createOrder(orderData: Omit<DbOrder, 'id' | 'created_at' | 'status'>, items: { product_id: string; quantity: number; unit_price: number }[]) {
  // Create order
  const { data: order, error: orderError } = await supabase
    .from('orders')
    .insert({
      ...orderData,
      status: 'pending'
    })
    .select()
    .single()

  if (orderError) throw orderError

  // Create order items
  const orderItems = items.map(item => ({
    order_id: order.id,
    ...item
  }))

  const { error: itemsError } = await supabase
    .from('order_items')
    .insert(orderItems)

  if (itemsError) throw itemsError

  return order as DbOrder
}

export async function getTestimonials() {
  const { data, error } = await supabase
    .from('testimonials')
    .select('*')
    .eq('approved', true)
    .order('created_at', { ascending: false })
    .limit(6)

  if (error) throw error
  return data as DbTestimonial[]
}

export async function submitContactForm(data: {
  name: string
  email: string
  subject: string
  message: string
}) {
  const { error } = await supabase
    .from('contact_messages')
    .insert(data)

  if (error) throw error
}

export async function subscribeNewsletter(email: string) {
  const { error } = await supabase
    .from('newsletter_subscribers')
    .insert({ email })

  if (error) throw error
}
