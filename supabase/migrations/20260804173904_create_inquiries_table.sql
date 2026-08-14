/*
# Create inquiries table (single-tenant, no auth)

1. New Tables
- `inquiries`
- `id` (uuid, primary key)
- `name` (text, not null) — the submitter's full name
- `email` (text, not null) — contact email
- `phone` (text) — contact phone number
- `company` (text) — optional company/business name
- `role` (text) — farmer, trader, wholesaler, or business partner
- `product` (text) — which product they're interested in
- `quantity` (text) — requested quantity
- `message` (text, not null) — the inquiry details
- `status` (text, default 'new') — tracking status
- `created_at` (timestamptz, default now())
2. Security
- Enable RLS on `inquiries`.
- Allow anon + authenticated INSERT (public form submission).
- No SELECT/UPDATE/DELETE for anon (only service role can read/manage).
*/

CREATE TABLE IF NOT EXISTS inquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text,
  company text,
  role text,
  product text,
  quantity text,
  message text NOT NULL,
  status text NOT NULL DEFAULT 'new',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE inquiries ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_insert_inquiries" ON inquiries;
CREATE POLICY "anon_insert_inquiries"
ON inquiries FOR INSERT
TO anon, authenticated WITH CHECK (true);
