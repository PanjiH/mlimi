-- Mlimi Smart Climate Advisor Database Schema

-- farmers table
CREATE TABLE IF NOT EXISTS farmers (
    id UUID PRIMARY KEY DEFAULT auth.uid(),
    phone TEXT UNIQUE NOT NULL,
    name TEXT,
    district TEXT,
    epa TEXT,
    village TEXT,
    farm_size NUMERIC,
    latitude NUMERIC,
    longitude NUMERIC,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- farms table
CREATE TABLE IF NOT EXISTS farms (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    farmer_id UUID REFERENCES farmers(id) ON DELETE CASCADE,
    farm_name TEXT NOT NULL,
    crop_type TEXT,
    area_hectares NUMERIC,
    latitude NUMERIC,
    longitude NUMERIC,
    soil_type TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- weather_data table
CREATE TABLE IF NOT EXISTS weather_data (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    district TEXT NOT NULL,
    rainfall NUMERIC,
    temperature NUMERIC,
    humidity NUMERIC,
    soil_moisture NUMERIC,
    timestamp TIMESTAMPTZ DEFAULT NOW()
);

-- advisories table
CREATE TABLE IF NOT EXISTS advisories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    message TEXT,
    crop_type TEXT,
    district TEXT,
    risk_level TEXT CHECK (risk_level IN ('low', 'medium', 'high')),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- pest_reports table
CREATE TABLE IF NOT EXISTS pest_reports (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    farmer_id UUID REFERENCES farmers(id) ON DELETE CASCADE,
    crop TEXT,
    pest_type TEXT,
    image_url TEXT,
    location_lat NUMERIC,
    location_lng NUMERIC,
    description TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- iot_sensors table
CREATE TABLE IF NOT EXISTS iot_sensors (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    farm_id UUID REFERENCES farms(id) ON DELETE CASCADE,
    sensor_type TEXT,
    value NUMERIC,
    unit TEXT,
    timestamp TIMESTAMPTZ DEFAULT NOW()
);

-- RLS Policies (Basic examples, should be refined)
ALTER TABLE farmers ENABLE ROW LEVEL SECURITY;
ALTER TABLE farms ENABLE ROW LEVEL SECURITY;
ALTER TABLE pest_reports ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Farmers can view their own profile" ON farmers FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Farmers can update their own profile" ON farmers FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Farmers can view their own farms" ON farms FOR SELECT USING (auth.uid() = farmer_id);
CREATE POLICY "Farmers can insert their own farms" ON farms FOR INSERT WITH CHECK (auth.uid() = farmer_id);

CREATE POLICY "Anyone can view weather data" ON weather_data FOR SELECT USING (true);
CREATE POLICY "Anyone can view advisories" ON advisories FOR SELECT USING (true);
