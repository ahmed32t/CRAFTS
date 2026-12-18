-- =============================================================================
-- CRAFTS — Safe, Non-Destructive Catalog Transformation Migration
-- =============================================================================
-- Purpose:
--   Transforms the storefront catalog from Cube Store to CRAFTS (event
--   decorations & celebration styling) WITHOUT deleting existing products,
--   categories, orders, customers, order_items, auth accounts, or RLS policies.
--
-- Safety guarantees:
--   * Old Cube Store products are marked `status = 'inactive'` (never deleted),
--     preserving referential integrity for any historical orders.
--   * Idempotent: uses fixed UUIDs + ON CONFLICT DO UPDATE so it can be run
--     safely more than once.
--   * Uses verified Pexels event decoration URLs (images.pexels.com).
--     The engineer may later upload images into Supabase Storage under
--     `product-images/crafts/<category>/` and update `image_url`.
--   * Schema-matched to existing ECOM tables:
--       categories(id, name, slug, created_at)
--       products(id, category_id, name, description, price, stock_quantity,
--                image_url, status, created_at)
-- =============================================================================

begin;

-- 1. Archive old Cube Store products (keep rows intact for order history)
update public.products
set status = 'inactive'
where id::text like '20000000-0000-4000-8000-%';

-- 2. Insert / update the 8 CRAFTS occasion categories
insert into public.categories (id, name, slug)
values
  ('30000000-0000-4000-8000-000000000001', 'Birthday Decorations',   'birthday-decorations'),
  ('30000000-0000-4000-8000-000000000002', 'Wedding Decorations',    'wedding-decorations'),
  ('30000000-0000-4000-8000-000000000003', 'Welcome Boards',         'welcome-boards'),
  ('30000000-0000-4000-8000-000000000004', 'Engagement Decorations', 'engagement-decorations'),
  ('30000000-0000-4000-8000-000000000005', 'Baby Shower',            'baby-shower'),
  ('30000000-0000-4000-8000-000000000006', 'Graduation',             'graduation'),
  ('30000000-0000-4000-8000-000000000007', 'Anniversary',            'anniversary'),
  ('30000000-0000-4000-8000-000000000008', 'Custom Decorations',     'custom-decorations')
on conflict (id) do update
set name = excluded.name,
    slug = excluded.slug;

-- 3. Insert / update 15 CRAFTS event decoration products (prices in PHP)
insert into public.products (
  id, category_id, name, description, price, stock_quantity, image_url, status
)
values
  (
    '40000000-0000-4000-8000-000000000001',
    '30000000-0000-4000-8000-000000000003',
    'Personalized Birthday Welcome Board',
    'Elegant matte ivory acrylic welcome board customized with the celebrant''s name and event date.',
    1850.00, 18,
    'https://images.pexels.com/photos/21775093/pexels-photo-21775093.jpeg?auto=compress&cs=tinysrgb&w=900',
    'active'
  ),
  (
    '40000000-0000-4000-8000-000000000002',
    '30000000-0000-4000-8000-000000000001',
    'Luxury Birthday Balloon Arch',
    'Curated organic balloon garland arch in champagne, ivory, and warm muted gold tones.',
    2490.00, 12,
    'https://images.pexels.com/photos/15068740/pexels-photo-15068740.jpeg?auto=compress&cs=tinysrgb&w=900',
    'active'
  ),
  (
    '40000000-0000-4000-8000-000000000003',
    '30000000-0000-4000-8000-000000000002',
    'Wedding Welcome Mirror Sign',
    'Full-height gilded mirror welcome sign ready for your wedding entrance and floral drapery.',
    3950.00, 8,
    'https://images.pexels.com/photos/17206082/pexels-photo-17206082.jpeg?auto=compress&cs=tinysrgb&w=900',
    'active'
  ),
  (
    '40000000-0000-4000-8000-000000000004',
    '30000000-0000-4000-8000-000000000002',
    'Elegant Wedding Entrance Sign',
    'Statement entrance arch styling paired with neutral ivory signage and soft greenery.',
    3250.00, 10,
    'https://images.pexels.com/photos/30298624/pexels-photo-30298624.jpeg?auto=compress&cs=tinysrgb&w=900',
    'active'
  ),
  (
    '40000000-0000-4000-8000-000000000005',
    '30000000-0000-4000-8000-000000000005',
    'Baby Shower Decoration Set',
    'Soft pastel balloon backdrop, themed table accents, and coordinating welcome display.',
    2750.00, 14,
    'https://images.pexels.com/photos/31972320/pexels-photo-31972320.jpeg?auto=compress&cs=tinysrgb&w=900',
    'active'
  ),
  (
    '40000000-0000-4000-8000-000000000006',
    '30000000-0000-4000-8000-000000000006',
    'Graduation Party Backdrop',
    'Celebratory milestone photo backdrop with warm gold accents and crisp modern styling.',
    2200.00, 16,
    'https://images.pexels.com/photos/32355099/pexels-photo-32355099.jpeg?auto=compress&cs=tinysrgb&w=900',
    'active'
  ),
  (
    '40000000-0000-4000-8000-000000000007',
    '30000000-0000-4000-8000-000000000001',
    'Personalized Birthday Table Setup',
    'Complete cake-and-dessert table styling set with coordinated runners, risers, and signage.',
    2890.00, 9,
    'https://images.pexels.com/photos/3905848/pexels-photo-3905848.jpeg?auto=compress&cs=tinysrgb&w=900',
    'active'
  ),
  (
    '40000000-0000-4000-8000-000000000008',
    '30000000-0000-4000-8000-000000000004',
    'Engagement Welcome Sign',
    'Romantic floral-framed welcome board designed for engagement receptions and photo corners.',
    2450.00, 11,
    'https://images.pexels.com/photos/17124308/pexels-photo-17124308.jpeg?auto=compress&cs=tinysrgb&w=900',
    'active'
  ),
  (
    '40000000-0000-4000-8000-000000000009',
    '30000000-0000-4000-8000-000000000007',
    'Anniversary Decoration Set',
    'Intimate candlelit table centerpiece kit with warm taper holders and soft floral accents.',
    2150.00, 15,
    'https://images.pexels.com/photos/37731521/pexels-photo-37731521.jpeg?auto=compress&cs=tinysrgb&w=900',
    'active'
  ),
  (
    '40000000-0000-4000-8000-000000000010',
    '30000000-0000-4000-8000-000000000003',
    'Customized Event Welcome Board',
    'Minimalist arched welcome sign suitable for birthdays, showers, dinners, and private events.',
    1950.00, 20,
    'https://images.pexels.com/photos/21775093/pexels-photo-21775093.jpeg?auto=compress&cs=tinysrgb&w=900',
    'active'
  ),
  (
    '40000000-0000-4000-8000-000000000011',
    '30000000-0000-4000-8000-000000000002',
    'Floral Wedding Table Decoration',
    'Coordinated reception centerpiece arrangement with warm candlelight and layered florals.',
    3490.00, 7,
    'https://images.pexels.com/photos/3914687/pexels-photo-3914687.jpeg?auto=compress&cs=tinysrgb&w=900',
    'active'
  ),
  (
    '40000000-0000-4000-8000-000000000012',
    '30000000-0000-4000-8000-000000000001',
    'Birthday Cake Table Backdrop',
    'Clean ivory-and-gold arch backdrop designed to frame birthday cakes and photo moments.',
    2650.00, 10,
    'https://images.pexels.com/photos/15068740/pexels-photo-15068740.jpeg?auto=compress&cs=tinysrgb&w=900',
    'active'
  ),
  (
    '40000000-0000-4000-8000-000000000013',
    '30000000-0000-4000-8000-000000000008',
    'Personalized Party Favors',
    'Curated ribbon-tied keepsake favor boxes ideal for weddings, showers, and birthdays.',
    980.00, 35,
    'https://images.pexels.com/photos/8617327/pexels-photo-8617327.jpeg?auto=compress&cs=tinysrgb&w=900',
    'active'
  ),
  (
    '40000000-0000-4000-8000-000000000014',
    '30000000-0000-4000-8000-000000000004',
    'Bridal Shower Decoration Set',
    'Soft dusty-rose and cream styling package crafted for intimate bridal showers.',
    2850.00, 9,
    'https://images.pexels.com/photos/17124308/pexels-photo-17124308.jpeg?auto=compress&cs=tinysrgb&w=900',
    'active'
  ),
  (
    '40000000-0000-4000-8000-000000000015',
    '30000000-0000-4000-8000-000000000003',
    'Luxury Event Welcome Board',
    'Premium oversized easel welcome sign with warm champagne finish for statement entrances.',
    3750.00, 6,
    'https://images.pexels.com/photos/17206082/pexels-photo-17206082.jpeg?auto=compress&cs=tinysrgb&w=900',
    'active'
  )
on conflict (id) do update
set category_id = excluded.category_id,
    name = excluded.name,
    description = excluded.description,
    price = excluded.price,
    stock_quantity = excluded.stock_quantity,
    image_url = excluded.image_url,
    status = excluded.status;

commit;

-- Verification queries (run after applying):
-- select name, slug from public.categories order by name;
-- select name, status, price, stock_quantity from public.products order by status, name;
