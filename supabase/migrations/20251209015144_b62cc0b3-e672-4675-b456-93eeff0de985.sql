-- Create notifications table
CREATE TABLE public.notifications (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  type TEXT NOT NULL CHECK (type IN ('lead', 'property', 'user', 'alert')),
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  read BOOLEAN DEFAULT false,
  metadata JSONB DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;

-- Admins and moderators can see all notifications
CREATE POLICY "Admins can view all notifications"
ON public.notifications
FOR SELECT
USING (has_role(auth.uid(), 'admin'));

CREATE POLICY "Moderators can view all notifications"
ON public.notifications
FOR SELECT
USING (has_role(auth.uid(), 'moderator'));

-- Admins and moderators can update notifications (mark as read)
CREATE POLICY "Admins can update notifications"
ON public.notifications
FOR UPDATE
USING (has_role(auth.uid(), 'admin'));

CREATE POLICY "Moderators can update notifications"
ON public.notifications
FOR UPDATE
USING (has_role(auth.uid(), 'moderator'));

-- Enable realtime for notifications
ALTER PUBLICATION supabase_realtime ADD TABLE public.notifications;

-- Create function to generate notification on new lead
CREATE OR REPLACE FUNCTION public.notify_new_lead()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  property_title TEXT;
BEGIN
  -- Get property title if property_id exists
  IF NEW.property_id IS NOT NULL THEN
    SELECT title INTO property_title FROM properties WHERE id = NEW.property_id;
  END IF;

  -- Insert notification for all admins/moderators (user_id NULL means for all)
  INSERT INTO notifications (user_id, type, title, message, metadata)
  VALUES (
    NULL,
    'lead',
    'New Lead Received',
    CASE 
      WHEN property_title IS NOT NULL THEN NEW.full_name || ' inquired about ' || property_title
      ELSE NEW.full_name || ' submitted an inquiry'
    END,
    jsonb_build_object('lead_id', NEW.id, 'property_id', NEW.property_id)
  );
  
  RETURN NEW;
END;
$$;

-- Create trigger for new leads
CREATE TRIGGER on_new_lead
AFTER INSERT ON public.leads
FOR EACH ROW
EXECUTE FUNCTION public.notify_new_lead();

-- Create function to generate notification on property publish
CREATE OR REPLACE FUNCTION public.notify_property_published()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  -- Only notify when status changes to PUBLISHED
  IF NEW.status = 'PUBLISHED' AND (OLD.status IS NULL OR OLD.status != 'PUBLISHED') THEN
    INSERT INTO notifications (user_id, type, title, message, metadata)
    VALUES (
      NULL,
      'property',
      'Property Published',
      NEW.title || ' is now live',
      jsonb_build_object('property_id', NEW.id, 'slug', NEW.slug)
    );
  END IF;
  
  RETURN NEW;
END;
$$;

-- Create trigger for property publishing
CREATE TRIGGER on_property_published
AFTER UPDATE ON public.properties
FOR EACH ROW
EXECUTE FUNCTION public.notify_property_published();