-- ============================================================
-- 002_seed_data.sql
-- Seed data for sake-sommelier project
-- Generated from TypeScript mock data files
-- ============================================================

BEGIN;

-- ============================================================
-- sakes (10 rows)
-- ============================================================
INSERT INTO sakes (id, name, name_en, brewery, region, type, price_range, description, aroma, sweetness, body, acidity, sharpness, alcohol, rice_polishing_rate, image_url, tags, bottle_color, label_style) VALUES
('1', '獺祭 純米大吟醸 磨き三割九分', 'Dassai 39', '旭酒造', '山口県', 'junmai_daiginjo', 'premium', '山田錦を39%まで磨き上げた華やかな香りとクリアな味わい。フルーティーで飲みやすく、日本酒初心者にもおすすめ。', 5, 3, 2, 2, 4, 16, 39, NULL, ARRAY['華やか','フルーティー','初心者向け'], 'clear', 'modern'),
('2', '久保田 千寿', 'Kubota Senju', '朝日酒造', '新潟県', 'ginjo', 'standard', '綺麗ですっきりとした淡麗辛口。食中酒として幅広い料理に合う万能な一本。', 3, 2, 2, 3, 5, 15, 55, NULL, ARRAY['淡麗辛口','食中酒','定番'], 'green', 'calligraphy'),
('3', '八海山 特別本醸造', 'Hakkaisan Tokubetsu Honjozo', '八海醸造', '新潟県', 'tokubetsu_honjozo', 'standard', 'やわらかな口当たりと淡麗な味わい。冷やから燗まで幅広い温度帯で楽しめる。', 2, 2, 3, 3, 4, 15.5, 55, NULL, ARRAY['淡麗','万能','燗でも美味しい'], 'blue', 'classic'),
('4', '十四代 本丸', 'Juyondai Honmaru', '高木酒造', '山形県', 'tokubetsu_honjozo', 'luxury', '入手困難な幻の酒。上品な甘さとフルーティーな香りが特徴。', 5, 4, 3, 2, 3, 15, 55, NULL, ARRAY['希少','フルーティー','上品'], 'brown', 'calligraphy'),
('5', '黒龍 純吟', 'Kokuryu Jungin', '黒龍酒造', '福井県', 'junmai_ginjo', 'standard', '穏やかな吟醸香と上品な旨味。バランスの取れた味わいで食事を引き立てる。', 4, 3, 3, 3, 3, 15, 55, NULL, ARRAY['バランス','上品','食中酒'], 'black', 'classic'),
('6', '而今 純米吟醸 山田錦', 'Jikon Junmai Ginjo Yamadanishiki', '木屋正酒造', '三重県', 'junmai_ginjo', 'premium', 'ジューシーな旨味と爽やかな酸。ミネラル感がありクリアな後味。', 4, 4, 3, 4, 3, 16, 50, NULL, ARRAY['ジューシー','モダン','人気'], 'green', 'modern'),
('7', '新政 No.6 X-type', 'Aramasa No.6 X-type', '新政酒造', '秋田県', 'junmai', 'premium', '生酛造りによる乳酸系の爽やかな酸味。ワイン好きにもおすすめ。', 4, 3, 2, 5, 3, 14, 40, NULL, ARRAY['モダン','酸味','ワイン好き向け'], 'clear', 'minimal'),
('8', '飛露喜 特別純米', 'Hiroki Tokubetsu Junmai', '廣木酒造', '福島県', 'tokubetsu_junmai', 'standard', 'ふくよかな米の旨味と穏やかな香り。温度帯を選ばず楽しめる。', 3, 3, 4, 3, 3, 16, 55, NULL, ARRAY['旨味','ふくよか','定番'], 'brown', 'classic'),
('9', '澪 スパークリング', 'Mio Sparkling', '宝酒造', '京都府', 'sparkling', 'budget', '低アルコールでほんのり甘い発泡日本酒。カジュアルに楽しめる。', 4, 5, 1, 3, 2, 5, NULL, NULL, ARRAY['スパークリング','甘口','カジュアル'], 'blue', 'modern'),
('10', '菊正宗 樽酒', 'Kiku-Masamune Taruzake', '菊正宗酒造', '兵庫県', 'honjozo', 'budget', '杉樽の香りが特徴的。燗にすると杉の香りが広がり、和食との相性抜群。', 3, 2, 4, 3, 4, 15, 70, NULL, ARRAY['樽酒','燗向き','伝統的'], 'brown', 'calligraphy');

-- ============================================================
-- categories_large (10 rows)
-- ============================================================
INSERT INTO categories_large (id, name, icon, gradient, image_url, sort_order) VALUES
('seafood', '魚介', '魚', 'from-blue-400/20 via-cyan-300/10 to-blue-500/20', 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400&h=300&fit=crop', 0),
('meat', '肉料理', '肉', 'from-red-500/20 via-rose-400/10 to-red-600/20', 'https://images.unsplash.com/photo-1546563730-63db5650a965?w=400&h=300&fit=crop', 1),
('fried', '揚げ物', '揚', 'from-yellow-400/20 via-amber-300/10 to-orange-400/20', 'https://images.unsplash.com/photo-1593357849627-cbbc9fda6b05?w=400&h=300&fit=crop', 2),
('nabe', '鍋物', '鍋', 'from-orange-400/20 via-red-300/10 to-amber-500/20', 'https://images.unsplash.com/photo-1648977555545-4dd006e30d3f?w=400&h=300&fit=crop', 3),
('nimono', '煮物・蒸し物', '煮', 'from-amber-600/20 via-yellow-500/10 to-amber-700/20', 'https://images.unsplash.com/photo-1582271929389-5bbccafeb493?w=400&h=300&fit=crop', 4),
('washoku', '和食の一品', '和', 'from-green-500/20 via-emerald-400/10 to-teal-500/20', 'https://images.unsplash.com/photo-1563118946-9d60eae4a82d?w=400&h=300&fit=crop', 5),
('western', 'チーズ・洋食', '洋', 'from-yellow-300/20 via-amber-200/10 to-yellow-400/20', 'https://images.unsplash.com/photo-1589881210718-42da05899fe4?w=400&h=300&fit=crop', 6),
('chinese', '中華料理', '華', 'from-red-400/20 via-orange-300/10 to-yellow-400/20', 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=400&h=300&fit=crop', 7),
('dessert', '和菓子・デザート', '菓', 'from-pink-300/20 via-rose-200/10 to-purple-300/20', 'https://images.unsplash.com/photo-1541783245831-57d6fb0926d3?w=400&h=300&fit=crop', 8),
('korean', '韓国料理', '韓', 'from-red-500/20 via-orange-400/10 to-red-400/20', 'https://images.unsplash.com/photo-1583032353423-04fd96ef221c?w=400&h=300&fit=crop', 9);

-- ============================================================
-- categories_medium (39 rows)
-- ============================================================
INSERT INTO categories_medium (id, name, parent_id, sort_order) VALUES
-- 魚介 (seafood)
('sashimi', '刺身', 'seafood', 0),
('grilled_fish', '焼き魚', 'seafood', 1),
('simmered_fish', '煮魚', 'seafood', 2),
('dried_fish', '干物', 'seafood', 3),
('sushi', '寿司', 'seafood', 4),
('shellfish', '貝類', 'seafood', 5),
('crustacean', '甲殻類', 'seafood', 6),
-- 肉料理 (meat)
('beef', '牛肉', 'meat', 0),
('pork', '豚肉', 'meat', 1),
('chicken', '鶏肉', 'meat', 2),
('gibier', 'ジビエ', 'meat', 3),
-- 揚げ物 (fried)
('tempura', '天ぷら', 'fried', 0),
('fry', 'フライ', 'fried', 1),
('karaage', '唐揚げ', 'fried', 2),
-- 鍋物 (nabe)
('mizutaki', '水炊き', 'nabe', 0),
('sukiyaki', 'すき焼き', 'nabe', 1),
('oden', 'おでん', 'nabe', 2),
('shabu', 'しゃぶしゃぶ', 'nabe', 3),
('motsu_nabe', 'もつ鍋', 'nabe', 4),
-- 煮物・蒸し物 (nimono)
('nimono_general', '煮物', 'nimono', 0),
('mushimono', '蒸し物', 'nimono', 1),
('kakuni', '角煮・煮込み', 'nimono', 2),
-- 和食の一品 (washoku)
('hiyayakko', '冷奴・豆腐', 'washoku', 0),
('edamame', '枝豆・豆類', 'washoku', 1),
('tsukemono', '漬物', 'washoku', 2),
('sunomono', '酢の物', 'washoku', 3),
('yakitori', '焼き鳥', 'washoku', 4),
-- チーズ・洋食 (western)
('cheese', 'チーズ', 'western', 0),
('pasta', 'パスタ', 'western', 1),
('gratin', 'グラタン・ドリア', 'western', 2),
-- 中華料理 (chinese)
('gyoza', '餃子・点心', 'chinese', 0),
('mapo', '麻婆豆腐', 'chinese', 1),
('hoikoro', '回鍋肉・炒め物', 'chinese', 2),
('ebichili', 'エビチリ・海鮮中華', 'chinese', 3),
-- 和菓子・デザート (dessert)
('wagashi', '和菓子', 'dessert', 0),
('chocolate', 'チョコレート', 'dessert', 1),
('fruit', 'フルーツ', 'dessert', 2),
-- 韓国料理 (korean)
('kimchi', 'キムチ・漬物', 'korean', 0),
('samgyeopsal', 'サムギョプサル・焼肉', 'korean', 1),
('jijimi', 'チヂミ・チゲ', 'korean', 2);

-- ============================================================
-- dishes (89 rows)
-- ============================================================
INSERT INTO dishes (id, name, category_large, category_medium, umami, fattiness, saltiness, sweetness, sourness, spiciness, bitterness, texture, serving_temperature, cooking_method, flavor_description, image_url) VALUES
-- 魚介 > 刺身
('maguro_akami_sashimi', 'マグロ赤身の刺身', 'seafood', 'sashimi', 5, 2, 1, 1, 1, 1, 1, 'さっぱり', '冷たい', '生', '赤身特有の鉄分を含んだ濃厚な旨味と、しっとりとした食感が特徴', 'https://images.unsplash.com/photo-1579398937948-598009379315?w=400&h=300&fit=crop'),
('tai_sashimi', '鯛の刺身', 'seafood', 'sashimi', 3, 2, 1, 2, 1, 1, 1, 'さっぱり', '冷たい', '生', '上品で繊細な白身の甘みと、歯ごたえのある引き締まった食感', 'https://images.unsplash.com/photo-1534256958597-7fe685cbd745?w=400&h=300&fit=crop'),
('salmon_sashimi', 'サーモンの刺身', 'seafood', 'sashimi', 3, 4, 1, 2, 1, 1, 1, 'ねっとり', '冷たい', '生', '脂の乗ったとろけるような食感と、ほのかな甘みが口に広がる', 'https://images.unsplash.com/photo-1675870792392-116a80bd7ad6?w=400&h=300&fit=crop'),
('shimesaba', '〆鯖', 'seafood', 'sashimi', 4, 4, 3, 1, 3, 1, 1, 'さっぱり', '冷たい', '漬け', '酢で〆めた鯖の脂と酸味のバランスが絶妙。旨味が凝縮された一品', 'https://images.unsplash.com/photo-1546530785-86397501ae20?w=400&h=300&fit=crop'),
('otoro_sashimi', '大トロの刺身', 'seafood', 'sashimi', 5, 5, 1, 2, 1, 1, 1, 'ねっとり', '冷たい', '生', '口の中でとろける極上の脂と、深い旨味が一体となった至福の味わい', 'https://images.unsplash.com/photo-1638866381709-071747b518c8?w=400&h=300&fit=crop'),
-- 魚介 > 焼き魚
('buri_teriyaki', '鰤の照り焼き', 'seafood', 'grilled_fish', 4, 4, 3, 3, 1, 1, 1, 'こってり', '温かい', '焼き', '脂の乗った鰤に甘辛い照りタレが絡み、濃厚でコク深い味わい', 'https://images.unsplash.com/photo-1567745218138-668f4421a71f?w=400&h=300&fit=crop'),
('sake_shioyaki', '鮭の塩焼き', 'seafood', 'grilled_fish', 3, 3, 3, 1, 1, 1, 1, 'さっぱり', '温かい', '焼き', 'シンプルな塩焼きが鮭本来の旨味と脂を引き出す。皮のパリッとした香ばしさも魅力', 'https://images.unsplash.com/photo-1515668053008-769f3178fec3?w=400&h=300&fit=crop'),
('sanma_shioyaki', '秋刀魚の塩焼き', 'seafood', 'grilled_fish', 4, 4, 3, 1, 1, 1, 2, 'さっぱり', '熱い', '焼き', '脂の乗った秋刀魚を豪快に焼き上げた秋の味覚。内臓のほろ苦さがアクセント', 'https://images.unsplash.com/photo-1553842306-63129a9df94c?w=400&h=300&fit=crop'),
('unagi_kabayaki', '鰻の蒲焼き', 'seafood', 'grilled_fish', 5, 5, 2, 4, 1, 1, 1, 'こってり', '熱い', '焼き', 'とろける脂と甘辛いタレが絡み合う、日本を代表する贅沢な味わい', 'https://images.unsplash.com/photo-1649687040567-d8e8f83def28?w=400&h=300&fit=crop'),
-- 魚介 > 煮魚
('kinme_nitsuke', '金目鯛の煮付け', 'seafood', 'simmered_fish', 4, 3, 3, 3, 1, 1, 1, 'ねっとり', '温かい', '煮', '甘辛い煮汁が染み込んだ金目鯛。身はふっくら、皮はとろとろの上品な味わい', 'https://images.unsplash.com/photo-1680180226111-61202fef979c?w=400&h=300&fit=crop'),
('saba_misoni', '鯖の味噌煮', 'seafood', 'simmered_fish', 5, 4, 3, 3, 1, 1, 1, 'こってり', '温かい', '煮', '味噌のコクと鯖の旨味が溶け合う、ご飯にもお酒にも最高の一品', 'https://images.unsplash.com/photo-1514193454109-efeaac04bb23?w=400&h=300&fit=crop'),
-- 魚介 > 干物
('aji_himono', '鯵の干物', 'seafood', 'dried_fish', 4, 3, 4, 1, 1, 1, 1, 'さっぱり', '温かい', '焼き', '天日干しで旨味が凝縮された鯵。香ばしく焼き上げた塩気が酒を呼ぶ', 'https://images.unsplash.com/photo-1553842306-63129a9df94c?w=400&h=300&fit=crop'),
('hokke_himono', 'ほっけの干物', 'seafood', 'dried_fish', 4, 4, 3, 1, 1, 1, 1, 'さっぱり', '温かい', '焼き', '肉厚のほっけをじっくり焼いた北海道の味。脂と旨味のバランスが絶品', 'https://images.unsplash.com/photo-1515668053008-769f3178fec3?w=400&h=300&fit=crop'),
-- 魚介 > 寿司
('nigiri_moriawase', '握り寿司盛り合わせ', 'seafood', 'sushi', 4, 3, 2, 2, 2, 1, 1, 'さっぱり', '常温', '生', '新鮮なネタとシャリの調和。酢飯の酸味がネタの旨味を引き立てる', 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400&h=300&fit=crop'),
('ikura_sushi', 'いくらの軍艦', 'seafood', 'sushi', 5, 4, 3, 1, 1, 1, 1, 'ぷりぷり', '冷たい', '生', 'プチプチと弾ける食感と、海の旨味が口いっぱいに広がる贅沢な味', 'https://images.unsplash.com/photo-1611143669185-af224c5e3252?w=400&h=300&fit=crop'),
-- 魚介 > 貝類
('hotate_sashimi', '帆立の刺身', 'seafood', 'shellfish', 4, 2, 1, 3, 1, 1, 1, 'ぷりぷり', '冷たい', '生', '肉厚の帆立が持つ自然な甘みと、プリッとした弾力のある食感', 'https://images.unsplash.com/photo-1554043592-e57c36970e01?w=400&h=300&fit=crop'),
('sazae_tsuboyaki', 'サザエの壺焼き', 'seafood', 'shellfish', 4, 2, 3, 1, 1, 1, 2, 'ぷりぷり', '熱い', '焼き', '磯の香りが凝縮されたサザエ。肝のほろ苦さが大人の味わい', 'https://images.unsplash.com/photo-1675870791718-a12568cfef43?w=400&h=300&fit=crop'),
-- 魚介 > 甲殻類
('ebi_sashimi', '甘エビの刺身', 'seafood', 'crustacean', 3, 2, 1, 4, 1, 1, 1, 'ぷりぷり', '冷たい', '生', 'とろりとした甘みと、エビ特有のプリッとした食感が楽しい', 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=400&h=300&fit=crop'),
('kani_yude', '茹でズワイガニ', 'seafood', 'crustacean', 4, 2, 2, 3, 1, 1, 1, 'ぷりぷり', '温かい', '煮', '繊細な蟹の甘みと上品な旨味。冬の贅沢な味覚の代表格', 'https://images.unsplash.com/photo-1559602580-78f1ba809b92?w=400&h=300&fit=crop'),
-- 肉料理 > 牛肉
('sukiyaki', 'すき焼き', 'meat', 'beef', 5, 5, 3, 4, 1, 1, 1, 'こってり', '熱い', '煮', '甘辛い割り下で煮た霜降り牛肉。溶き卵との相性が抜群の日本の贅沢鍋', 'https://images.unsplash.com/photo-1648977555545-4dd006e30d3f?w=400&h=300&fit=crop'),
('wagyu_steak', '和牛ステーキ', 'meat', 'beef', 5, 5, 2, 2, 1, 1, 1, 'こってり', '熱い', '焼き', 'サシの入った和牛の甘い脂と、肉本来の深い旨味が口の中で溶け合う', 'https://images.unsplash.com/photo-1546563730-63db5650a965?w=400&h=300&fit=crop'),
('gyu_shabu', '牛しゃぶ', 'meat', 'beef', 4, 3, 1, 2, 2, 1, 1, 'さっぱり', '温かい', '煮', 'さっと湯にくぐらせた牛肉を、ポン酢やゴマダレで。さっぱりと肉の旨味を楽しむ', 'https://images.unsplash.com/photo-1614104030967-5ca61a54247b?w=400&h=300&fit=crop'),
('gyusuji_nikomi', '牛すじ煮込み', 'meat', 'beef', 5, 4, 3, 2, 1, 1, 1, 'ねっとり', '熱い', '煮', 'じっくり煮込んでトロトロになった牛すじ。コラーゲンたっぷりの旨味が染み出す', 'https://images.unsplash.com/photo-1590579670545-bfbb5b038f86?w=400&h=300&fit=crop'),
-- 肉料理 > 豚肉
('tonkatsu', 'とんかつ', 'meat', 'pork', 3, 4, 2, 2, 1, 1, 1, 'サクサク', '熱い', '揚げ', 'サクサクの衣の中にジューシーな豚肉。ソースとの組み合わせが定番', 'https://images.unsplash.com/photo-1625189657980-b419b768b0f6?w=400&h=300&fit=crop'),
('buta_kakuni', '豚の角煮', 'meat', 'pork', 5, 5, 3, 3, 1, 1, 1, 'ねっとり', '熱い', '煮', 'とろとろに煮込まれた豚バラ。脂の甘みと醤油の旨味が一体となった絶品', 'https://images.unsplash.com/photo-1582538884036-d885ac6e3913?w=400&h=300&fit=crop'),
('butabara_shogayaki', '豚バラの生姜焼き', 'meat', 'pork', 4, 4, 3, 2, 1, 2, 1, 'こってり', '熱い', '焼き', '生姜の香りが食欲をそそる。甘辛いタレと豚の脂が最高に合う定番おかず', 'https://images.unsplash.com/photo-1567745218138-668f4421a71f?w=400&h=300&fit=crop'),
-- 肉料理 > 鶏肉
('oyakodon', '親子丼', 'meat', 'chicken', 4, 3, 3, 3, 1, 1, 1, 'ふわふわ', '熱い', '煮', '出汁で煮た鶏肉をふわとろ卵でとじた、優しくもコク深い味わい', 'https://images.unsplash.com/photo-1682566509568-ded8649b26bb?w=400&h=300&fit=crop'),
('tori_nanban', 'チキン南蛮', 'meat', 'chicken', 3, 4, 2, 3, 3, 1, 1, 'サクサク', '温かい', '揚げ', '揚げた鶏肉を甘酢に浸し、タルタルソースを添えた甘酸っぱい宮崎名物', 'https://images.unsplash.com/photo-1580442151529-343f2f6e0e27?w=400&h=300&fit=crop'),
('mizutaki_chicken', '鶏の水炊き', 'meat', 'chicken', 4, 3, 1, 1, 1, 1, 1, 'さっぱり', '熱い', '煮', '鶏ガラスープの白濁したスープに、ぷりぷりの鶏肉。ポン酢であっさりと', 'https://images.unsplash.com/photo-1708597523963-40b30f846281?w=400&h=300&fit=crop'),
-- 肉料理 > ジビエ
('shika_roast', '鹿肉のロースト', 'meat', 'gibier', 5, 2, 2, 1, 1, 1, 1, 'さっぱり', '温かい', '焼き', '赤身の深い旨味と野性的な風味。脂が少なくヘルシーながら味わい豊か', 'https://images.unsplash.com/photo-1570481060336-9c82d078588e?w=400&h=300&fit=crop'),
('botan_nabe', '牡丹鍋（猪肉）', 'meat', 'gibier', 5, 4, 2, 2, 1, 1, 1, 'こってり', '熱い', '煮', '猪肉の力強い旨味と甘い脂。味噌仕立ての鍋で身体の芯から温まる', 'https://images.unsplash.com/photo-1552751816-ad0c4181aa9f?w=400&h=300&fit=crop'),
-- 揚げ物 > 天ぷら
('ebi_tempura', '海老の天ぷら', 'fried', 'tempura', 3, 3, 1, 3, 1, 1, 1, 'サクサク', '熱い', '揚げ', 'プリプリの海老をサクッと揚げた天ぷらの王道。天つゆや塩で楽しむ', 'https://images.unsplash.com/photo-1593357849627-cbbc9fda6b05?w=400&h=300&fit=crop'),
('yasai_tempura', '季節野菜の天ぷら', 'fried', 'tempura', 2, 2, 1, 3, 1, 1, 1, 'サクサク', '熱い', '揚げ', '季節の野菜の甘みを、薄い衣が引き立てる。素材の味が主役の天ぷら', 'https://images.unsplash.com/photo-1570078362689-c57c33cca104?w=400&h=300&fit=crop'),
('anago_tempura', '穴子の天ぷら', 'fried', 'tempura', 4, 3, 1, 2, 1, 1, 1, 'ふわふわ', '熱い', '揚げ', 'ふわっとした穴子の身を軽い衣で包んだ贅沢な天ぷら。塩で味わいたい', 'https://images.unsplash.com/photo-1593357871477-00fd350cc0f8?w=400&h=300&fit=crop'),
-- 揚げ物 > フライ
('kaki_fry', '牡蠣フライ', 'fried', 'fry', 5, 3, 2, 2, 1, 1, 1, 'サクサク', '熱い', '揚げ', 'サクッとした衣の中にクリーミーな牡蠣。海のミルクと呼ばれる濃厚な旨味', 'https://images.unsplash.com/photo-1611077855004-cc0614011bd8?w=400&h=300&fit=crop'),
('aji_fry', '鯵フライ', 'fried', 'fry', 3, 3, 2, 1, 1, 1, 1, 'サクサク', '熱い', '揚げ', '肉厚の鯵をカラッと揚げた庶民の味。ソースにも醤油にも合う万能選手', 'https://images.unsplash.com/photo-1592918282092-3645d2f3f4bf?w=400&h=300&fit=crop'),
('ebi_fry', 'エビフライ', 'fried', 'fry', 3, 3, 2, 3, 1, 1, 1, 'サクサク', '熱い', '揚げ', 'サクサクの衣にプリプリの海老。タルタルソースとの組み合わせが人気', 'https://images.unsplash.com/photo-1600019229369-ef34b8700b3f?w=400&h=300&fit=crop'),
-- 揚げ物 > 唐揚げ
('tori_karaage', '鶏の唐揚げ', 'fried', 'karaage', 4, 4, 3, 1, 1, 1, 1, 'サクサク', '熱い', '揚げ', 'ジューシーな鶏もも肉に生姜醤油の下味。ビールにも日本酒にも最高のつまみ', 'https://images.unsplash.com/photo-1612382282721-c82e5360111b?w=400&h=300&fit=crop'),
('tatsutaage', '竜田揚げ', 'fried', 'karaage', 4, 3, 3, 1, 1, 2, 1, 'サクサク', '熱い', '揚げ', '片栗粉で揚げたカリッとした食感と、生姜醤油の風味が食欲をそそる', 'https://images.unsplash.com/photo-1705359573945-bcf2d0b70b0b?w=400&h=300&fit=crop'),
-- 鍋物 > 水炊き
('hakata_mizutaki', '博多水炊き', 'nabe', 'mizutaki', 4, 3, 1, 1, 1, 1, 1, 'さっぱり', '熱い', '煮', 'じっくり炊き出した白濁スープの深い旨味。ポン酢でさっぱりといただく博多の味', 'https://images.unsplash.com/photo-1708597523963-40b30f846281?w=400&h=300&fit=crop'),
-- 鍋物 > すき焼き
('kanto_sukiyaki', '関東風すき焼き', 'nabe', 'sukiyaki', 5, 5, 3, 4, 1, 1, 1, 'こってり', '熱い', '煮', '割り下で煮込んだ牛肉と野菜。甘辛い味付けと溶き卵のまろやかさが魅力', 'https://images.unsplash.com/photo-1669530538946-8f594e0d6e46?w=400&h=300&fit=crop'),
-- 鍋物 > おでん
('oden', 'おでん', 'nabe', 'oden', 4, 2, 3, 2, 1, 1, 1, 'ほくほく', '熱い', '煮', '出汁がしっかり染み込んだ大根や卵。冬の定番、優しい味わいが心も温める', 'https://images.unsplash.com/photo-1665484575539-7c6147b348fa?w=400&h=300&fit=crop'),
-- 鍋物 > しゃぶしゃぶ
('buta_shabu', '豚しゃぶ', 'nabe', 'shabu', 3, 3, 1, 2, 2, 1, 1, 'さっぱり', '温かい', '煮', '薄切り豚肉をさっと湯通し。ポン酢やゴマダレでさっぱりと楽しむ', 'https://images.unsplash.com/photo-1614104030967-5ca61a54247b?w=400&h=300&fit=crop'),
-- 鍋物 > もつ鍋
('motsu_nabe', 'もつ鍋', 'nabe', 'motsu_nabe', 5, 4, 3, 2, 1, 2, 1, 'ぷりぷり', '熱い', '煮', 'プリプリのもつと野菜をニンニク醤油で煮込む博多の名物。コラーゲンたっぷり', 'https://images.unsplash.com/photo-1593357897684-3464383fe8f3?w=400&h=300&fit=crop'),
-- 煮物・蒸し物 > 煮物
('chikuzenni', '筑前煮', 'nimono', 'nimono_general', 4, 2, 3, 3, 1, 1, 1, 'ほくほく', '温かい', '煮', '根菜と鶏肉を甘辛く煮た家庭の味。出汁と醤油の優しい旨味が染みわたる', 'https://images.unsplash.com/photo-1582271929389-5bbccafeb493?w=400&h=300&fit=crop'),
('nikujaga', '肉じゃが', 'nimono', 'nimono_general', 4, 3, 3, 3, 1, 1, 1, 'ほくほく', '温かい', '煮', 'ほくほくのじゃがいもに牛肉の旨味と甘辛い煮汁が染みた、日本のおふくろの味', 'https://images.unsplash.com/photo-1582271929389-5bbccafeb493?w=400&h=300&fit=crop'),
('kabocha_nimono', 'かぼちゃの煮物', 'nimono', 'nimono_general', 2, 1, 2, 4, 1, 1, 1, 'ほくほく', '温かい', '煮', 'ほっこり甘いかぼちゃを薄味の出汁で。素材の甘さが引き立つ素朴な味わい', 'https://images.unsplash.com/photo-1582271929389-5bbccafeb493?w=400&h=300&fit=crop'),
-- 煮物・蒸し物 > 蒸し物
('chawanmushi', '茶碗蒸し', 'nimono', 'mushimono', 4, 2, 2, 2, 1, 1, 1, 'ふわふわ', '温かい', '蒸し', '滑らかな卵生地に出汁の旨味が凝縮。海老や銀杏が入った上品な蒸し物', 'https://images.unsplash.com/photo-1610393069309-2607fcf74146?w=400&h=300&fit=crop'),
('kabura_mushi', 'かぶら蒸し', 'nimono', 'mushimono', 3, 1, 2, 3, 1, 1, 1, 'ふわふわ', '温かい', '蒸し', 'すりおろしたかぶを白身魚にのせて蒸した京料理。ふんわり上品な冬の味', 'https://images.unsplash.com/photo-1610393069309-2607fcf74146?w=400&h=300&fit=crop'),
-- 煮物・蒸し物 > 角煮・煮込み
('buta_kakuni_2', '豚の角煮', 'nimono', 'kakuni', 5, 5, 3, 3, 1, 1, 1, 'ねっとり', '熱い', '煮', '長時間煮込んだ豚バラが口の中でほどける。甘辛い煮汁と脂の甘みが絶品', 'https://images.unsplash.com/photo-1582538884036-d885ac6e3913?w=400&h=300&fit=crop'),
('beef_stew', 'ビーフシチュー', 'nimono', 'kakuni', 5, 4, 3, 2, 2, 1, 1, 'こってり', '熱い', '煮', 'とろける牛肉と濃厚なデミグラスソース。ワインとの相性が有名だが日本酒も合う', 'https://images.unsplash.com/photo-1590579670545-bfbb5b038f86?w=400&h=300&fit=crop'),
-- 和食の一品 > 冷奴・豆腐
('hiyayakko', '冷奴', 'washoku', 'hiyayakko', 2, 1, 2, 2, 1, 1, 1, 'さっぱり', '冷たい', '生', '絹ごし豆腐の繊細な甘みを、薬味と醤油でシンプルに味わう夏の定番', 'https://images.unsplash.com/photo-1681747941744-998d09f899fb?w=400&h=300&fit=crop'),
('agedashi_tofu', '揚げ出し豆腐', 'washoku', 'hiyayakko', 3, 3, 3, 2, 1, 1, 1, 'ふわふわ', '熱い', '揚げ', 'カリッと揚げた豆腐に温かい出汁をかけた。外はカリッ、中はトロッの食感が魅力', 'https://images.unsplash.com/photo-1696857674589-a027d73f78e0?w=400&h=300&fit=crop'),
-- 和食の一品 > 枝豆・豆類
('edamame', '枝豆', 'washoku', 'edamame', 2, 1, 2, 3, 1, 1, 1, 'ほくほく', '常温', '煮', '塩茹でした枝豆の素朴な甘み。お酒のお供の大定番', 'https://images.unsplash.com/photo-1563898655817-170c8a11efdf?w=400&h=300&fit=crop'),
-- 和食の一品 > 漬物
('nukazuke', 'ぬか漬け盛り合わせ', 'washoku', 'tsukemono', 3, 1, 4, 1, 3, 1, 1, 'さっぱり', '冷たい', '漬け', '乳酸発酵の酸味と塩気が効いた手作りぬか漬け。日本酒との相性は言わずもがな', 'https://images.unsplash.com/photo-1563612116625-3012372fccce?w=400&h=300&fit=crop'),
('takuan', 'たくあん', 'washoku', 'tsukemono', 2, 1, 3, 2, 2, 1, 1, 'サクサク', '冷たい', '漬け', 'パリパリの食感と程よい塩気・甘み。日本の漬物の代名詞', 'https://images.unsplash.com/photo-1563612116625-3012372fccce?w=400&h=300&fit=crop'),
-- 和食の一品 > 酢の物
('tako_sunomono', 'タコの酢の物', 'washoku', 'sunomono', 3, 1, 2, 2, 4, 1, 1, 'ぷりぷり', '冷たい', '漬け', 'プリプリのタコをきゅうりと三杯酢で和えた爽やかな前菜', 'https://images.unsplash.com/photo-1579398937948-598009379315?w=400&h=300&fit=crop'),
-- 和食の一品 > 焼き鳥
('yakitori_tare', '焼き鳥（タレ）', 'washoku', 'yakitori', 4, 3, 3, 3, 1, 1, 1, 'こってり', '熱い', '焼き', '甘辛いタレを何度も塗りながら焼き上げた、居酒屋の定番。香ばしい香りが食欲をそそる', 'https://images.unsplash.com/photo-1708597525178-6c302364f37c?w=400&h=300&fit=crop'),
('yakitori_shio', '焼き鳥（塩）', 'washoku', 'yakitori', 4, 3, 3, 1, 1, 1, 1, 'さっぱり', '熱い', '焼き', 'シンプルな塩で鶏肉の旨味を引き出す。素材の味がストレートに楽しめる', 'https://images.unsplash.com/photo-1665484575539-7c6147b348fa?w=400&h=300&fit=crop'),
('negima', 'ねぎま', 'washoku', 'yakitori', 4, 3, 3, 2, 1, 1, 1, 'こってり', '熱い', '焼き', '鶏もも肉と長ネギの交互串。ネギの甘みと鶏の旨味の組み合わせが絶妙', 'https://images.unsplash.com/photo-1596815390511-58869bc64193?w=400&h=300&fit=crop'),
-- チーズ・洋食 > チーズ
('camembert', 'カマンベールチーズ', 'western', 'cheese', 4, 4, 2, 2, 1, 1, 1, 'ねっとり', '常温', '生', 'クリーミーでまろやかな味わい。白カビの上品な風味が日本酒と意外な好相性', 'https://images.unsplash.com/photo-1589881210718-42da05899fe4?w=400&h=300&fit=crop'),
('gorgonzola', 'ゴルゴンゾーラ', 'western', 'cheese', 4, 4, 4, 1, 1, 1, 2, 'ねっとり', '常温', '生', 'ブルーチーズの刺激的な風味と塩気。蜂蜜を添えると甘辛のコントラストが楽しい', 'https://images.unsplash.com/photo-1567496295302-b8dbcd2913b6?w=400&h=300&fit=crop'),
('cream_cheese', 'クリームチーズ', 'western', 'cheese', 2, 4, 1, 2, 2, 1, 1, 'ねっとり', '冷たい', '生', 'なめらかで穏やかな味わい。醤油を少し垂らすと日本酒のつまみに変身する', 'https://images.unsplash.com/photo-1517093602195-b40af9688b46?w=400&h=300&fit=crop'),
-- チーズ・洋食 > パスタ
('peperoncino', 'ペペロンチーノ', 'western', 'pasta', 2, 3, 3, 1, 1, 3, 1, 'さっぱり', '熱い', '炒め', 'ニンニクと唐辛子のシンプルな旨味。オリーブオイルの風味が効いた定番パスタ', 'https://images.unsplash.com/photo-1563791136187-40150b71f6f5?w=400&h=300&fit=crop'),
('carbonara', 'カルボナーラ', 'western', 'pasta', 4, 5, 3, 1, 1, 1, 1, 'こってり', '熱い', '炒め', '卵とチーズとベーコンが絡んだ濃厚クリーミーなパスタ', 'https://images.unsplash.com/photo-1612548041504-659189a63246?w=400&h=300&fit=crop'),
('vongole', 'ボンゴレビアンコ', 'western', 'pasta', 4, 3, 3, 1, 1, 1, 1, 'さっぱり', '熱い', '炒め', 'アサリの旨味が溶け出した白ワイン風味のパスタ。海の香りが口いっぱいに', 'https://images.unsplash.com/photo-1591100063277-22df3021c611?w=400&h=300&fit=crop'),
-- チーズ・洋食 > グラタン
('gratin', 'マカロニグラタン', 'western', 'gratin', 3, 5, 3, 2, 1, 1, 1, 'こってり', '熱い', '焼き', 'ホワイトソースととろけるチーズの濃厚な味。焦げ目の香ばしさがたまらない', 'https://images.unsplash.com/photo-1609167670511-0a700216013e?w=400&h=300&fit=crop'),
-- 中華料理 > 餃子・点心
('yaki_gyoza', '焼き餃子', 'chinese', 'gyoza', 4, 4, 3, 1, 1, 1, 1, 'サクサク', '熱い', '焼き', 'パリッとした羽根と、肉汁あふれるジューシーな中身。酢醤油とラー油で', 'https://images.unsplash.com/photo-1589047133481-02b4a5327d89?w=400&h=300&fit=crop'),
('sui_gyoza', '水餃子', 'chinese', 'gyoza', 4, 3, 2, 1, 1, 1, 1, 'もちもち', '熱い', '煮', 'もちもちの皮に包まれた肉餡の旨味。つるっとした食感が楽しい', 'https://images.unsplash.com/photo-1602273660127-a0000560a4c1?w=400&h=300&fit=crop'),
('shumai', '焼売', 'chinese', 'gyoza', 4, 3, 2, 2, 1, 1, 1, 'ふわふわ', '熱い', '蒸し', '蒸したての熱々。豚肉と海老の旨味が詰まった点心の定番', 'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=400&h=300&fit=crop'),
-- 中華料理 > 麻婆豆腐
('mapo_tofu', '麻婆豆腐', 'chinese', 'mapo', 4, 3, 3, 1, 1, 5, 1, 'こってり', '熱い', '炒め', '花椒の痺れと唐辛子の辛さが特徴。豆板醤の旨味が豆腐に染み込んだ四川の名作', 'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=400&h=300&fit=crop'),
('mapo_mild', '麻婆豆腐（甘口）', 'chinese', 'mapo', 4, 3, 3, 2, 1, 2, 1, 'こってり', '熱い', '炒め', '辛さ控えめの家庭的な麻婆豆腐。コク深い味噌の旨味が前面に出た食べやすい味', 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&h=300&fit=crop'),
-- 中華料理 > 回鍋肉・炒め物
('hoikoro', '回鍋肉', 'chinese', 'hoikoro', 4, 4, 4, 2, 1, 3, 1, 'こってり', '熱い', '炒め', '豚肉とキャベツを甜麺醤と豆板醤で炒めた。ピリ辛で白ごはんが進む中華の定番', 'https://images.unsplash.com/photo-1580822184713-fc5400e7fe10?w=400&h=300&fit=crop'),
('chinjao_rosu', '青椒肉絲', 'chinese', 'hoikoro', 3, 3, 3, 1, 1, 1, 1, 'サクサク', '熱い', '炒め', '細切り牛肉とピーマン・タケノコをオイスターソースで炒めた。シャキシャキ食感が特徴', 'https://images.unsplash.com/photo-1606787366850-de6330128bfc?w=400&h=300&fit=crop'),
-- 中華料理 > エビチリ・海鮮中華
('ebi_chili', 'エビチリ', 'chinese', 'ebichili', 3, 3, 3, 3, 1, 3, 1, 'ぷりぷり', '熱い', '炒め', 'プリプリの海老を甘辛いチリソースで絡めた。ご飯にもお酒にも合う人気メニュー', 'https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62?w=400&h=300&fit=crop'),
('happosai', '八宝菜', 'chinese', 'ebichili', 4, 3, 3, 1, 1, 1, 1, 'サクサク', '熱い', '炒め', '海鮮と野菜をとろみのある餡で仕上げた具沢山な一品。バランスの良い味わい', 'https://images.unsplash.com/photo-1559737558-2f5a35f4523b?w=400&h=300&fit=crop'),
-- 和菓子・デザート > 和菓子
('yokan', '羊羹', 'dessert', 'wagashi', 1, 1, 1, 5, 1, 1, 1, 'ねっとり', '常温', '煮', '小豆の風味が凝縮された上品な甘さ。なめらかでしっとりとした食感', 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400&h=300&fit=crop'),
('daifuku', '大福', 'dessert', 'wagashi', 1, 1, 1, 5, 1, 1, 1, 'もちもち', '常温', '蒸し', 'もちもちの餅生地に包まれたあんこの甘さ。日本を代表する和菓子', 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400&h=300&fit=crop'),
('matcha_sweets', '抹茶スイーツ', 'dessert', 'wagashi', 2, 2, 1, 4, 1, 1, 3, 'ねっとり', '冷たい', '生', '抹茶のほろ苦さと上品な甘みのハーモニー。クリームとの組み合わせが人気', 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=400&h=300&fit=crop'),
-- 和菓子・デザート > チョコレート
('dark_chocolate', 'ダークチョコレート', 'dessert', 'chocolate', 2, 3, 1, 3, 1, 1, 4, 'ねっとり', '常温', '生', 'カカオの力強い苦味と深いコク。上質なダークチョコは日本酒との新しいペアリング', 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400&h=300&fit=crop'),
('nama_chocolate', '生チョコレート', 'dessert', 'chocolate', 2, 4, 1, 4, 1, 1, 2, 'ねっとり', '冷たい', '生', '口の中でとろける濃厚な味わい。クリームのまろやかさとカカオの風味が融合', 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400&h=300&fit=crop'),
-- 和菓子・デザート > フルーツ
('ichigo', 'いちご', 'dessert', 'fruit', 1, 1, 1, 4, 3, 1, 1, 'さっぱり', '冷たい', '生', '甘酸っぱいジューシーな味わい。スパークリング日本酒との相性が抜群', 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400&h=300&fit=crop'),
-- 韓国料理 > キムチ・漬物
('hakusai_kimchi', '白菜キムチ', 'korean', 'kimchi', 4, 1, 4, 1, 3, 4, 1, 'サクサク', '冷たい', '漬け', '乳酸発酵の旨味・酸味と唐辛子の辛さが一体となった韓国の代表的漬物', 'https://images.unsplash.com/photo-1590301157890-4810ed352733?w=400&h=300&fit=crop'),
('kakuteki', 'カクテキ（大根キムチ）', 'korean', 'kimchi', 3, 1, 3, 2, 2, 3, 1, 'サクサク', '冷たい', '漬け', '角切り大根のポリポリした食感と、程よい辛さ・甘みのバランスが楽しい', 'https://images.unsplash.com/photo-1590301157890-4810ed352733?w=400&h=300&fit=crop'),
-- 韓国料理 > サムギョプサル・焼肉
('samgyeopsal', 'サムギョプサル', 'korean', 'samgyeopsal', 4, 5, 2, 1, 1, 2, 1, 'こってり', '熱い', '焼き', '分厚い豚バラを豪快に焼いて、サンチュとキムチで巻いて食べる韓国式焼肉', 'https://images.unsplash.com/photo-1590301157890-4810ed352733?w=400&h=300&fit=crop'),
('yakiniku_kalbi', 'カルビ焼肉', 'korean', 'samgyeopsal', 5, 5, 3, 3, 1, 1, 1, 'こってり', '熱い', '焼き', '甘辛いタレに漬けた牛カルビを炭火で焼く。脂の甘みとタレの旨味が最高', 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400&h=300&fit=crop'),
-- 韓国料理 > チヂミ・チゲ
('jijimi', '海鮮チヂミ', 'korean', 'jijimi', 4, 3, 3, 1, 1, 1, 1, 'サクサク', '熱い', '焼き', '外はカリッ中はモチッ。イカやエビなど海鮮の旨味がたっぷり詰まった韓国風お好み焼き', 'https://images.unsplash.com/photo-1590301157890-4810ed352733?w=400&h=300&fit=crop'),
('kimchi_jjigae', 'キムチチゲ', 'korean', 'jijimi', 5, 3, 4, 1, 2, 5, 1, 'こってり', '熱い', '煮', '熟成キムチと豚肉を煮込んだ旨辛スープ。身体の芯から温まる冬の定番鍋', 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=300&fit=crop'),
('sundubu', 'スンドゥブチゲ', 'korean', 'jijimi', 4, 3, 3, 1, 1, 4, 1, 'ふわふわ', '熱い', '煮', 'ふるふるの純豆腐を旨辛スープで煮込んだ。最後に落とす卵がまろやかさをプラス', 'https://images.unsplash.com/photo-1534604973900-c43ab4c2e0ab?w=400&h=300&fit=crop');

-- ============================================================
-- food_categories (10 rows)
-- ============================================================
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

COMMIT;
