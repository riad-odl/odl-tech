-- 0002_locations_and_settings.sql
-- Bangladesh administrative divisions, districts, upazilas, site settings, and showrooms

CREATE TABLE IF NOT EXISTS divisions (
  id SERIAL PRIMARY KEY,
  name_en TEXT NOT NULL UNIQUE,
  name_bn TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS districts (
  id SERIAL PRIMARY KEY,
  division_id INTEGER NOT NULL REFERENCES divisions(id) ON DELETE CASCADE,
  name_en TEXT NOT NULL,
  name_bn TEXT NOT NULL,
  slug TEXT NOT NULL,
  UNIQUE(division_id, slug)
);

CREATE INDEX IF NOT EXISTS idx_districts_division_id ON districts(division_id);

CREATE TABLE IF NOT EXISTS upazilas (
  id SERIAL PRIMARY KEY,
  district_id INTEGER NOT NULL REFERENCES districts(id) ON DELETE CASCADE,
  name_en TEXT NOT NULL,
  name_bn TEXT NOT NULL,
  slug TEXT NOT NULL,
  UNIQUE(district_id, slug)
);

CREATE INDEX IF NOT EXISTS idx_upazilas_district_id ON upazilas(district_id);

-- Single source of truth for site branding, hotline, delivery fees, loyalty config
CREATE TABLE IF NOT EXISTS site_settings (
  id INTEGER PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  site_name TEXT NOT NULL DEFAULT 'ODL Tech',
  tagline_en TEXT NOT NULL DEFAULT 'Your Trusted Tech & PC Destination in Bangladesh',
  tagline_bn TEXT NOT NULL DEFAULT 'বাংলাদেশে আপনার বিশ্বস্ত টেক ও পিসি গন্তব্য',
  hotline TEXT NOT NULL DEFAULT '09612-000111',
  support_email TEXT NOT NULL DEFAULT 'support@odltech.test',
  address_en TEXT NOT NULL DEFAULT 'House 14, Road 6, Dhanmondi, Dhaka 1205',
  address_bn TEXT NOT NULL DEFAULT 'বাড়ি ১৪, রোড ৬, ধানমন্ডি, ঢাকা ১২০৫',
  dhaka_delivery_fee INTEGER NOT NULL DEFAULT 60,
  outside_dhaka_delivery_fee INTEGER NOT NULL DEFAULT 130,
  free_delivery_threshold INTEGER NOT NULL DEFAULT 50000,
  loyalty_earn_rate NUMERIC(5,2) NOT NULL DEFAULT 1.00, -- 1 point per 100 BDT
  loyalty_point_value_bdt NUMERIC(6,2) NOT NULL DEFAULT 1.00, -- 1 point = 1 BDT
  emi_min_amount INTEGER NOT NULL DEFAULT 10000,
  social_links JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER trg_site_settings_updated_at
  BEFORE UPDATE ON site_settings
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- Physical showrooms / pickup points
CREATE TABLE IF NOT EXISTS stores (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name_en TEXT NOT NULL,
  name_bn TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  city TEXT NOT NULL,
  address_en TEXT NOT NULL,
  address_bn TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT,
  hours_en TEXT NOT NULL DEFAULT 'Sat - Thu: 10:00 AM - 8:30 PM',
  hours_bn TEXT NOT NULL DEFAULT 'শনি - বৃহস্পতি: সকাল ১০টা - রাত ৮:৩০টা',
  latitude DOUBLE PRECISION,
  longitude DOUBLE PRECISION,
  map_url TEXT,
  is_pickup_available BOOLEAN NOT NULL DEFAULT TRUE,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER trg_stores_updated_at
  BEFORE UPDATE ON stores
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();
