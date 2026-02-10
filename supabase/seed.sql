-- =====================
-- Food Categories
-- =====================
INSERT INTO food_categories (id, name, name_en, icon, description, aroma, sweetness, body, acidity, sharpness) VALUES
('sashimi', '刺身・生魚', 'Sashimi', '🐟', '刺身、寿司、カルパッチョなど', 3, 2, 2, 3, 5),
('grilled_fish', '焼き魚', 'Grilled Fish', '🐠', '焼き鮭、鯖の塩焼き、干物など', 3, 2, 3, 3, 4),
('nimono', '煮物', 'Simmered Dishes', '🍲', '肉じゃが、煮魚、おでんなど', 2, 3, 4, 2, 3),
('agemono', '揚げ物', 'Fried Dishes', '🍤', '天ぷら、唐揚げ、フライなど', 3, 2, 2, 4, 5),
('meat', '肉料理', 'Meat Dishes', '🥩', '焼肉、ステーキ、すき焼きなど', 3, 3, 5, 3, 3),
('nabe', '鍋物', 'Hot Pot', '♨️', 'しゃぶしゃぶ、水炊き、キムチ鍋など', 2, 3, 3, 3, 4),
('cheese', 'チーズ', 'Cheese', '🧀', 'チーズ盛り合わせ、チーズ料理など', 4, 4, 3, 4, 2),
('wagashi', '和菓子・デザート', 'Japanese Sweets', '🍡', '大福、羊羹、抹茶スイーツなど', 5, 2, 1, 4, 4),
('chinese', '中華料理', 'Chinese', '🥟', '餃子、麻婆豆腐、チャーハンなど', 2, 2, 4, 3, 4),
('italian', 'イタリアン', 'Italian', '🍝', 'パスタ、ピザ、リゾットなど', 4, 3, 3, 4, 3);

-- =====================
-- Sake (40+ brands)
-- =====================

-- 山口県
INSERT INTO sake (name, name_en, brewery, region, type, price_range, description, aroma, sweetness, body, acidity, sharpness, alcohol, rice_polishing_rate, tags) VALUES
('獺祭 純米大吟醸 磨き三割九分', 'Dassai 39', '旭酒造', '山口県', 'junmai_daiginjo', 'premium', '山田錦を39%まで磨き上げた華やかな香りとクリアな味わい。フルーティーで飲みやすく、日本酒初心者にもおすすめ。', 5, 3, 2, 2, 4, 16.0, 39, ARRAY['華やか', 'フルーティー', '初心者向け']),
('獺祭 純米大吟醸 磨き二割三分', 'Dassai 23', '旭酒造', '山口県', 'junmai_daiginjo', 'luxury', '究極の磨きが生む繊細な味わい。花のような香りと滑らかな口当たり。', 5, 3, 1, 2, 5, 16.0, 23, ARRAY['超プレミアム', '繊細', '究極']);

-- 新潟県
INSERT INTO sake (name, name_en, brewery, region, type, price_range, description, aroma, sweetness, body, acidity, sharpness, alcohol, rice_polishing_rate, tags) VALUES
('久保田 千寿', 'Kubota Senju', '朝日酒造', '新潟県', 'ginjo', 'standard', '綺麗ですっきりとした淡麗辛口。食中酒として幅広い料理に合う万能な一本。', 3, 2, 2, 3, 5, 15.0, 55, ARRAY['淡麗辛口', '食中酒', '定番']),
('久保田 萬寿', 'Kubota Manju', '朝日酒造', '新潟県', 'junmai_daiginjo', 'luxury', '深みのある味わいと華やかな香り。特別な日にふさわしい贅沢な一本。', 4, 3, 3, 2, 4, 15.5, 33, ARRAY['プレミアム', '奥深い', '特別な日に']),
('八海山 特別本醸造', 'Hakkaisan Tokubetsu Honjozo', '八海醸造', '新潟県', 'tokubetsu_honjozo', 'standard', 'やわらかな口当たりと淡麗な味わい。冷やから燗まで幅広い温度帯で楽しめる。', 2, 2, 3, 3, 4, 15.5, 55, ARRAY['淡麗', '万能', '燗でも美味しい']),
('八海山 純米大吟醸', 'Hakkaisan Junmai Daiginjo', '八海醸造', '新潟県', 'junmai_daiginjo', 'premium', '八海山の最高峰。洗練された香りと繊細な味わいが広がる。', 4, 3, 2, 2, 4, 15.5, 45, ARRAY['洗練', '繊細', '最高峰']),
('越乃寒梅 白ラベル', 'Koshi no Kanbai Shiro Label', '石本酒造', '新潟県', 'ginjo', 'standard', '新潟を代表する淡麗辛口。すっきりとした飲み口で食事を選ばない。', 3, 1, 2, 3, 5, 15.5, 58, ARRAY['淡麗辛口', '新潟の名酒', 'キレ']),
('〆張鶴 月', 'Shimeharitsuru Tsuki', '宮尾酒造', '新潟県', 'honjozo', 'budget', '柔らかくまろやかな飲み口。日常酒として愛される新潟の銘酒。', 2, 2, 3, 2, 4, 15.0, 60, ARRAY['まろやか', '日常酒', '定番']);

-- 山形県
INSERT INTO sake (name, name_en, brewery, region, type, price_range, description, aroma, sweetness, body, acidity, sharpness, alcohol, rice_polishing_rate, tags) VALUES
('十四代 本丸', 'Juyondai Honmaru', '高木酒造', '山形県', 'tokubetsu_honjozo', 'luxury', '入手困難な幻の酒。上品な甘さとフルーティーな香りが特徴。', 5, 4, 3, 2, 3, 15.0, 55, ARRAY['希少', 'フルーティー', '上品']),
('出羽桜 桜花吟醸', 'Dewazakura Oka Ginjo', '出羽桜酒造', '山形県', 'ginjo', 'standard', '吟醸酒ブームの立役者。華やかなリンゴのような香りとすっきりした味わい。', 5, 3, 2, 3, 4, 15.5, 50, ARRAY['華やか', 'リンゴ香', '吟醸の名作']),
('楯野川 純米大吟醸 清流', 'Tatenokawa Seiryu', '楯の川酒造', '山形県', 'junmai_daiginjo', 'standard', '全量純米大吟醸蔵が造る入門酒。クリアでフルーティー。', 4, 3, 2, 3, 4, 14.0, 50, ARRAY['クリア', '入門', 'フルーティー']);

-- 福井県
INSERT INTO sake (name, name_en, brewery, region, type, price_range, description, aroma, sweetness, body, acidity, sharpness, alcohol, rice_polishing_rate, tags) VALUES
('黒龍 純吟', 'Kokuryu Jungin', '黒龍酒造', '福井県', 'junmai_ginjo', 'standard', '穏やかな吟醸香と上品な旨味。バランスの取れた味わいで食事を引き立てる。', 4, 3, 3, 3, 3, 15.0, 55, ARRAY['バランス', '上品', '食中酒']),
('黒龍 石田屋', 'Kokuryu Ishidaya', '黒龍酒造', '福井県', 'junmai_daiginjo', 'luxury', '黒龍の最高峰。低温熟成による複雑で奥深い味わい。', 5, 3, 3, 2, 3, 15.0, 35, ARRAY['最高峰', '熟成', '複雑']);

-- 三重県
INSERT INTO sake (name, name_en, brewery, region, type, price_range, description, aroma, sweetness, body, acidity, sharpness, alcohol, rice_polishing_rate, tags) VALUES
('而今 純米吟醸 山田錦', 'Jikon Junmai Ginjo Yamadanishiki', '木屋正酒造', '三重県', 'junmai_ginjo', 'premium', 'ジューシーな旨味と爽やかな酸。ミネラル感がありクリアな後味。', 4, 4, 3, 4, 3, 16.0, 50, ARRAY['ジューシー', 'モダン', '人気']),
('作 穂乃智', 'Zaku Honochi', '清水清三郎商店', '三重県', 'junmai', 'standard', 'なめらかな口当たりと穏やかな旨味。食事に寄り添う優しい味わい。', 3, 3, 3, 3, 3, 15.0, 60, ARRAY['なめらか', '食中酒', '穏やか']);

-- 秋田県
INSERT INTO sake (name, name_en, brewery, region, type, price_range, description, aroma, sweetness, body, acidity, sharpness, alcohol, rice_polishing_rate, tags) VALUES
('新政 No.6 X-type', 'Aramasa No.6 X-type', '新政酒造', '秋田県', 'junmai', 'premium', '生酛造りによる乳酸系の爽やかな酸味。ワイン好きにもおすすめ。', 4, 3, 2, 5, 3, 14.0, 40, ARRAY['モダン', '酸味', 'ワイン好き向け']),
('新政 Colors 瑠璃', 'Aramasa Colors Lapis', '新政酒造', '秋田県', 'junmai', 'premium', '美山錦100%使用。キレのある酸味とミネラル感が特徴。', 3, 2, 2, 5, 4, 13.0, 40, ARRAY['酸味', 'ミネラル', 'モダン']),
('雪の茅舎 純米吟醸', 'Yuki no Bosha Junmai Ginjo', '齋彌酒造店', '秋田県', 'junmai_ginjo', 'standard', '自然に任せた造りから生まれるやわらかな味わい。上品な吟醸香。', 4, 3, 3, 3, 3, 16.0, 55, ARRAY['自然派', '上品', 'やわらか']);

-- 福島県
INSERT INTO sake (name, name_en, brewery, region, type, price_range, description, aroma, sweetness, body, acidity, sharpness, alcohol, rice_polishing_rate, tags) VALUES
('飛露喜 特別純米', 'Hiroki Tokubetsu Junmai', '廣木酒造', '福島県', 'tokubetsu_junmai', 'standard', 'ふくよかな米の旨味と穏やかな香り。温度帯を選ばず楽しめる。', 3, 3, 4, 3, 3, 16.0, 55, ARRAY['旨味', 'ふくよか', '定番']),
('写楽 純米吟醸', 'Sharaku Junmai Ginjo', '宮泉銘醸', '福島県', 'junmai_ginjo', 'standard', 'フレッシュな果実香とジューシーな旨味。モダンな味わいの福島の人気銘柄。', 4, 4, 3, 3, 3, 16.0, 50, ARRAY['フレッシュ', 'ジューシー', 'モダン']);

-- 宮城県
INSERT INTO sake (name, name_en, brewery, region, type, price_range, description, aroma, sweetness, body, acidity, sharpness, alcohol, rice_polishing_rate, tags) VALUES
('伯楽星 純米吟醸', 'Hakurakusei Junmai Ginjo', '新澤醸造店', '宮城県', 'junmai_ginjo', 'standard', '究極の食中酒を目指す銘柄。控えめな香りと透明感のある味わい。', 2, 2, 2, 3, 5, 15.0, 55, ARRAY['食中酒', '透明感', 'キレ']);

-- 兵庫県
INSERT INTO sake (name, name_en, brewery, region, type, price_range, description, aroma, sweetness, body, acidity, sharpness, alcohol, rice_polishing_rate, tags) VALUES
('菊正宗 樽酒', 'Kiku-Masamune Taruzake', '菊正宗酒造', '兵庫県', 'honjozo', 'budget', '杉樽の香りが特徴的。燗にすると杉の香りが広がり、和食との相性抜群。', 3, 2, 4, 3, 4, 15.0, 70, ARRAY['樽酒', '燗向き', '伝統的']),
('剣菱 黒松剣菱', 'Kenbishi Kuromatsu', '剣菱酒造', '兵庫県', 'honjozo', 'budget', '500年の歴史を持つ伝統銘柄。どっしりとしたコクと旨味。', 2, 2, 5, 3, 3, 17.0, 70, ARRAY['伝統', 'コク', '重厚']);

-- 京都府
INSERT INTO sake (name, name_en, brewery, region, type, price_range, description, aroma, sweetness, body, acidity, sharpness, alcohol, rice_polishing_rate, tags) VALUES
('澪 スパークリング', 'Mio Sparkling', '宝酒造', '京都府', 'sparkling', 'budget', '低アルコールでほんのり甘い発泡日本酒。カジュアルに楽しめる。', 4, 5, 1, 3, 2, 5.0, NULL, ARRAY['スパークリング', '甘口', 'カジュアル']),
('玉乃光 純米吟醸', 'Tamanohikari Junmai Ginjo', '玉乃光酒造', '京都府', 'junmai_ginjo', 'standard', '純米酒にこだわり続ける京都の老舗。穏やかな香りとすっきりした味わい。', 3, 2, 3, 3, 4, 15.5, 60, ARRAY['京都', '老舗', 'すっきり']);

-- 広島県
INSERT INTO sake (name, name_en, brewery, region, type, price_range, description, aroma, sweetness, body, acidity, sharpness, alcohol, rice_polishing_rate, tags) VALUES
('雨後の月 純米大吟醸', 'Ugonotsuki Junmai Daiginjo', '相原酒造', '広島県', 'junmai_daiginjo', 'premium', 'エレガントな香りとシルクのような口当たり。広島を代表する銘酒。', 5, 3, 2, 3, 4, 16.0, 40, ARRAY['エレガント', '繊細', '広島']),
('賀茂鶴 大吟醸', 'Kamotsuru Daiginjo', '賀茂鶴酒造', '広島県', 'daiginjo', 'premium', '広島の名門蔵が誇る大吟醸。華やかで気品ある味わい。', 5, 3, 2, 2, 4, 16.5, 32, ARRAY['華やか', '気品', '名門']);

-- 石川県
INSERT INTO sake (name, name_en, brewery, region, type, price_range, description, aroma, sweetness, body, acidity, sharpness, alcohol, rice_polishing_rate, tags) VALUES
('手取川 純米大吟醸 本流', 'Tedorigawa Honryu', '吉田酒造店', '石川県', 'junmai_daiginjo', 'premium', '白山の伏流水で醸す。クリアでキレの良い北陸らしい味わい。', 4, 2, 2, 3, 5, 16.0, 45, ARRAY['クリア', 'キレ', '北陸']),
('天狗舞 山廃純米', 'Tengumai Yamahai Junmai', '車多酒造', '石川県', 'junmai', 'standard', '山廃仕込みによる厚みのある旨味。燗にすると更に味わいが広がる。', 2, 3, 5, 3, 3, 16.5, 60, ARRAY['山廃', '旨味', '燗向き']);

-- 長野県
INSERT INTO sake (name, name_en, brewery, region, type, price_range, description, aroma, sweetness, body, acidity, sharpness, alcohol, rice_polishing_rate, tags) VALUES
('真澄 純米吟醸 辛口生一本', 'Masumi Karakuchi', '宮坂醸造', '長野県', 'junmai_ginjo', 'standard', '信州の清冽な水で仕込む辛口。キレの良さと旨味のバランスが秀逸。', 3, 2, 3, 3, 5, 15.0, 55, ARRAY['辛口', 'キレ', '信州']),
('大信州 手の内', 'Daishinshu Tenouchi', '大信州酒造', '長野県', 'junmai_daiginjo', 'premium', 'アルプスの水と長野の米で醸す。華やかな吟醸香と上品な甘み。', 5, 3, 2, 2, 4, 16.0, 40, ARRAY['華やか', 'アルプス', '上品']);

-- 岩手県
INSERT INTO sake (name, name_en, brewery, region, type, price_range, description, aroma, sweetness, body, acidity, sharpness, alcohol, rice_polishing_rate, tags) VALUES
('南部美人 特別純米', 'Nanbu Bijin Tokubetsu Junmai', '南部美人', '岩手県', 'tokubetsu_junmai', 'standard', '柔らかく優しい味わい。食事の味を引き立てる上品な旨味。', 3, 3, 3, 2, 4, 15.5, 55, ARRAY['柔らか', '上品', '食中酒']);

-- 佐賀県
INSERT INTO sake (name, name_en, brewery, region, type, price_range, description, aroma, sweetness, body, acidity, sharpness, alcohol, rice_polishing_rate, tags) VALUES
('鍋島 純米吟醸', 'Nabeshima Junmai Ginjo', '富久千代酒造', '佐賀県', 'junmai_ginjo', 'premium', '世界が注目する九州の銘酒。ジューシーで華やかな味わい。', 4, 4, 3, 3, 3, 16.0, 50, ARRAY['九州', 'ジューシー', '世界的評価']),
('東一 純米', 'Azumaichi Junmai', '五町田酒造', '佐賀県', 'junmai', 'standard', '佐賀の米と水で造るふくよかな純米酒。温かみのある味わい。', 2, 3, 4, 2, 3, 15.0, 64, ARRAY['ふくよか', '佐賀', '温かみ']);

-- 栃木県
INSERT INTO sake (name, name_en, brewery, region, type, price_range, description, aroma, sweetness, body, acidity, sharpness, alcohol, rice_polishing_rate, tags) VALUES
('仙禽 モダン仙禽 無垢', 'Senkin Modern Muku', '仙禽', '栃木県', 'junmai', 'standard', 'ドメーヌ蔵が造るモダンな酒。甘酸っぱくフルーティーでワインのよう。', 4, 4, 2, 5, 3, 14.0, 50, ARRAY['モダン', 'ドメーヌ', 'ワイン的']);

-- 青森県
INSERT INTO sake (name, name_en, brewery, region, type, price_range, description, aroma, sweetness, body, acidity, sharpness, alcohol, rice_polishing_rate, tags) VALUES
('田酒 特別純米', 'Denshu Tokubetsu Junmai', '西田酒造店', '青森県', 'tokubetsu_junmai', 'standard', '米の旨味をしっかり感じる王道の純米酒。幅広い料理とよく合う。', 3, 3, 4, 3, 3, 15.5, 55, ARRAY['旨味', '王道', '万能']);

-- 富山県
INSERT INTO sake (name, name_en, brewery, region, type, price_range, description, aroma, sweetness, body, acidity, sharpness, alcohol, rice_polishing_rate, tags) VALUES
('満寿泉 純米大吟醸', 'Masuizumi Junmai Daiginjo', '桝田酒造店', '富山県', 'junmai_daiginjo', 'premium', '富山湾の幸に合わせて造られた美酒。上品な吟醸香と透明感。', 4, 3, 2, 3, 4, 16.0, 40, ARRAY['富山', '透明感', '魚に合う']);

-- 高知県
INSERT INTO sake (name, name_en, brewery, region, type, price_range, description, aroma, sweetness, body, acidity, sharpness, alcohol, rice_polishing_rate, tags) VALUES
('酔鯨 特別純米', 'Suigei Tokubetsu Junmai', '酔鯨酒造', '高知県', 'tokubetsu_junmai', 'standard', '高知らしい辛口でキレの良い酒。カツオのたたきとの相性は抜群。', 2, 1, 3, 4, 5, 15.0, 55, ARRAY['辛口', 'キレ', '高知']);

-- 静岡県
INSERT INTO sake (name, name_en, brewery, region, type, price_range, description, aroma, sweetness, body, acidity, sharpness, alcohol, rice_polishing_rate, tags) VALUES
('磯自慢 純米吟醸', 'Isojiman Junmai Ginjo', '磯自慢酒造', '静岡県', 'junmai_ginjo', 'premium', '静岡吟醸の代表格。メロンのような香りと透明感のある味わい。', 5, 3, 2, 3, 4, 16.0, 50, ARRAY['静岡吟醸', 'メロン香', '透明感']);

-- 岐阜県
INSERT INTO sake (name, name_en, brewery, region, type, price_range, description, aroma, sweetness, body, acidity, sharpness, alcohol, rice_polishing_rate, tags) VALUES
('醴泉 特別本醸造', 'Reisen Tokubetsu Honjozo', '玉泉堂酒造', '岐阜県', 'tokubetsu_honjozo', 'budget', '飛騨の清らかな水で醸す。軽快でキレ良く、日常の食事に最適。', 2, 2, 2, 3, 5, 15.0, 60, ARRAY['軽快', '日常酒', '飛騨']);

-- にごり酒
INSERT INTO sake (name, name_en, brewery, region, type, price_range, description, aroma, sweetness, body, acidity, sharpness, alcohol, rice_polishing_rate, tags) VALUES
('白川郷 純米にごり酒', 'Shirakawago Nigori', '三輪酒造', '岐阜県', 'nigori', 'budget', 'どぶろくの里で造られる濃厚なにごり酒。クリーミーでコクのある味わい。', 2, 4, 5, 2, 2, 14.5, 70, ARRAY['にごり', 'クリーミー', '濃厚']);

-- 生酒
INSERT INTO sake (name, name_en, brewery, region, type, price_range, description, aroma, sweetness, body, acidity, sharpness, alcohol, rice_polishing_rate, tags) VALUES
('風の森 純米大吟醸', 'Kaze no Mori Junmai Daiginjo', '油長酒造', '奈良県', 'namazake', 'standard', '全量無濾過無加水生酒。フレッシュな微発泡感と果実味豊かな味わい。', 5, 4, 2, 4, 3, 17.0, 50, ARRAY['生酒', 'フレッシュ', '微発泡']);

-- =====================
-- Pairing Rules
-- =====================
INSERT INTO pairing_rules (food_category_id, sake_type, score_modifier, reason) VALUES
-- 刺身
('sashimi', 'junmai_daiginjo', 10, '華やかな香りが白身魚の繊細な味を引き立てる'),
('sashimi', 'daiginjo', 10, 'クリアな味わいが魚の鮮度を際立たせる'),
('sashimi', 'ginjo', 8, 'すっきりした味わいが生魚とよく合う'),
('sashimi', 'junmai_ginjo', 8, '上品な旨味が刺身を引き立てる'),
('sashimi', 'nigori', -10, '濃厚な味が刺身の繊細さを消してしまう'),

-- 焼き魚
('grilled_fish', 'tokubetsu_junmai', 10, '米の旨味が焼き魚の香ばしさと調和する'),
('grilled_fish', 'junmai', 8, '穏やかな味わいが焼き魚と好相性'),
('grilled_fish', 'honjozo', 8, '軽快な飲み口が脂の乗った焼き魚に合う'),
('grilled_fish', 'tokubetsu_honjozo', 8, 'バランスの取れた味わいが焼き魚全般に合う'),

-- 煮物
('nimono', 'junmai', 10, '米の旨味が出汁の効いた煮物と溶け合う'),
('nimono', 'tokubetsu_junmai', 10, 'ふくよかな味わいが煮物の優しい味付けに寄り添う'),
('nimono', 'honjozo', 5, '軽快さが煮物の味を邪魔しない'),
('nimono', 'sparkling', -8, '発泡感が煮物の穏やかさとミスマッチ'),

-- 揚げ物
('agemono', 'ginjo', 10, 'すっきりした味わいが油をさっぱりとリセットする'),
('agemono', 'honjozo', 8, 'キレの良さが揚げ物との相性抜群'),
('agemono', 'sparkling', 8, '発泡感が口の中をリフレッシュさせる'),
('agemono', 'junmai_daiginjo', 5, '繊細な香りが揚げ物に負けることがある'),

-- 肉料理
('meat', 'junmai', 10, 'しっかりした旨味が肉の味わいに負けない'),
('meat', 'tokubetsu_junmai', 10, '厚みのある味わいが肉料理全般に合う'),
('meat', 'junmai_ginjo', 5, '旨味と香りのバランスが焼肉に合う'),
('meat', 'daiginjo', -5, '繊細な味が肉の強い味に消されてしまう'),

-- 鍋物
('nabe', 'junmai', 8, '温かい鍋と燗酒の相性は抜群'),
('nabe', 'tokubetsu_junmai', 8, '旨味が鍋の出汁と調和する'),
('nabe', 'honjozo', 8, '軽快さがいろいろな鍋に合わせやすい'),
('nabe', 'tokubetsu_honjozo', 8, 'バランスの取れた味わいが鍋全般に合う'),

-- チーズ
('cheese', 'junmai_daiginjo', 10, '華やかな香りがチーズのコクと絶妙にマッチ'),
('cheese', 'junmai_ginjo', 8, 'フルーティーな味わいがチーズと好相性'),
('cheese', 'nigori', 8, 'クリーミーな味わいがチーズと調和する'),
('cheese', 'sparkling', 5, '発泡感がチーズの油分をリフレッシュ'),

-- 和菓子
('wagashi', 'daiginjo', 10, '華やかな香りが和菓子の上品な甘さを引き立てる'),
('wagashi', 'junmai_daiginjo', 10, '繊細な味わいが和菓子に寄り添う'),
('wagashi', 'sparkling', 8, '甘めの発泡酒がデザートによく合う'),
('wagashi', 'junmai', -5, '旨味が和菓子の繊細な甘さとぶつかることがある'),

-- 中華
('chinese', 'junmai', 10, 'しっかりした味わいが中華の濃い味に対抗できる'),
('chinese', 'tokubetsu_junmai', 8, '旨味が中華料理の旨味と調和する'),
('chinese', 'honjozo', 8, 'キレの良さが油っこい中華に合う'),
('chinese', 'junmai_daiginjo', -5, '繊細な香りが中華の強い味に消される'),

-- イタリアン
('italian', 'junmai_ginjo', 10, 'フルーティーさがイタリアンのトマトやオリーブオイルと好相性'),
('italian', 'junmai_daiginjo', 8, '華やかな香りがイタリアンを引き立てる'),
('italian', 'sparkling', 8, 'スパークリングはイタリアンの前菜に最適'),
('italian', 'namazake', 8, 'フレッシュな味わいがイタリアンとマッチ');
