-- Add pricing to vehicles
ALTER TABLE public.vehicles
  ADD COLUMN IF NOT EXISTS price_per_day text,
  ADD COLUMN IF NOT EXISTS price_per_km text;

-- Feedback / reviews for tours
CREATE TABLE IF NOT EXISTS public.feedbacks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text,
  phone text,
  tour text,
  location text,
  rating integer NOT NULL CHECK (rating BETWEEN 1 AND 5),
  message text NOT NULL,
  published boolean NOT NULL DEFAULT false,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  updated_at timestamp with time zone NOT NULL DEFAULT now()
);

GRANT SELECT, INSERT ON public.feedbacks TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.feedbacks TO authenticated;
GRANT ALL ON public.feedbacks TO service_role;

ALTER TABLE public.feedbacks ENABLE ROW LEVEL SECURITY;

CREATE POLICY "anyone submit feedback" ON public.feedbacks FOR INSERT TO anon, authenticated WITH CHECK (true);
CREATE POLICY "public read published feedback" ON public.feedbacks FOR SELECT USING (published = true);
CREATE POLICY "admin read all feedback" ON public.feedbacks FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "admin update feedback" ON public.feedbacks FOR UPDATE TO authenticated USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "admin delete feedback" ON public.feedbacks FOR DELETE TO authenticated USING (public.has_role(auth.uid(), 'admin'));

CREATE TRIGGER trg_feedback_updated BEFORE UPDATE ON public.feedbacks FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- Seed new destinations (Gujarat pilgrimage circuit + nearby)
INSERT INTO public.destinations (slug, name, tag, img, days, price, description, about, best_time, highlights, gallery, sort_order) VALUES
('dwarka', 'Dwarka', 'Char Dham', 'dest-varanasi.jpg', '3 Days', '₹9,999', 'Sacred abode of Lord Krishna on Gujarat''s western coast.', 'Dwarka is one of the four Char Dhams and one of the seven ancient holy cities of India. Visit the Dwarkadhish temple, Nageshwar Jyotirlinga, Bet Dwarka and Rukmini Devi temple.', 'October to March', '["Dwarkadhish Temple darshan","Nageshwar Jyotirlinga","Bet Dwarka boat ride","Gomti Ghat aarti"]'::jsonb, '["dest-varanasi.jpg"]'::jsonb, 10),
('somnath', 'Somnath', 'First Jyotirlinga', 'dest-varanasi.jpg', '2 Days', '₹7,499', 'The first among the twelve Jyotirlingas, standing proud by the Arabian Sea.', 'Somnath temple is revered as the eternal shrine, rebuilt many times through history. Enjoy the evening light-and-sound show, Triveni Sangam and Bhalka Tirth.', 'November to February', '["Somnath Mahadev darshan","Sound & Light show","Triveni Sangam","Bhalka Tirth"]'::jsonb, '["dest-varanasi.jpg"]'::jsonb, 11),
('sarangpur', 'Sarangpur', 'Hanuman Dham', 'dest-rajasthan.jpg', '1 Day', '₹2,499', 'Kashtabhanjan Hanuman temple — a powerful Swaminarayan pilgrimage.', 'The Kashtabhanjan Dev Hanumanji temple at Sarangpur is one of the most visited BAPS shrines. Perfect for a day trip combined with Gadhpur and Botad.', 'All year', '["Kashtabhanjan Hanuman darshan","Prasad bhojan","Peaceful mandir campus"]'::jsonb, '["dest-rajasthan.jpg"]'::jsonb, 12),
('vadtal-dham', 'Vadtal Dham', 'Swaminarayan Peeth', 'dest-rajasthan.jpg', '1 Day', '₹1,999', 'Historic Swaminarayan temple established by Lord Swaminarayan himself.', 'Vadtal is one of the two original gadis of the Swaminarayan Sampradaya. The nine-domed Shri Laxminarayan Dev mandir is architecturally stunning.', 'All year', '["Laxminarayan Dev darshan","Akshar Bhuvan","Gomti Talav","Traditional bhojan prasad"]'::jsonb, '["dest-rajasthan.jpg"]'::jsonb, 13),
('mumbai', 'Mumbai', 'City of Dreams', 'dest-goa.jpg', '3 Days', '₹12,499', 'India''s buzzing financial capital with heritage, beaches and Bollywood.', 'From the Gateway of India and Marine Drive to Elephanta Caves and Siddhivinayak temple, Mumbai offers a full spectrum of experiences.', 'October to February', '["Gateway of India","Marine Drive sunset","Siddhivinayak darshan","Elephanta Caves"]'::jsonb, '["dest-goa.jpg"]'::jsonb, 14),
('pavagadh', 'Pavagadh', 'Shakti Peeth', 'dest-rajasthan.jpg', '1 Day', '₹1,799', 'Mahakali temple atop the ancient Pavagadh hill and Champaner ruins.', 'A UNESCO World Heritage site — take the ropeway up to Mahakali Mata mandir and explore the Champaner archaeological park below.', 'October to March', '["Mahakali Mata darshan","Ropeway ride","Champaner heritage walk","Jama Masjid ruins"]'::jsonb, '["dest-rajasthan.jpg"]'::jsonb, 15),
('ambaji', 'Ambaji Mata', 'Shakti Peeth', 'dest-rajasthan.jpg', '2 Days', '₹4,999', 'One of the 51 Shakti Peethas — abode of Maa Ambika on Arasur hill.', 'Ambaji is among the most revered Shakti Peethas in India. Combine it with Gabbar hill, Kumbharia Jain temples and Koteshwar.', 'October to March', '["Ambaji Mata darshan","Gabbar hill ropeway","Kumbharia Jain temples","Mangal aarti"]'::jsonb, '["dest-rajasthan.jpg"]'::jsonb, 16),
('diu-daman', 'Diu-Daman', 'Beach Getaway', 'dest-goa.jpg', '3 Days', '₹10,999', 'Portuguese-era forts and quiet beaches on the Arabian Sea.', 'Twin Union Territories with a laid-back coastal vibe — Diu Fort, Nagoa beach, Devka beach and Portuguese churches make for a relaxing escape.', 'November to February', '["Diu Fort","Nagoa Beach","Devka Beach Daman","Portuguese churches"]'::jsonb, '["dest-goa.jpg"]'::jsonb, 17);