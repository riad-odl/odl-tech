-- 0007_rls_policies.sql
-- Comprehensive Row Level Security Policies:
-- 1) Public read for catalog, CMS, locations, approved reviews, published Q&A
-- 2) Owner-only read/write for user data (profiles, addresses, cart, wishlist, compare, orders, pc_builds, notifications)
-- 3) Admin/Staff RBAC writes

-- Enable RLS on all tables
ALTER TABLE divisions ENABLE ROW LEVEL SECURITY;
ALTER TABLE districts ENABLE ROW LEVEL SECURITY;
ALTER TABLE upazilas ENABLE ROW LEVEL SECURITY;
ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE stores ENABLE ROW LEVEL SECURITY;
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE addresses ENABLE ROW LEVEL SECURITY;
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE brands ENABLE ROW LEVEL SECURITY;
ALTER TABLE attribute_definitions ENABLE ROW LEVEL SECURITY;
ALTER TABLE category_attributes ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_specs ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_variants ENABLE ROW LEVEL SECURITY;
ALTER TABLE inventory ENABLE ROW LEVEL SECURITY;
ALTER TABLE cart_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE wishlists ENABLE ROW LEVEL SECURITY;
ALTER TABLE compare_lists ENABLE ROW LEVEL SECURITY;
ALTER TABLE coupons ENABLE ROW LEVEL SECURITY;
ALTER TABLE coupon_usages ENABLE ROW LEVEL SECURITY;
ALTER TABLE flash_sales ENABLE ROW LEVEL SECURITY;
ALTER TABLE flash_sale_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_status_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE loyalty_transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE questions_answers ENABLE ROW LEVEL SECURITY;
ALTER TABLE pc_builds ENABLE ROW LEVEL SECURITY;
ALTER TABLE pc_build_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE banners ENABLE ROW LEVEL SECURITY;
ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE pages ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE newsletter_subscribers ENABLE ROW LEVEL SECURITY;
ALTER TABLE quote_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE stock_notifications ENABLE ROW LEVEL SECURITY;

-- =============================================================================
-- PUBLIC READ TABLES (Catalog, Locations, CMS)
-- =============================================================================
CREATE POLICY "Public read divisions" ON divisions FOR SELECT USING (true);
CREATE POLICY "Public read districts" ON districts FOR SELECT USING (true);
CREATE POLICY "Public read upazilas" ON upazilas FOR SELECT USING (true);
CREATE POLICY "Public read site_settings" ON site_settings FOR SELECT USING (true);
CREATE POLICY "Public read active stores" ON stores FOR SELECT USING (is_active = TRUE OR is_staff_or_admin());

CREATE POLICY "Public read active categories" ON categories FOR SELECT USING (is_active = TRUE OR is_staff_or_admin());
CREATE POLICY "Public read active brands" ON brands FOR SELECT USING (is_active = TRUE OR is_staff_or_admin());
CREATE POLICY "Public read attribute_definitions" ON attribute_definitions FOR SELECT USING (true);
CREATE POLICY "Public read category_attributes" ON category_attributes FOR SELECT USING (true);
CREATE POLICY "Public read active products" ON products FOR SELECT USING (is_active = TRUE OR is_staff_or_admin());
CREATE POLICY "Public read product_images" ON product_images FOR SELECT USING (true);
CREATE POLICY "Public read product_specs" ON product_specs FOR SELECT USING (true);
CREATE POLICY "Public read product_variants" ON product_variants FOR SELECT USING (is_active = TRUE OR is_staff_or_admin());
CREATE POLICY "Public read inventory" ON inventory FOR SELECT USING (true);

CREATE POLICY "Public read active flash_sales" ON flash_sales FOR SELECT USING (is_active = TRUE OR is_staff_or_admin());
CREATE POLICY "Public read flash_sale_items" ON flash_sale_items FOR SELECT USING (true);
CREATE POLICY "Public read active banners" ON banners FOR SELECT USING (is_active = TRUE OR is_staff_or_admin());
CREATE POLICY "Public read published blog_posts" ON blog_posts FOR SELECT USING (is_published = TRUE OR is_staff_or_admin());
CREATE POLICY "Public read published pages" ON pages FOR SELECT USING (is_published = TRUE OR is_staff_or_admin());
CREATE POLICY "Public read active coupons" ON coupons FOR SELECT USING (is_active = TRUE OR is_staff_or_admin());

-- =============================================================================
-- ADMIN / STAFF WRITES ON CATALOG & CMS
-- =============================================================================
CREATE POLICY "Admin manage site_settings" ON site_settings FOR ALL USING (is_manager_or_admin());
CREATE POLICY "Admin manage stores" ON stores FOR ALL USING (is_manager_or_admin());
CREATE POLICY "Staff manage categories" ON categories FOR ALL USING (is_staff_or_admin());
CREATE POLICY "Staff manage brands" ON brands FOR ALL USING (is_staff_or_admin());
CREATE POLICY "Staff manage attribute_definitions" ON attribute_definitions FOR ALL USING (is_staff_or_admin());
CREATE POLICY "Staff manage category_attributes" ON category_attributes FOR ALL USING (is_staff_or_admin());
CREATE POLICY "Staff manage products" ON products FOR ALL USING (is_staff_or_admin());
CREATE POLICY "Staff manage product_images" ON product_images FOR ALL USING (is_staff_or_admin());
CREATE POLICY "Staff manage product_specs" ON product_specs FOR ALL USING (is_staff_or_admin());
CREATE POLICY "Staff manage product_variants" ON product_variants FOR ALL USING (is_staff_or_admin());
CREATE POLICY "Staff manage inventory" ON inventory FOR ALL USING (is_staff_or_admin());
CREATE POLICY "Staff manage coupons" ON coupons FOR ALL USING (is_manager_or_admin());
CREATE POLICY "Staff manage flash_sales" ON flash_sales FOR ALL USING (is_manager_or_admin());
CREATE POLICY "Staff manage flash_sale_items" ON flash_sale_items FOR ALL USING (is_manager_or_admin());
CREATE POLICY "Staff manage banners" ON banners FOR ALL USING (is_staff_or_admin());
CREATE POLICY "Staff manage blog_posts" ON blog_posts FOR ALL USING (is_staff_or_admin());
CREATE POLICY "Staff manage pages" ON pages FOR ALL USING (is_manager_or_admin());

-- =============================================================================
-- USER-OWNED DATA
-- =============================================================================
-- Profiles
CREATE POLICY "Users read own profile or staff" ON profiles
  FOR SELECT USING (auth.uid() = id OR is_staff_or_admin());
CREATE POLICY "Users update own profile" ON profiles
  FOR UPDATE USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);
CREATE POLICY "Super admin manage all profiles" ON profiles
  FOR ALL USING (is_super_admin());

-- Addresses
CREATE POLICY "Users manage own addresses" ON addresses
  FOR ALL USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Cart, Wishlist, Compare
CREATE POLICY "Users manage own cart" ON cart_items
  FOR ALL USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users manage own wishlist" ON wishlists
  FOR ALL USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users manage own compare" ON compare_lists
  FOR ALL USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

-- Orders (users read own; staff read/update all; guest orders handled via server action with service role)
CREATE POLICY "Users read own orders or staff" ON orders
  FOR SELECT USING (auth.uid() = user_id OR is_staff_or_admin());
CREATE POLICY "Staff update orders" ON orders
  FOR UPDATE USING (is_staff_or_admin());
CREATE POLICY "Authenticated users create orders" ON orders
  FOR INSERT WITH CHECK (auth.uid() = user_id OR user_id IS NULL);

CREATE POLICY "Users read own order_items or staff" ON order_items
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM orders WHERE orders.id = order_items.order_id AND (orders.user_id = auth.uid() OR is_staff_or_admin()))
  );

CREATE POLICY "Users read own order_status_history or staff" ON order_status_history
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM orders WHERE orders.id = order_status_history.order_id AND (orders.user_id = auth.uid() OR is_staff_or_admin()))
  );
CREATE POLICY "Staff insert order_status_history" ON order_status_history
  FOR INSERT WITH CHECK (is_staff_or_admin());

CREATE POLICY "Users read own payments or staff" ON payments
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM orders WHERE orders.id = payments.order_id AND (orders.user_id = auth.uid() OR is_staff_or_admin()))
  );
CREATE POLICY "Staff manage payments" ON payments FOR ALL USING (is_staff_or_admin());

CREATE POLICY "Users read own loyalty or staff" ON loyalty_transactions
  FOR SELECT USING (auth.uid() = user_id OR is_staff_or_admin());
CREATE POLICY "Admin insert loyalty" ON loyalty_transactions
  FOR INSERT WITH CHECK (is_manager_or_admin());

-- Reviews & Q&A
CREATE POLICY "Public read approved reviews" ON reviews
  FOR SELECT USING (is_approved = TRUE OR auth.uid() = user_id OR is_staff_or_admin());
CREATE POLICY "Authenticated users create reviews" ON reviews
  FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Staff manage reviews" ON reviews
  FOR ALL USING (is_staff_or_admin());

CREATE POLICY "Public read published Q&A" ON questions_answers
  FOR SELECT USING (is_published = TRUE OR auth.uid() = user_id OR is_staff_or_admin());
CREATE POLICY "Users create questions" ON questions_answers
  FOR INSERT WITH CHECK (auth.uid() = user_id OR user_id IS NULL);
CREATE POLICY "Staff manage Q&A" ON questions_answers
  FOR ALL USING (is_staff_or_admin());

-- PC Builds
CREATE POLICY "Public read public builds or owner" ON pc_builds
  FOR SELECT USING (is_public = TRUE OR auth.uid() = user_id OR is_staff_or_admin());
CREATE POLICY "Users manage own builds" ON pc_builds
  FOR ALL USING (auth.uid() = user_id OR user_id IS NULL)
  WITH CHECK (auth.uid() = user_id OR user_id IS NULL);
CREATE POLICY "Public read pc_build_items" ON pc_build_items
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM pc_builds WHERE pc_builds.id = pc_build_items.build_id AND (pc_builds.is_public = TRUE OR pc_builds.user_id = auth.uid()))
  );
CREATE POLICY "Users manage own pc_build_items" ON pc_build_items
  FOR ALL USING (
    EXISTS (SELECT 1 FROM pc_builds WHERE pc_builds.id = pc_build_items.build_id AND (pc_builds.user_id = auth.uid() OR pc_builds.user_id IS NULL))
  );

-- Notifications, Newsletter, Quotes, Stock Notifications
CREATE POLICY "Users manage own notifications" ON notifications
  FOR ALL USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Anyone subscribe newsletter" ON newsletter_subscribers
  FOR INSERT WITH CHECK (true);
CREATE POLICY "Staff read newsletter" ON newsletter_subscribers
  FOR SELECT USING (is_staff_or_admin());
CREATE POLICY "Anyone submit quote request" ON quote_requests
  FOR INSERT WITH CHECK (true);
CREATE POLICY "Users read own quotes or staff" ON quote_requests
  FOR SELECT USING (auth.uid() = user_id OR is_staff_or_admin());
CREATE POLICY "Staff manage quotes" ON quote_requests
  FOR ALL USING (is_staff_or_admin());
CREATE POLICY "Anyone subscribe stock notification" ON stock_notifications
  FOR INSERT WITH CHECK (true);
CREATE POLICY "Staff read stock notifications" ON stock_notifications
  FOR SELECT USING (is_staff_or_admin());
