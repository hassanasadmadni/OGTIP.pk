CREATE TABLE public.enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  first_name text NOT NULL CHECK (char_length(first_name) BETWEEN 1 AND 80),
  last_name text NOT NULL CHECK (char_length(last_name) BETWEEN 1 AND 80),
  phone text NOT NULL CHECK (char_length(phone) BETWEEN 7 AND 25),
  email text NOT NULL CHECK (char_length(email) BETWEEN 5 AND 255),
  organization text CHECK (organization IS NULL OR char_length(organization) <= 150),
  interest text NOT NULL CHECK (interest IN ('LPG','Oil & Gas','Technical','HSE & Safety','Professional Development','Corporate Training','Consultancy','Petroleum Retail Safety')),
  message text CHECK (message IS NULL OR char_length(message) <= 2000),
  source_page text CHECK (source_page IS NULL OR char_length(source_page) <= 200),
  created_at timestamptz NOT NULL DEFAULT now()
);

GRANT INSERT ON public.enquiries TO anon, authenticated;
GRANT ALL ON public.enquiries TO service_role;

ALTER TABLE public.enquiries ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit an enquiry"
  ON public.enquiries FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);