-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create profiles table
CREATE TABLE IF NOT EXISTS profiles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    clerk_user_id TEXT UNIQUE NOT NULL,
    email TEXT NOT NULL,
    name TEXT NOT NULL,
    role TEXT NOT NULL CHECK (role IN ('user', 'retailer')),
    phone TEXT,
    business_name TEXT,
    business_email TEXT,
    business_phone TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create receipts table
CREATE TABLE IF NOT EXISTS receipts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    clerk_user_id TEXT NOT NULL,
    receipt_number TEXT,
    store_name TEXT NOT NULL,
    store_address TEXT,
    store_phone TEXT,
    total_amount NUMERIC(10, 2) NOT NULL,
    currency TEXT NOT NULL DEFAULT 'INR',
    purchase_date TIMESTAMPTZ NOT NULL,
    category TEXT,
    items JSONB NOT NULL,
    warranty_period TEXT,
    custom_warranty_months INTEGER,
    return_policy TEXT,
    receipt_image_url TEXT,
    receipt_data JSONB,
    tags TEXT[],
    notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    FOREIGN KEY (clerk_user_id) REFERENCES profiles(clerk_user_id) ON DELETE CASCADE
);

-- Create warranties table
CREATE TABLE IF NOT EXISTS warranties (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    clerk_user_id TEXT NOT NULL,
    receipt_id UUID NOT NULL,
    product_name TEXT NOT NULL,
    claim_number TEXT,
    status TEXT NOT NULL CHECK (status IN ('active', 'expiring', 'expired', 'claimed', 'pending', 'approved', 'rejected')),
    purchase_date TIMESTAMPTZ NOT NULL,
    expiry_date TIMESTAMPTZ NOT NULL,
    claim_date TIMESTAMPTZ,
    claim_amount NUMERIC(10, 2),
    claim_reason TEXT,
    description TEXT,
    supporting_documents TEXT[],
    retailer_response TEXT,
    updates JSONB,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    FOREIGN KEY (clerk_user_id) REFERENCES profiles(clerk_user_id) ON DELETE CASCADE,
    FOREIGN KEY (receipt_id) REFERENCES receipts(id) ON DELETE CASCADE
);

-- Create products table
CREATE TABLE IF NOT EXISTS products (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    clerk_user_id TEXT NOT NULL,
    name TEXT NOT NULL,
    category TEXT NOT NULL,
    default_price NUMERIC(10, 2) NOT NULL,
    gst NUMERIC(5, 2),
    warranty_period TEXT NOT NULL,
    custom_warranty_months INTEGER,
    description TEXT,
    is_frequently_used BOOLEAN DEFAULT FALSE,
    sku TEXT,
    barcode TEXT,
    image_url TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    FOREIGN KEY (clerk_user_id) REFERENCES profiles(clerk_user_id) ON DELETE CASCADE
);

-- Create indexes for better query performance
CREATE INDEX idx_profiles_clerk_user_id ON profiles(clerk_user_id);
CREATE INDEX idx_receipts_clerk_user_id ON receipts(clerk_user_id);
CREATE INDEX idx_receipts_purchase_date ON receipts(purchase_date);
CREATE INDEX idx_receipts_store_name ON receipts(store_name);
CREATE INDEX idx_warranties_clerk_user_id ON warranties(clerk_user_id);
CREATE INDEX idx_warranties_receipt_id ON warranties(receipt_id);
CREATE INDEX idx_warranties_status ON warranties(status);
CREATE INDEX idx_warranties_expiry_date ON warranties(expiry_date);
CREATE INDEX idx_products_clerk_user_id ON products(clerk_user_id);
CREATE INDEX idx_products_category ON products(category);
CREATE INDEX idx_products_frequently_used ON products(is_frequently_used);

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Add triggers to auto-update updated_at
CREATE TRIGGER update_profiles_updated_at
    BEFORE UPDATE ON profiles
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_receipts_updated_at
    BEFORE UPDATE ON receipts
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_warranties_updated_at
    BEFORE UPDATE ON warranties
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_products_updated_at
    BEFORE UPDATE ON products
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- Enable Row Level Security (RLS)
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE receipts ENABLE ROW LEVEL SECURITY;
ALTER TABLE warranties ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;

-- RLS Policies for profiles
CREATE POLICY "Users can view their own profile"
    ON profiles FOR SELECT
    USING (clerk_user_id = current_setting('request.jwt.claims', true)::json->>'sub');

CREATE POLICY "Users can update their own profile"
    ON profiles FOR UPDATE
    USING (clerk_user_id = current_setting('request.jwt.claims', true)::json->>'sub');

CREATE POLICY "Users can insert their own profile"
    ON profiles FOR INSERT
    WITH CHECK (clerk_user_id = current_setting('request.jwt.claims', true)::json->>'sub');

-- RLS Policies for receipts
CREATE POLICY "Users can view their own receipts"
    ON receipts FOR SELECT
    USING (clerk_user_id = current_setting('request.jwt.claims', true)::json->>'sub');

CREATE POLICY "Users can create their own receipts"
    ON receipts FOR INSERT
    WITH CHECK (clerk_user_id = current_setting('request.jwt.claims', true)::json->>'sub');

CREATE POLICY "Users can update their own receipts"
    ON receipts FOR UPDATE
    USING (clerk_user_id = current_setting('request.jwt.claims', true)::json->>'sub');

CREATE POLICY "Users can delete their own receipts"
    ON receipts FOR DELETE
    USING (clerk_user_id = current_setting('request.jwt.claims', true)::json->>'sub');

-- RLS Policies for warranties
CREATE POLICY "Users can view their own warranties"
    ON warranties FOR SELECT
    USING (clerk_user_id = current_setting('request.jwt.claims', true)::json->>'sub');

CREATE POLICY "Users can create their own warranties"
    ON warranties FOR INSERT
    WITH CHECK (clerk_user_id = current_setting('request.jwt.claims', true)::json->>'sub');

CREATE POLICY "Users can update their own warranties"
    ON warranties FOR UPDATE
    USING (clerk_user_id = current_setting('request.jwt.claims', true)::json->>'sub');

CREATE POLICY "Users can delete their own warranties"
    ON warranties FOR DELETE
    USING (clerk_user_id = current_setting('request.jwt.claims', true)::json->>'sub');

-- RLS Policies for products
CREATE POLICY "Users can view their own products"
    ON products FOR SELECT
    USING (clerk_user_id = current_setting('request.jwt.claims', true)::json->>'sub');

CREATE POLICY "Users can create their own products"
    ON products FOR INSERT
    WITH CHECK (clerk_user_id = current_setting('request.jwt.claims', true)::json->>'sub');

CREATE POLICY "Users can update their own products"
    ON products FOR UPDATE
    USING (clerk_user_id = current_setting('request.jwt.claims', true)::json->>'sub');

CREATE POLICY "Users can delete their own products"
    ON products FOR DELETE
    USING (clerk_user_id = current_setting('request.jwt.claims', true)::json->>'sub');

