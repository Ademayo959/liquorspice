CREATE TABLE users (
  id               uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name        text NOT NULL,
  email            text NOT NULL UNIQUE CHECK (email = lower(email)),
  phone            text,
  password_hash    text,
  role             text NOT NULL DEFAULT 'customer'
                   CHECK (role IN ('customer', 'admin')),
  age_confirmed_at timestamptz NOT NULL,
  terms_accepted_at timestamptz NOT NULL,
  created_at       timestamptz NOT NULL DEFAULT now(),
  updated_at       timestamptz NOT NULL DEFAULT now()
);