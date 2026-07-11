
ALTER TABLE public.destinations
  ADD COLUMN IF NOT EXISTS location text,
  ADD COLUMN IF NOT EXISTS map_url text;

UPDATE public.destinations SET location = 'Kerala, India', map_url = 'https://www.google.com/maps/search/?api=1&query=Kerala%2C+India' WHERE slug = 'kerala';
UPDATE public.destinations SET location = 'Rajasthan, India', map_url = 'https://www.google.com/maps/search/?api=1&query=Rajasthan%2C+India' WHERE slug = 'rajasthan';
UPDATE public.destinations SET location = 'Goa, India', map_url = 'https://www.google.com/maps/search/?api=1&query=Goa%2C+India' WHERE slug = 'goa';
UPDATE public.destinations SET location = 'Ladakh, India', map_url = 'https://www.google.com/maps/search/?api=1&query=Ladakh%2C+India' WHERE slug = 'ladakh';
UPDATE public.destinations SET location = 'Varanasi, Uttar Pradesh', map_url = 'https://www.google.com/maps/search/?api=1&query=Varanasi%2C+Uttar+Pradesh' WHERE slug = 'varanasi';
UPDATE public.destinations SET location = 'Andaman & Nicobar Islands', map_url = 'https://www.google.com/maps/search/?api=1&query=Andaman+and+Nicobar+Islands' WHERE slug = 'andaman';
UPDATE public.destinations SET location = 'Dwarka, Gujarat', map_url = 'https://www.google.com/maps/search/?api=1&query=Dwarkadhish+Temple+Dwarka+Gujarat', img = 'dest-dwarka.jpg', gallery = '["dest-dwarka.jpg"]'::jsonb WHERE slug = 'dwarka';
UPDATE public.destinations SET location = 'Somnath, Gujarat', map_url = 'https://www.google.com/maps/search/?api=1&query=Somnath+Temple+Gujarat', img = 'dest-somnath.jpg', gallery = '["dest-somnath.jpg"]'::jsonb WHERE slug = 'somnath';
UPDATE public.destinations SET location = 'Sarangpur, Botad, Gujarat', map_url = 'https://www.google.com/maps/search/?api=1&query=Kashtabhanjan+Dev+Hanuman+Mandir+Sarangpur', img = 'dest-sarangpur.jpg', gallery = '["dest-sarangpur.jpg"]'::jsonb WHERE slug = 'sarangpur';
UPDATE public.destinations SET location = 'Vadtal, Kheda, Gujarat', map_url = 'https://www.google.com/maps/search/?api=1&query=Vadtal+Swaminarayan+Mandir', img = 'dest-vadtal.jpg', gallery = '["dest-vadtal.jpg"]'::jsonb WHERE slug = 'vadtal-dham';
UPDATE public.destinations SET location = 'Mumbai, Maharashtra', map_url = 'https://www.google.com/maps/search/?api=1&query=Gateway+of+India+Mumbai', img = 'dest-mumbai.jpg', gallery = '["dest-mumbai.jpg"]'::jsonb WHERE slug = 'mumbai';
UPDATE public.destinations SET location = 'Pavagadh, Panchmahal, Gujarat', map_url = 'https://www.google.com/maps/search/?api=1&query=Pavagadh+Kalika+Mata+Temple', img = 'dest-pavagadh.jpg', gallery = '["dest-pavagadh.jpg"]'::jsonb WHERE slug = 'pavagadh';
UPDATE public.destinations SET location = 'Ambaji, Banaskantha, Gujarat', map_url = 'https://www.google.com/maps/search/?api=1&query=Ambaji+Mata+Temple+Gujarat', img = 'dest-ambaji.jpg', gallery = '["dest-ambaji.jpg"]'::jsonb WHERE slug = 'ambaji';
UPDATE public.destinations SET location = 'Diu & Daman', map_url = 'https://www.google.com/maps/search/?api=1&query=Diu+Fort+Diu', img = 'dest-diu-daman.jpg', gallery = '["dest-diu-daman.jpg"]'::jsonb WHERE slug = 'diu-daman';
