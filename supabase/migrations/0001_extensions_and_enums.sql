-- 0001_extensions_and_enums.sql
-- Enable required Postgres extensions and define core enum types

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";

-- User / Staff roles
DO $$ BEGIN
  CREATE TYPE user_role AS ENUM ('customer', 'staff', 'manager', 'super_admin');
EXCEPTION
  WHEN duplicate_object THEN NULL;
END $$;

-- Product stock / availability status
DO $$ BEGIN
  CREATE TYPE product_status AS ENUM ('in_stock', 'out_of_stock', 'upcoming');
EXCEPTION
  WHEN duplicate_object THEN NULL;
END $$;

-- Order lifecycle status
DO $$ BEGIN
  CREATE TYPE order_status AS ENUM (
    'pending',
    'confirmed',
    'processing',
    'shipped',
    'delivered',
    'cancelled',
    'returned'
  );
EXCEPTION
  WHEN duplicate_object THEN NULL;
END $$;

-- Payment status
DO $$ BEGIN
  CREATE TYPE payment_status AS ENUM ('unpaid', 'pending', 'paid', 'failed', 'refunded');
EXCEPTION
  WHEN duplicate_object THEN NULL;
END $$;

-- Payment method
DO $$ BEGIN
  CREATE TYPE payment_method AS ENUM ('cod', 'sslcommerz', 'bkash');
EXCEPTION
  WHEN duplicate_object THEN NULL;
END $$;

-- Delivery method
DO $$ BEGIN
  CREATE TYPE delivery_method AS ENUM ('home_delivery', 'store_pickup');
EXCEPTION
  WHEN duplicate_object THEN NULL;
END $$;

-- Loyalty transaction type
DO $$ BEGIN
  CREATE TYPE loyalty_tx_type AS ENUM ('earn', 'redeem', 'admin_adjust', 'expire');
EXCEPTION
  WHEN duplicate_object THEN NULL;
END $$;

-- Coupon discount type
DO $$ BEGIN
  CREATE TYPE coupon_type AS ENUM ('percentage', 'fixed');
EXCEPTION
  WHEN duplicate_object THEN NULL;
END $$;

-- Shared updated_at trigger function
CREATE OR REPLACE FUNCTION set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;
