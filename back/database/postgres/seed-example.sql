INSERT INTO users (id, name, document, cellphone, phone)
VALUES (
  '11111111-1111-4111-8111-111111111111',
  'jonas da silva',
  '12345678900',
  '+5511999999999',
  '+551133333333'
);

INSERT INTO user_social_networks (user_id, network)
VALUES
  ('11111111-1111-4111-8111-111111111111', 'tiktok'),
  ('11111111-1111-4111-8111-111111111111', 'instagram'),
  ('11111111-1111-4111-8111-111111111111', 'youtube'),
  ('11111111-1111-4111-8111-111111111111', 'linkedin');

INSERT INTO companies (id, name, bio)
VALUES
  (
    'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa',
    'Astro Foodz Creators',
    'Seja Creator da Astro Foodz. Voce vai divulgar a pimenta mais famosa do Brasil, criada pelo @cheffotto, um produto que ja virou febre e todo mundo quer provar. O que voce ganha com isso: comissao por cada venda que vier do seu conteudo, chance real de crescer junto com uma marca que esta explodindo, produto forte, validado e facil de divulgar, parceria e oportunidades constantes pra quem performa. Aqui, voce nao so posta, voce transforma sua influencia em renda e crescimento.'
  ),
  (
    'bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb',
    'Lushe Creators',
    'Bem-vindos ao Lushe Creators! Esse e o espaco exclusivo para criadores que transformam criatividade em renda. Aqui voce tera acesso a todos os nossos produtos para divulgar e conquistar comissoes elevadas acima de 20% com recorrencia, de forma simples e rapida.'
  ),
  (
    'cccccccc-cccc-4ccc-8ccc-cccccccccccc',
    'Amiguitos Partners',
    'Ola, parceiro(a)! Se voce busca um produto de alta conversao, com forte apelo emocional e em um mercado que nao para de crescer, sua busca termina aqui. Amiguitos e o suplemento para pets que esta transformando a saude e a felicidade de milhares de caes. Produto funcional em formato de biscoito, sabor frango e batata doce, pensado para pelagem brilhante, pele saudavel, menos coceira e apoio a imunidade. Mais de 2.500 pets transformados, avaliacao media 4.9/5 e garantia de 30 dias. Mercado pet em alta, publico apaixonado e chance de recompra por uso continuo.'
  ),
  (
    'dddddddd-dddd-4ddd-8ddd-dddddddddddd',
    'Vitalle Club Afiliados',
    'Grupo para criadores que querem divulgar produtos de saude, beleza e bem-estar com comunicacao leve, educativa e comercial. Nosso foco e ajudar afiliados a vender kits de cuidado diario com beneficios percebidos, ofertas claras e comissao competitiva. Use conteudos de rotina, antes e depois responsavel, depoimentos e comparativos simples. Nao prometa resultado milagroso; posicione como apoio a habitos saudaveis.'
  );

INSERT INTO company_products (
  id,
  company_id,
  name,
  category,
  sales_page_url,
  commission_percentage,
  description
)
VALUES
  (
    'a1111111-1111-4111-8111-111111111111',
    'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa',
    'Pimenta Astro Original',
    'Alimentos e condimentos',
    'https://astrofoodz.com.br/pimenta-original',
    30.00,
    'Pimenta artesanal de sabor intenso, criada para quem gosta de comida marcante, desafios gastronomicos e conteudo com reacao real em video.'
  ),
  (
    'a2222222-2222-4222-8222-222222222222',
    'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa',
    'Molho Defumado Astro',
    'Alimentos e condimentos',
    'https://astrofoodz.com.br/molho-defumado',
    30.00,
    'Molho picante com perfil defumado, ideal para hamburguer, churrasco, snacks e receitas rapidas com forte apelo visual.'
  ),
  (
    'b1111111-1111-4111-8111-111111111111',
    'bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb',
    'Femini',
    'Saude, beleza e bem-estar',
    'https://lushecosmetics.com/femini',
    30.00,
    'Suplemento feminino em frasco de 60 capsulas, posicionado para rotina de beleza, bem-estar e autocuidado.'
  ),
  (
    'b2222222-2222-4222-8222-222222222222',
    'bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb',
    'Telomeri Plus',
    'Saude, beleza e bem-estar',
    'https://telomeriplus.com',
    30.00,
    'Suplemento de beleza e longevidade percebida, com visual premium e foco em rotina de cuidado diario.'
  ),
  (
    'c1111111-1111-4111-8111-111111111111',
    'cccccccc-cccc-4ccc-8ccc-cccccccccccc',
    'Suplemento Pet Pele e Pelos Amiguitos',
    'Animais de estimacao',
    'https://amiguitos.com.br/',
    30.00,
    'Suplemento funcional para caes em formato de biscoito, com foco em pelos mais brilhantes, pele saudavel, menos coceira e apoio a imunidade.'
  ),
  (
    'c2222222-2222-4222-8222-222222222222',
    'cccccccc-cccc-4ccc-8ccc-cccccccccccc',
    'Amiguitos Snack Daily Care',
    'Animais de estimacao',
    'https://amiguitos.com.br/daily-care',
    30.00,
    'Biscoito funcional de uso diario para tutores que querem transformar o cuidado do pet em um habito simples, gostoso e recorrente.'
  ),
  (
    'd1111111-1111-4111-8111-111111111111',
    'dddddddd-dddd-4ddd-8ddd-dddddddddddd',
    'Vitalle Colageno Glow',
    'Saude, beleza e bem-estar',
    'https://vitalleclub.com/colageno-glow',
    30.00,
    'Suplemento de colageno para rotina de pele, unhas e cabelo, pensado para conteudos de autocuidado e beleza diaria.'
  ),
  (
    'd2222222-2222-4222-8222-222222222222',
    'dddddddd-dddd-4ddd-8ddd-dddddddddddd',
    'Vitalle Sleep Gummies',
    'Saude, beleza e bem-estar',
    'https://vitalleclub.com/sleep-gummies',
    25.00,
    'Gomas de apoio a rotina noturna, com comunicacao focada em ritual de descanso, bem-estar e organizacao da noite.'
  );

INSERT INTO product_offers (
  product_id,
  name,
  price,
  commission_percentage,
  commission_amount
)
VALUES
  ('a1111111-1111-4111-8111-111111111111', 'Kit 2 Pimentas Astro Original', 129.90, 30.00, 38.97),
  ('a1111111-1111-4111-8111-111111111111', 'Kit 4 Pimentas Astro Original', 219.90, 30.00, 65.97),
  ('a2222222-2222-4222-8222-222222222222', 'Combo 3 Molhos Defumados Astro', 149.90, 30.00, 44.97),
  ('a2222222-2222-4222-8222-222222222222', 'Combo Churrasco Astro 5 unidades', 239.90, 30.00, 71.97),

  ('b1111111-1111-4111-8111-111111111111', 'Pague 1 leve 2 frascos - Femini', 199.95, 30.00, 59.99),
  ('b1111111-1111-4111-8111-111111111111', 'Pague 3 leve 8 frascos - Femini', 498.72, 30.00, 149.62),
  ('b2222222-2222-4222-8222-222222222222', 'Telomeri Plus 1 Frasco Frete Gratis', 197.00, 30.00, 59.10),
  ('b2222222-2222-4222-8222-222222222222', 'Telomeri Plus 6 Frascos Frete Gratis', 591.00, 30.00, 177.30),

  ('c1111111-1111-4111-8111-111111111111', '1 Pote Suplemento Pet Pele e Pelos', 79.90, 30.00, 23.97),
  ('c1111111-1111-4111-8111-111111111111', '3 Potes Suplemento Pele e Pelos', 199.91, 30.00, 59.97),
  ('c2222222-2222-4222-8222-222222222222', '2 Potes Snack Daily Care', 149.91, 30.00, 44.97),
  ('c2222222-2222-4222-8222-222222222222', '4 Potes Snack Daily Care', 249.90, 30.00, 74.97),

  ('d1111111-1111-4111-8111-111111111111', 'Vitalle Colageno Glow 2 potes', 189.90, 30.00, 56.97),
  ('d1111111-1111-4111-8111-111111111111', 'Vitalle Colageno Glow 4 potes', 329.90, 30.00, 98.97),
  ('d2222222-2222-4222-8222-222222222222', 'Vitalle Sleep Gummies 1 pote', 119.90, 25.00, 29.98),
  ('d2222222-2222-4222-8222-222222222222', 'Vitalle Sleep Gummies 3 potes', 299.90, 25.00, 74.98);

SELECT
  '11111111-1111-4111-8111-111111111111' AS user_id,
  'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa' AS astro_company_id,
  'a1111111-1111-4111-8111-111111111111' AS astro_pimenta_product_id,
  'a2222222-2222-4222-8222-222222222222' AS astro_molho_product_id,
  'bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb' AS lushe_company_id,
  'b1111111-1111-4111-8111-111111111111' AS femini_product_id,
  'b2222222-2222-4222-8222-222222222222' AS telomeri_product_id,
  'cccccccc-cccc-4ccc-8ccc-cccccccccccc' AS amiguitos_company_id,
  'c1111111-1111-4111-8111-111111111111' AS amiguitos_pele_pelos_product_id,
  'c2222222-2222-4222-8222-222222222222' AS amiguitos_snack_product_id,
  'dddddddd-dddd-4ddd-8ddd-dddddddddddd' AS vitalle_company_id,
  'd1111111-1111-4111-8111-111111111111' AS vitalle_colageno_product_id,
  'd2222222-2222-4222-8222-222222222222' AS vitalle_sleep_product_id;
