
-- Create property-media storage bucket
INSERT INTO storage.buckets (id, name, public)
VALUES ('property-media', 'property-media', true);

-- Public read access
CREATE POLICY "Anyone can view property media"
ON storage.objects FOR SELECT
USING (bucket_id = 'property-media');

-- Admin upload
CREATE POLICY "Admins can upload property media"
ON storage.objects FOR INSERT
WITH CHECK (bucket_id = 'property-media' AND public.has_role(auth.uid(), 'admin'));

-- Moderator upload
CREATE POLICY "Moderators can upload property media"
ON storage.objects FOR INSERT
WITH CHECK (bucket_id = 'property-media' AND public.has_role(auth.uid(), 'moderator'));

-- Admin update
CREATE POLICY "Admins can update property media"
ON storage.objects FOR UPDATE
USING (bucket_id = 'property-media' AND public.has_role(auth.uid(), 'admin'));

-- Moderator update
CREATE POLICY "Moderators can update property media"
ON storage.objects FOR UPDATE
USING (bucket_id = 'property-media' AND public.has_role(auth.uid(), 'moderator'));

-- Admin delete
CREATE POLICY "Admins can delete property media"
ON storage.objects FOR DELETE
USING (bucket_id = 'property-media' AND public.has_role(auth.uid(), 'admin'));

-- Moderator delete
CREATE POLICY "Moderators can delete property media"
ON storage.objects FOR DELETE
USING (bucket_id = 'property-media' AND public.has_role(auth.uid(), 'moderator'));
