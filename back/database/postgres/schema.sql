DROP TABLE IF EXISTS user_social_networks;
DROP TABLE IF EXISTS product_offers;
DROP TABLE IF EXISTS company_products;
DROP TABLE IF EXISTS users;
DROP TABLE IF EXISTS companies;

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE TABLE users (
  id UUID NOT NULL DEFAULT gen_random_uuid(),
  name VARCHAR(150) NOT NULL,
  document VARCHAR(30) NOT NULL,
  cellphone VARCHAR(30),
  phone VARCHAR(30),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT pk_users PRIMARY KEY (id)
);

CREATE TABLE user_social_networks (
  id UUID NOT NULL DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL,
  network VARCHAR(30) NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT pk_user_social_networks PRIMARY KEY (id),
  CONSTRAINT fk_user_social_networks_users
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  CONSTRAINT uq_user_social_networks_user_network UNIQUE (user_id, network),
  CONSTRAINT ck_user_social_networks_network CHECK (
    network IN (
      'tiktok',
      'instagram',
      'facebook',
      'youtube',
      'x_twitter',
      'pinterest',
      'kwai',
      'linkedin'
    )
  )
);

CREATE TABLE companies (
  id UUID NOT NULL DEFAULT gen_random_uuid(),
  name VARCHAR(150) NOT NULL,
  bio TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT pk_companies PRIMARY KEY (id)
);

CREATE TABLE company_products (
  id UUID NOT NULL DEFAULT gen_random_uuid(),
  company_id UUID NOT NULL,
  name VARCHAR(150) NOT NULL,
  category VARCHAR(100) NOT NULL,
  sales_page_url VARCHAR(500) NOT NULL,
  commission_percentage NUMERIC(5, 2) NOT NULL,
  description TEXT NOT NULL,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT pk_company_products PRIMARY KEY (id),
  CONSTRAINT fk_company_products_companies
    FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE CASCADE
);

CREATE TABLE product_offers (
  id UUID NOT NULL DEFAULT gen_random_uuid(),
  product_id UUID NOT NULL,
  name VARCHAR(180) NOT NULL,
  price NUMERIC(10, 2) NOT NULL,
  commission_percentage NUMERIC(5, 2) NOT NULL,
  commission_amount NUMERIC(10, 2) NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT pk_product_offers PRIMARY KEY (id),
  CONSTRAINT fk_product_offers_company_products
    FOREIGN KEY (product_id) REFERENCES company_products(id) ON DELETE CASCADE
);

CREATE INDEX ix_user_social_networks_user_id
  ON user_social_networks(user_id);

CREATE INDEX ix_company_products_company_id
  ON company_products(company_id);

CREATE INDEX ix_product_offers_product_id
  ON product_offers(product_id);
