-- ==============================================================================
-- PAWLY.MA - SEED DATA (DONNEES DE TEST)
-- ==============================================================================

-- Désactiver temporairement les vérifications de Foreign Keys pour insérer les faux utilisateurs
SET session_replication_role = replica;

-- 1. Création de profils de test (Ces UUIDs sont factices et ne correspondent pas à de vrais users Auth)
-- Mais ils permettent d'avoir des données pour les tests d'affichage.
INSERT INTO public.user_profiles (id, full_name, avatar_url, role)
VALUES 
  ('00000000-0000-0000-0000-000000000001', 'Modou Gueye', 'https://api.dicebear.com/7.x/avataaars/svg?seed=Modou', 'client'),
  ('00000000-0000-0000-0000-000000000002', 'Dr. Youssef Tazi', 'https://api.dicebear.com/7.x/avataaars/svg?seed=Youssef', 'professional'),
  ('00000000-0000-0000-0000-000000000003', 'Paw Spa Casa', 'https://api.dicebear.com/7.x/avataaars/svg?seed=Spa', 'professional')
ON CONFLICT DO NOTHING;

-- 2. Catégories E-commerce
INSERT INTO public.product_categories (id, name, slug)
VALUES 
  (gen_random_uuid(), 'Alimentation', 'alimentation'),
  (gen_random_uuid(), 'Jouets', 'jouets'),
  (gen_random_uuid(), 'Hygiène', 'hygiene'),
  (gen_random_uuid(), 'Accessoires', 'accessoires')
ON CONFLICT DO NOTHING;

-- 3. Produits (Liés à une catégorie)
DO $$
DECLARE
    cat_alim UUID;
    cat_jouet UUID;
    cat_hygiene UUID;
BEGIN
    SELECT id INTO cat_alim FROM public.product_categories WHERE slug = 'alimentation' LIMIT 1;
    SELECT id INTO cat_jouet FROM public.product_categories WHERE slug = 'jouets' LIMIT 1;
    SELECT id INTO cat_hygiene FROM public.product_categories WHERE slug = 'hygiene' LIMIT 1;

    INSERT INTO public.products (category_id, title, description, price, stock, images)
    VALUES 
    (cat_alim, 'Croquettes Royal Canin Maxi 15kg', 'Croquettes premium pour grands chiens.', 650.00, 45, ARRAY['https://placehold.co/400x400/png?text=Royal+Canin']),
    (cat_jouet, 'Jouet KONG Classic', 'Jouet ultra résistant pour chien.', 120.00, 150, ARRAY['https://placehold.co/400x400/png?text=KONG']),
    (cat_hygiene, 'Collier anti-puces Seresto', 'Protection longue durée.', 345.00, 0, ARRAY['https://placehold.co/400x400/png?text=Seresto'])
    ON CONFLICT DO NOTHING;
END $$;

-- 4. Profils Professionnels
INSERT INTO public.professionals (user_id, profession_type, bio, rating, verified)
VALUES 
  ('00000000-0000-0000-0000-000000000002', 'vet', 'Clinique VetCare, Casablanca.', 4.8, true),
  ('00000000-0000-0000-0000-000000000003', 'professional', 'Paw Spa, Casablanca.', 4.5, true)
ON CONFLICT DO NOTHING;

-- 5. Services proposés par les professionnels
INSERT INTO public.services (pro_id, title, description, price, duration_minutes)
VALUES
  ('00000000-0000-0000-0000-000000000002', 'Consultation Générale', 'Examen de santé complet.', 250.00, 30),
  ('00000000-0000-0000-0000-000000000002', 'Vaccination', 'Rappel de vaccin annuel.', 350.00, 15),
  ('00000000-0000-0000-0000-000000000003', 'Toilettage Complet', 'Bain, coupe, brossage et ongles.', 300.00, 60)
ON CONFLICT DO NOTHING;

-- 6. Posts (Réseau Social)
INSERT INTO public.posts (author_id, content, likes_count, comments_count)
VALUES 
  ('00000000-0000-0000-0000-000000000001', 'Premier jour avec mon nouveau chiot Simba ! Il adore déjà ses croquettes 🐶❤️', 12, 3),
  ('00000000-0000-0000-0000-000000000002', 'N''oubliez pas de vermifuger vos animaux avant l''été ! Prenez RDV à la clinique.', 45, 8)
ON CONFLICT DO NOTHING;

-- Réactiver les vérifications de Foreign Keys
SET session_replication_role = DEFAULT;

-- Seed Data Insertion Complete.
