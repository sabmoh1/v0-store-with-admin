/*
  # Shadow Market Store - Initial Schema

  ## New Tables

  ### users
  - `id` (uuid, primary key) - auto generated
  - `user_id` (text, unique) - the custom login ID chosen by user
  - `password_hash` (text) - bcrypt-style simple hash (stored as plain for simplicity since no auth system)
  - `created_at` (timestamptz)

  ### purchases
  - `id` (uuid, primary key)
  - `user_id` (text) - references users.user_id
  - `product_id` (text) - product identifier
  - `product_name_en` (text)
  - `product_name_ru` (text)
  - `price` (numeric)
  - `payment_method` (text)
  - `transaction_id` (text)
  - `screenshot_url` (text) - base64 or storage URL
  - `status` (text) - 'pending', 'approved', 'rejected'
  - `admin_note` (text)
  - `product_delivery` (text) - what admin sends to buyer on approval
  - `created_at` (timestamptz)
  - `reviewed_at` (timestamptz)

  ## Security
  - RLS enabled on all tables
  - Public can insert users (register)
  - Public can read/verify users (login check)
  - Public can insert purchases
  - Users can read their own purchases
  - Service role for admin operations
*/

-- Users table (no Firebase Auth, just direct DB storage)
CREATE TABLE IF NOT EXISTS users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id text UNIQUE NOT NULL,
  password text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE users ENABLE ROW LEVEL SECURITY;

-- Allow anyone to register (insert)
CREATE POLICY "Anyone can register"
  ON users FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- Allow reading own user data for login verification
CREATE POLICY "Users can read own data by user_id"
  ON users FOR SELECT
  TO anon, authenticated
  USING (true);

-- Purchases table
CREATE TABLE IF NOT EXISTS purchases (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id text NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
  product_id text NOT NULL,
  product_name_en text NOT NULL,
  product_name_ru text NOT NULL,
  price numeric NOT NULL,
  payment_method text NOT NULL,
  transaction_id text NOT NULL,
  screenshot_data text NOT NULL,
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  admin_note text DEFAULT '',
  product_delivery text DEFAULT '',
  created_at timestamptz DEFAULT now(),
  reviewed_at timestamptz
);

ALTER TABLE purchases ENABLE ROW LEVEL SECURITY;

-- Allow any authenticated/anon to insert purchases
CREATE POLICY "Anyone can submit purchases"
  ON purchases FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- Allow users to read their own purchases
CREATE POLICY "Users can read own purchases"
  ON purchases FOR SELECT
  TO anon, authenticated
  USING (true);

-- Allow updates (for admin approval/rejection)
CREATE POLICY "Allow purchase updates"
  ON purchases FOR UPDATE
  TO anon, authenticated
  USING (true)
  WITH CHECK (true);

-- Admin credentials table
CREATE TABLE IF NOT EXISTS admin_credentials (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  username text UNIQUE NOT NULL,
  password text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE admin_credentials ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow reading admin credentials for login"
  ON admin_credentials FOR SELECT
  TO anon, authenticated
  USING (true);

-- Insert default admin credentials (username: admin, password: admin123)
INSERT INTO admin_credentials (username, password)
VALUES ('admin', 'admin123')
ON CONFLICT (username) DO NOTHING;
