
DROP POLICY "anyone can submit bookings" ON public.bookings;
CREATE POLICY "anyone can submit bookings" ON public.bookings FOR INSERT TO anon, authenticated
WITH CHECK (
  char_length(name) BETWEEN 1 AND 200
  AND char_length(email) BETWEEN 3 AND 320
  AND (phone IS NULL OR char_length(phone) <= 40)
  AND (destination IS NULL OR char_length(destination) <= 200)
  AND (message IS NULL OR char_length(message) <= 4000)
  AND (travelers IS NULL OR (travelers >= 1 AND travelers <= 200))
  AND status = 'new'
);
