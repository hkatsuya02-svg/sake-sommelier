-- Sake types enum
CREATE TYPE sake_type AS ENUM (
  'junmai_daiginjo',
  'daiginjo',
  'junmai_ginjo',
  'ginjo',
  'junmai',
  'honjozo',
  'tokubetsu_junmai',
  'tokubetsu_honjozo',
  'futsushu',
  'nigori',
  'sparkling',
  'namazake'
);

-- Price range enum
CREATE TYPE price_range AS ENUM (
  'budget',
  'standard',
  'premium',
  'luxury'
);

-- Sake table
CREATE TABLE sake (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  name_en TEXT NOT NULL,
  brewery TEXT NOT NULL,
  region TEXT NOT NULL,
  type sake_type NOT NULL,
  price_range price_range NOT NULL,
  description TEXT NOT NULL,
  aroma SMALLINT NOT NULL CHECK (aroma BETWEEN 1 AND 5),
  sweetness SMALLINT NOT NULL CHECK (sweetness BETWEEN 1 AND 5),
  body SMALLINT NOT NULL CHECK (body BETWEEN 1 AND 5),
  acidity SMALLINT NOT NULL CHECK (acidity BETWEEN 1 AND 5),
  sharpness SMALLINT NOT NULL CHECK (sharpness BETWEEN 1 AND 5),
  alcohol NUMERIC(4,1) NOT NULL,
  rice_polishing_rate SMALLINT CHECK (rice_polishing_rate BETWEEN 1 AND 100),
  image_url TEXT,
  tags TEXT[] DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Food categories table
CREATE TABLE food_categories (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  name_en TEXT NOT NULL,
  icon TEXT NOT NULL,
  description TEXT NOT NULL,
  aroma SMALLINT NOT NULL CHECK (aroma BETWEEN 1 AND 5),
  sweetness SMALLINT NOT NULL CHECK (sweetness BETWEEN 1 AND 5),
  body SMALLINT NOT NULL CHECK (body BETWEEN 1 AND 5),
  acidity SMALLINT NOT NULL CHECK (acidity BETWEEN 1 AND 5),
  sharpness SMALLINT NOT NULL CHECK (sharpness BETWEEN 1 AND 5)
);

-- Pairing rules table
CREATE TABLE pairing_rules (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  food_category_id TEXT NOT NULL REFERENCES food_categories(id),
  sake_type sake_type NOT NULL,
  score_modifier INTEGER NOT NULL DEFAULT 0,
  reason TEXT NOT NULL
);

-- Enable RLS
ALTER TABLE sake ENABLE ROW LEVEL SECURITY;
ALTER TABLE food_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE pairing_rules ENABLE ROW LEVEL SECURITY;

-- Public read policies
CREATE POLICY "Allow public read" ON sake FOR SELECT USING (true);
CREATE POLICY "Allow public read" ON food_categories FOR SELECT USING (true);
CREATE POLICY "Allow public read" ON pairing_rules FOR SELECT USING (true);

-- Indexes
CREATE INDEX idx_sake_type ON sake(type);
CREATE INDEX idx_sake_price_range ON sake(price_range);
CREATE INDEX idx_sake_region ON sake(region);
CREATE INDEX idx_pairing_rules_food ON pairing_rules(food_category_id);
