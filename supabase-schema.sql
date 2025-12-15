-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- ============================================
-- USERS PROFILE TABLE
-- ============================================
create table public.profiles (
  id uuid references auth.users on delete cascade primary key,
  email text,
  full_name text,
  phone text,
  avatar_url text,
  role text default 'customer' check (role in ('customer', 'admin')),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- ============================================
-- CATEGORIES TABLE
-- ============================================
create table public.categories (
  id uuid default uuid_generate_v4() primary key,
  name text unique not null,
  slug text unique not null,
  description text,
  image_url text,
  parent_id uuid references public.categories(id) on delete set null,
  sort_order integer default 0,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- ============================================
-- PRODUCTS TABLE (Tailored for Ethnic Wear)
-- ============================================
create table public.products (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  slug text unique not null,
  description text,
  short_description text,
  price decimal(12,2) not null,
  compare_price decimal(12,2),
  sku text unique,
  category_id uuid references public.categories(id) on delete set null,
  sub_category text, -- 'Kanjivaram', 'Banarasi', 'Kurta', 'Lehenga'
  fabric text, -- 'Silk', 'Cotton', 'Georgette', 'Chiffon'
  color text[], -- Array of colors
  sizes text[], -- ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'Free Size']
  occasion text[], -- ['Wedding', 'Party', 'Casual', 'Festive', 'Office']
  stock integer default 10,
  images text[], -- Array of image URLs
  featured boolean default false,
  is_active boolean default true,
  meta_title text,
  meta_description text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- ============================================
-- ADDRESSES TABLE
-- ============================================
create table public.addresses (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  full_name text not null,
  phone text not null,
  address_line1 text not null,
  address_line2 text,
  city text not null,
  state text not null,
  pincode text not null,
  country text default 'India',
  is_default boolean default false,
  address_type text default 'home' check (address_type in ('home', 'work', 'other')),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- ============================================
-- CART ITEMS TABLE
-- ============================================
create table public.cart_items (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  product_id uuid references public.products(id) on delete cascade not null,
  quantity integer default 1 check (quantity > 0),
  size text,
  color text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  unique(user_id, product_id, size, color)
);

-- ============================================
-- WISHLIST TABLE
-- ============================================
create table public.wishlist (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  product_id uuid references public.products(id) on delete cascade not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  unique(user_id, product_id)
);

-- ============================================
-- ORDERS TABLE
-- ============================================
create table public.orders (
  id uuid default uuid_generate_v4() primary key,
  order_number text unique not null,
  user_id uuid references public.profiles(id) on delete set null,
  status text default 'pending' check (status in ('pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled', 'refunded')),
  subtotal decimal(12,2) not null,
  shipping_cost decimal(12,2) default 0,
  tax decimal(12,2) default 0,
  discount decimal(12,2) default 0,
  total decimal(12,2) not null,
  shipping_address jsonb not null,
  billing_address jsonb,
  payment_method text,
  payment_status text default 'pending' check (payment_status in ('pending', 'paid', 'failed', 'refunded')),
  razorpay_order_id text,
  razorpay_payment_id text,
  razorpay_signature text,
  tracking_number text,
  notes text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- ============================================
-- ORDER ITEMS TABLE
-- ============================================
create table public.order_items (
  id uuid default uuid_generate_v4() primary key,
  order_id uuid references public.orders(id) on delete cascade not null,
  product_id uuid references public.products(id) on delete set null,
  product_name text not null,
  product_image text,
  price decimal(12,2) not null,
  quantity integer not null check (quantity > 0),
  size text,
  color text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- ============================================
-- COUPONS TABLE
-- ============================================
create table public.coupons (
  id uuid default uuid_generate_v4() primary key,
  code text unique not null,
  description text,
  discount_type text check (discount_type in ('percentage', 'fixed')),
  discount_value decimal(12,2) not null,
  min_order_value decimal(12,2) default 0,
  max_discount decimal(12,2),
  usage_limit integer,
  used_count integer default 0,
  is_active boolean default true,
  starts_at timestamp with time zone,
  expires_at timestamp with time zone,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- ============================================
-- REVIEWS TABLE
-- ============================================
create table public.reviews (
  id uuid default uuid_generate_v4() primary key,
  product_id uuid references public.products(id) on delete cascade not null,
  user_id uuid references public.profiles(id) on delete cascade not null,
  rating integer not null check (rating >= 1 and rating <= 5),
  title text,
  comment text,
  is_verified boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- ============================================
-- ROW LEVEL SECURITY POLICIES
-- ============================================

-- Enable RLS on all tables
alter table public.profiles enable row level security;
alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.addresses enable row level security;
alter table public.cart_items enable row level security;
alter table public.wishlist enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.coupons enable row level security;
alter table public.reviews enable row level security;

-- Profiles policies
create policy "Public profiles are viewable by everyone" on public.profiles
  for select using (true);

create policy "Users can update own profile" on public.profiles
  for update using (auth.uid() = id);

-- Categories policies (public read)
create policy "Categories are viewable by everyone" on public.categories
  for select using (true);

-- Products policies (public read for active products)
create policy "Active products are viewable by everyone" on public.products
  for select using (is_active = true);

-- Addresses policies
create policy "Users can view own addresses" on public.addresses
  for select using (auth.uid() = user_id);

create policy "Users can insert own addresses" on public.addresses
  for insert with check (auth.uid() = user_id);

create policy "Users can update own addresses" on public.addresses
  for update using (auth.uid() = user_id);

create policy "Users can delete own addresses" on public.addresses
  for delete using (auth.uid() = user_id);

-- Cart policies
create policy "Users can view own cart" on public.cart_items
  for select using (auth.uid() = user_id);

create policy "Users can manage own cart" on public.cart_items
  for all using (auth.uid() = user_id);

-- Wishlist policies
create policy "Users can view own wishlist" on public.wishlist
  for select using (auth.uid() = user_id);

create policy "Users can manage own wishlist" on public.wishlist
  for all using (auth.uid() = user_id);

-- Orders policies
create policy "Users can view own orders" on public.orders
  for select using (auth.uid() = user_id);

create policy "Users can insert own orders" on public.orders
  for insert with check (auth.uid() = user_id);

-- Order items policies
create policy "Users can view own order items" on public.order_items
  for select using (
    order_id in (select id from public.orders where user_id = auth.uid())
  );

-- Reviews policies
create policy "Reviews are viewable by everyone" on public.reviews
  for select using (true);

create policy "Users can insert own reviews" on public.reviews
  for insert with check (auth.uid() = user_id);

-- Coupons policies (public read for active coupons)
create policy "Active coupons are viewable by everyone" on public.coupons
  for select using (is_active = true);

-- ============================================
-- TRIGGERS
-- ============================================

-- Auto-create profile on user signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email, full_name)
  values (new.id, new.email, new.raw_user_meta_data->>'full_name');
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Generate order number
create or replace function public.generate_order_number()
returns trigger as $$
begin
  new.order_number := 'ORD' || to_char(now(), 'YYYYMMDD') || '-' || 
                       lpad(nextval('order_number_seq')::text, 6, '0');
  return new;
end;
$$ language plpgsql;

create sequence if not exists order_number_seq start 1;

create trigger set_order_number
  before insert on public.orders
  for each row execute procedure public.generate_order_number();

-- Update updated_at timestamp
create or replace function public.handle_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger set_products_updated_at
  before update on public.products
  for each row execute procedure public.handle_updated_at();

create trigger set_orders_updated_at
  before update on public.orders
  for each row execute procedure public.handle_updated_at();

create trigger set_profiles_updated_at
  before update on public.profiles
  for each row execute procedure public.handle_updated_at();

-- ============================================
-- INDEXES
-- ============================================
create index idx_products_category on public.products(category_id);
create index idx_products_featured on public.products(featured) where featured = true;
create index idx_products_active on public.products(is_active) where is_active = true;
create index idx_orders_user on public.orders(user_id);
create index idx_orders_status on public.orders(status);
create index idx_cart_user on public.cart_items(user_id);
create index idx_wishlist_user on public.wishlist(user_id);
