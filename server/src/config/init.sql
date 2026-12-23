CREATE TYPE "payment" AS ENUM (
    'PAYSTACK',
    'STRIPE'
);

CREATE TABLE public.users (
  user_id SERIAL PRIMARY KEY,
  password VARCHAR(200),
  email VARCHAR(100) UNIQUE NOT NULL,
  fullname VARCHAR(100) NOT NULL,
  username VARCHAR(50) UNIQUE NOT NULL,
  google_id VARCHAR(100) UNIQUE,
  roles VARCHAR(10)[] DEFAULT '{customer}' NOT NULL,
  address VARCHAR(200),
  city VARCHAR(100),
  state VARCHAR(100),
  country VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


CREATE TABLE public.products (
  product_id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL UNIQUE,
  slug VARCHAR(100) NOT NULL UNIQUE,
  price REAL NOT NULL,
  description TEXT NOT NULL,
  image_url VARCHAR
);

CREATE TABLE public.cart(
    id SERIAL PRIMARY KEY,
    user_id INTEGER UNIQUE NOT NULL
    REFERENCES public.users(user_id)
    ON DELETE SET NULL
);

CREATE TABLE public.cart_item(
    id SERIAL PRIMARY KEY,
    cart_id INTEGER NOT NULL
    REFERENCES public.cart(id) ON DELETE CASCADE,
    product_id INTEGER NOT NULL 
    REFERENCES public.products(product_id) ON DELETE SET NULL,
    quantity INTEGER NOT NULL CHECK (quantity > 0),
    UNIQUE(cart_id, product_id)
);

CREATE TABLE public.orders (
  order_id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL
    REFERENCES public.users(user_id),
  status VARCHAR(20) NOT NULL,
  date TIMESTAMP DEFAULT CURRENT_DATE NOT NULL,
  amount REAL,
  total INTEGER,
  ref VARCHAR(100),
  payment_method payment
);

CREATE TABLE public.order_item (
  id SERIAL PRIMARY KEY,
  order_id INTEGER NOT NULL
    REFERENCES public.orders(order_id) ON DELETE CASCADE,
  product_id INTEGER NOT NULL
    REFERENCES public.products(product_id),
  quantity INTEGER NOT NULL
);

CREATE TABLE public.reviews (
  id SERIAL NOT NULL,
  user_id INTEGER NOT NULL
    REFERENCES public.users(user_id),
  product_id INTEGER NOT NULL
    REFERENCES public.products(product_id),
  content TEXT NOT NULL,
  rating INTEGER NOT NULL,
  date DATE NOT NULL,
  PRIMARY KEY (user_id, product_id)
);

CREATE TABLE public."resetTokens" (
  id SERIAL PRIMARY KEY,
  email VARCHAR NOT NULL,
  token VARCHAR NOT NULL,
  used BOOLEAN DEFAULT false NOT NULL,
  expiration TIMESTAMP
);