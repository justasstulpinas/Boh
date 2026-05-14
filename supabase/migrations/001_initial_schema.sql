-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- kitchens
create table kitchens (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  qr_token text not null unique default encode(gen_random_bytes(16), 'hex'),
  created_at timestamptz not null default now()
);

-- users (admins only in MVP)
create table users (
  id uuid primary key references auth.users(id) on delete cascade,
  kitchen_id uuid references kitchens(id) on delete set null,
  email text not null,
  role text not null default 'admin',
  created_at timestamptz not null default now()
);

-- suppliers
create table suppliers (
  id uuid primary key default uuid_generate_v4(),
  kitchen_id uuid not null references kitchens(id) on delete cascade,
  name text not null,
  email text,
  phone text,
  created_at timestamptz not null default now()
);

-- products
create table products (
  id uuid primary key default uuid_generate_v4(),
  kitchen_id uuid not null references kitchens(id) on delete cascade,
  name text not null,
  unit text not null,
  default_supplier_id uuid references suppliers(id) on delete set null,
  created_at timestamptz not null default now()
);

-- product_suppliers (many-to-many)
create table product_suppliers (
  id uuid primary key default uuid_generate_v4(),
  product_id uuid not null references products(id) on delete cascade,
  supplier_id uuid not null references suppliers(id) on delete cascade,
  supplier_product_name text,
  unique(product_id, supplier_id)
);

-- order_requests
create table order_requests (
  id uuid primary key default uuid_generate_v4(),
  kitchen_id uuid not null references kitchens(id) on delete cascade,
  product_id uuid not null references products(id) on delete cascade,
  quantity numeric not null,
  notes text,
  requested_by text,
  status text not null default 'pending' check (status in ('pending', 'ordered')),
  created_at timestamptz not null default now()
);

-- purchase_orders
create table purchase_orders (
  id uuid primary key default uuid_generate_v4(),
  kitchen_id uuid not null references kitchens(id) on delete cascade,
  supplier_id uuid not null references suppliers(id) on delete cascade,
  delivery_date date not null,
  status text not null default 'draft' check (status in ('draft', 'sent')),
  sent_at timestamptz,
  created_by uuid references users(id) on delete set null,
  created_at timestamptz not null default now()
);

-- purchase_order_items
create table purchase_order_items (
  id uuid primary key default uuid_generate_v4(),
  purchase_order_id uuid not null references purchase_orders(id) on delete cascade,
  product_id uuid not null references products(id) on delete cascade,
  quantity numeric not null
);

-- RLS: enable on all tables
alter table kitchens enable row level security;
alter table users enable row level security;
alter table suppliers enable row level security;
alter table products enable row level security;
alter table product_suppliers enable row level security;
alter table order_requests enable row level security;
alter table purchase_orders enable row level security;
alter table purchase_order_items enable row level security;

-- users: can read own row
create policy "users_select_self" on users
  for select using (id = auth.uid());

-- kitchens: admins see their own kitchen
create policy "admins_select_own_kitchen" on kitchens
  for select using (id in (select kitchen_id from users where id = auth.uid()));

-- suppliers
create policy "admins_all_suppliers" on suppliers
  for all using (kitchen_id in (select kitchen_id from users where id = auth.uid()));

-- products
create policy "admins_all_products" on products
  for all using (kitchen_id in (select kitchen_id from users where id = auth.uid()));

-- product_suppliers
create policy "admins_all_product_suppliers" on product_suppliers
  for all using (
    product_id in (
      select p.id from products p
      join users u on u.kitchen_id = p.kitchen_id
      where u.id = auth.uid()
    )
  );

-- order_requests
create policy "admins_all_order_requests" on order_requests
  for all using (kitchen_id in (select kitchen_id from users where id = auth.uid()));

-- purchase_orders
create policy "admins_all_purchase_orders" on purchase_orders
  for all using (kitchen_id in (select kitchen_id from users where id = auth.uid()));

-- purchase_order_items
create policy "admins_all_purchase_order_items" on purchase_order_items
  for all using (
    purchase_order_id in (
      select po.id from purchase_orders po
      join users u on u.kitchen_id = po.kitchen_id
      where u.id = auth.uid()
    )
  );

-- Kitchen staff use service role (server-side token validation) — no public RLS policies needed
