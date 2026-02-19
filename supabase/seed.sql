-- ╔══════════════════════════════════════╗
-- ║   Seed Data for TechPulse            ║
-- ╚══════════════════════════════════════╝

-- Categories
INSERT INTO categories (name, slug, description, icon, color, sort_order) VALUES
  ('اخبار تکنولوژی', 'news', 'آخرین اخبار دنیای فناوری', '📰', '#00d2ff', 0),
  ('هوش مصنوعی', 'ai', 'مقالات و اخبار حوزه هوش مصنوعی', '🤖', '#7b2ff7', 1),
  ('سخت‌افزار', 'hardware', 'اخبار و معرفی سخت‌افزارها', '🖥️', '#ff6b35', 2),
  ('بررسی تخصصی', 'reviews', 'بررسی دقیق محصولات', '🔬', '#f72585', 3),
  ('آموزش', 'tutorials', 'آموزشهای کاربردی تکنولوژی', '📚', '#00f5a0', 4);

-- Tags
INSERT INTO tags (name, slug) VALUES
  ('هوش مصنوعی', 'ai'),
  ('GPU', 'gpu'),
  ('CPU', 'cpu'),
  ('اپل', 'apple'),
  ('گوگل', 'google'),
  ('مایکروسافت', 'microsoft'),
  ('امنیت سایبری', 'security'),
  ('اندروید', 'android'),
  ('آیفون', 'iphone'),
  ('لینوکس', 'linux'),
  ('ری‌اکت', 'react'),
  ('کلاود', 'cloud'),
  ('ChatGPT', 'chatgpt'),
  ('NVIDIA', 'nvidia'),
  ('AMD', 'amd'),
  ('لپ‌تاپ', 'laptop'),
  ('مانیتور', 'monitor'),
  ('موبایل', 'mobile');
