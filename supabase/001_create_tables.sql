-- =============================================
-- Sake Sommelier: テーブル作成SQL
-- Supabase SQL Editor で実行してください
-- =============================================

-- 1. sakes テーブル
CREATE TABLE IF NOT EXISTS sakes (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  name_en TEXT NOT NULL,
  brewery TEXT NOT NULL,
  region TEXT NOT NULL,
  type TEXT NOT NULL,
  price_range TEXT NOT NULL,
  description TEXT NOT NULL,
  aroma INTEGER NOT NULL CHECK (aroma BETWEEN 1 AND 5),
  sweetness INTEGER NOT NULL CHECK (sweetness BETWEEN 1 AND 5),
  body INTEGER NOT NULL CHECK (body BETWEEN 1 AND 5),
  acidity INTEGER NOT NULL CHECK (acidity BETWEEN 1 AND 5),
  sharpness INTEGER NOT NULL CHECK (sharpness BETWEEN 1 AND 5),
  alcohol NUMERIC(4,1) NOT NULL,
  rice_polishing_rate INTEGER,
  image_url TEXT,
  tags TEXT[] NOT NULL DEFAULT '{}',
  bottle_color TEXT NOT NULL DEFAULT 'green',
  label_style TEXT NOT NULL DEFAULT 'classic',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 2. categories_large テーブル（大カテゴリ）
CREATE TABLE IF NOT EXISTS categories_large (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  icon TEXT NOT NULL,
  gradient TEXT NOT NULL DEFAULT '',
  image_url TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 3. categories_medium テーブル（中カテゴリ）
CREATE TABLE IF NOT EXISTS categories_medium (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  parent_id TEXT NOT NULL REFERENCES categories_large(id),
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 4. dishes テーブル（料理データ）
CREATE TABLE IF NOT EXISTS dishes (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  category_large TEXT NOT NULL REFERENCES categories_large(id),
  category_medium TEXT NOT NULL REFERENCES categories_medium(id),
  umami INTEGER NOT NULL CHECK (umami BETWEEN 1 AND 5),
  fattiness INTEGER NOT NULL CHECK (fattiness BETWEEN 1 AND 5),
  saltiness INTEGER NOT NULL CHECK (saltiness BETWEEN 1 AND 5),
  sweetness INTEGER NOT NULL CHECK (sweetness BETWEEN 1 AND 5),
  sourness INTEGER NOT NULL CHECK (sourness BETWEEN 1 AND 5),
  spiciness INTEGER NOT NULL CHECK (spiciness BETWEEN 1 AND 5),
  bitterness INTEGER NOT NULL CHECK (bitterness BETWEEN 1 AND 5),
  texture TEXT NOT NULL,
  serving_temperature TEXT NOT NULL,
  cooking_method TEXT NOT NULL,
  flavor_description TEXT NOT NULL,
  image_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 5. food_categories テーブル（レガシー互換）
CREATE TABLE IF NOT EXISTS food_categories (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  name_en TEXT NOT NULL,
  icon TEXT NOT NULL,
  description TEXT NOT NULL,
  aroma INTEGER NOT NULL CHECK (aroma BETWEEN 1 AND 5),
  sweetness INTEGER NOT NULL CHECK (sweetness BETWEEN 1 AND 5),
  body INTEGER NOT NULL CHECK (body BETWEEN 1 AND 5),
  acidity INTEGER NOT NULL CHECK (acidity BETWEEN 1 AND 5),
  sharpness INTEGER NOT NULL CHECK (sharpness BETWEEN 1 AND 5),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- =============================================
-- RLS (Row Level Security) - 読み取り公開
-- =============================================
ALTER TABLE sakes ENABLE ROW LEVEL SECURITY;
ALTER TABLE categories_large ENABLE ROW LEVEL SECURITY;
ALTER TABLE categories_medium ENABLE ROW LEVEL SECURITY;
ALTER TABLE dishes ENABLE ROW LEVEL SECURITY;
ALTER TABLE food_categories ENABLE ROW LEVEL SECURITY;

CREATE POLICY "sakes_read" ON sakes FOR SELECT USING (true);
CREATE POLICY "categories_large_read" ON categories_large FOR SELECT USING (true);
CREATE POLICY "categories_medium_read" ON categories_medium FOR SELECT USING (true);
CREATE POLICY "dishes_read" ON dishes FOR SELECT USING (true);
CREATE POLICY "food_categories_read" ON food_categories FOR SELECT USING (true);

-- =============================================
-- インデックス
-- =============================================
CREATE INDEX IF NOT EXISTS idx_dishes_category_large ON dishes(category_large);
CREATE INDEX IF NOT EXISTS idx_dishes_category_medium ON dishes(category_medium);
CREATE INDEX IF NOT EXISTS idx_categories_medium_parent ON categories_medium(parent_id);
CREATE INDEX IF NOT EXISTS idx_sakes_type ON sakes(type);
CREATE INDEX IF NOT EXISTS idx_sakes_price_range ON sakes(price_range);
