-- BèlChevè Database Schema
-- Haitian Creole Hair Products E-commerce

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Categories table
CREATE TABLE categories (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(100) NOT NULL,
  name_ht VARCHAR(100) NOT NULL,
  description TEXT,
  description_ht TEXT,
  image VARCHAR(500),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Products table
CREATE TABLE products (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(200) NOT NULL,
  name_ht VARCHAR(200) NOT NULL,
  description TEXT,
  description_ht TEXT,
  price DECIMAL(10, 2) NOT NULL,
  original_price DECIMAL(10, 2),
  image VARCHAR(500),
  images TEXT[] DEFAULT '{}',
  category_id UUID REFERENCES categories(id),
  rating DECIMAL(2, 1) DEFAULT 0,
  reviews_count INTEGER DEFAULT 0,
  in_stock BOOLEAN DEFAULT true,
  ingredients TEXT[] DEFAULT '{}',
  benefits TEXT[] DEFAULT '{}',
  benefits_ht TEXT[] DEFAULT '{}',
  how_to_use TEXT,
  how_to_use_ht TEXT,
  size VARCHAR(50),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Orders table
CREATE TABLE orders (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID,
  customer_email VARCHAR(255) NOT NULL,
  customer_phone VARCHAR(50),
  customer_name VARCHAR(200) NOT NULL,
  shipping_address TEXT NOT NULL,
  shipping_city VARCHAR(100) NOT NULL,
  shipping_country VARCHAR(100) DEFAULT 'Ayiti',
  notes TEXT,
  status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'shipped', 'delivered', 'cancelled')),
  total_amount DECIMAL(10, 2) NOT NULL,
  shipping_cost DECIMAL(10, 2) DEFAULT 0,
  payment_method VARCHAR(50),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Order items table
CREATE TABLE order_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
  product_id UUID REFERENCES products(id),
  quantity INTEGER NOT NULL CHECK (quantity > 0),
  unit_price DECIMAL(10, 2) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Testimonials table
CREATE TABLE testimonials (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(100) NOT NULL,
  location VARCHAR(100),
  text TEXT NOT NULL,
  text_ht TEXT NOT NULL,
  rating INTEGER CHECK (rating >= 1 AND rating <= 5),
  image VARCHAR(500),
  approved BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Contact messages table
CREATE TABLE contact_messages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(200) NOT NULL,
  email VARCHAR(255) NOT NULL,
  subject VARCHAR(100),
  message TEXT NOT NULL,
  read BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Newsletter subscribers table
CREATE TABLE newsletter_subscribers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email VARCHAR(255) UNIQUE NOT NULL,
  subscribed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  unsubscribed_at TIMESTAMP WITH TIME ZONE
);

-- Product reviews table
CREATE TABLE product_reviews (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  user_name VARCHAR(100) NOT NULL,
  user_email VARCHAR(255),
  rating INTEGER CHECK (rating >= 1 AND rating <= 5),
  title VARCHAR(200),
  content TEXT,
  approved BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX idx_products_category ON products(category_id);
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_orders_created ON orders(created_at);
CREATE INDEX idx_order_items_order ON order_items(order_id);
CREATE INDEX idx_testimonials_approved ON testimonials(approved);
CREATE INDEX idx_reviews_product ON product_reviews(product_id);

-- Row Level Security (RLS) Policies
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

-- Public read access for products and categories
CREATE POLICY "Products are viewable by everyone" ON products
  FOR SELECT USING (true);

CREATE POLICY "Categories are viewable by everyone" ON categories
  FOR SELECT USING (true);

-- Public read access for approved testimonials
CREATE POLICY "Approved testimonials are viewable by everyone" ON testimonials
  FOR SELECT USING (approved = true);

-- Anyone can insert orders and order items
CREATE POLICY "Anyone can create orders" ON orders
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Anyone can create order items" ON order_items
  FOR INSERT WITH CHECK (true);

-- Anyone can send contact messages
CREATE POLICY "Anyone can send contact messages" ON contact_messages
  FOR INSERT WITH CHECK (true);

-- Insert sample categories
INSERT INTO categories (name, name_ht, description, description_ht, image) VALUES
('Natural Oils', 'Lwil Natirèl', 'Pure natural oils for hair growth and moisture', 'Lwil natirèl pou fè cheve grandi ak idrate', 'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=400'),
('Shampoos', 'Chanpou', 'Gentle cleansing shampoos for all hair types', 'Chanpou dous pou tout kalite cheve', 'https://images.unsplash.com/photo-1556227703-e9bf09779b7c?w=400'),
('Conditioners', 'Kondisyonè', 'Deep conditioning treatments for soft hair', 'Tretman kondisyonman pwofon pou cheve dous', 'https://images.unsplash.com/photo-1526947425960-945c6e72858f?w=400'),
('Hair Masks', 'Mask Cheve', 'Intensive repair masks for damaged hair', 'Mask reparasyon entansif pou cheve domaje', 'https://images.unsplash.com/photo-1599305090598-fe179d501227?w=400'),
('Styling Products', 'Pwodui pou Style', 'Define and style your natural curls', 'Defini epi style boukle natirèl ou', 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400');

-- Insert sample testimonials
INSERT INTO testimonials (name, location, text, text_ht, rating, image, approved) VALUES
('Marie-Claire Joseph', 'Pòtoprens, Ayiti', 'These products transformed my hair! After years of damage, my curls are finally healthy and defined.', 'Pwodui sa yo transfòme cheve m! Aprè plizyè ane domaj, boukle m yo finalman an sante epi byen defini.', 5, 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=150', true),
('Fabiola Pierre', 'Miyami, Florid', 'The castor oil is incredible. My edges have grown back completely in just 3 months!', 'Lwil maskreti a encrwayab. Bòdi m yo grandi tounen nèt nan sèlman 3 mwa!', 5, 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150', true),
('Stephanie Jean-Baptiste', 'Nouyòk, USA', 'Finally, products made for our hair type! The moisture levels are unmatched.', 'Finalman, pwodui ki fèt pou tip cheve nou! Nivo idratasyon an pa gen parèy.', 5, 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150', true);
