-- Create jobs table
CREATE TABLE IF NOT EXISTS jobs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  department TEXT NOT NULL,
  location TEXT NOT NULL,
  type TEXT NOT NULL,
  description TEXT NOT NULL,
  requirements TEXT NOT NULL,
  responsibilities TEXT NOT NULL,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- Create applications table
CREATE TABLE IF NOT EXISTS applications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  job_id UUID NOT NULL REFERENCES jobs(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  resume_url TEXT NOT NULL,
  cover_letter TEXT,
  linkedin_url TEXT,
  portfolio_url TEXT,
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- Create clients table
CREATE TABLE IF NOT EXISTS clients (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  logo_url TEXT NOT NULL,
  description TEXT,
  project_description TEXT,
  industry TEXT,
  "order" INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- Create testimonials table
CREATE TABLE IF NOT EXISTS testimonials (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  role TEXT NOT NULL,
  company TEXT,
  content TEXT NOT NULL,
  rating INTEGER DEFAULT 5,
  avatar_url TEXT,
  "order" INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- Create faqs table
CREATE TABLE IF NOT EXISTS faqs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  question TEXT NOT NULL,
  answer TEXT NOT NULL,
  category TEXT DEFAULT 'general',
  "order" INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- Create content table
CREATE TABLE IF NOT EXISTS content (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  key TEXT NOT NULL UNIQUE,
  title TEXT,
  content TEXT NOT NULL,
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- Create contacts table
CREATE TABLE IF NOT EXISTS contacts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  subject TEXT NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- Create admins table
CREATE TABLE IF NOT EXISTS admins (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT NOT NULL UNIQUE,
  google_id TEXT UNIQUE,
  name TEXT NOT NULL,
  avatar_url TEXT,
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  last_login_at TIMESTAMP
);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_jobs_is_active ON jobs(is_active);
CREATE INDEX IF NOT EXISTS idx_applications_job_id ON applications(job_id);
CREATE INDEX IF NOT EXISTS idx_applications_email ON applications(email);
CREATE INDEX IF NOT EXISTS idx_clients_order ON clients("order");
CREATE INDEX IF NOT EXISTS idx_testimonials_order ON testimonials("order");
CREATE INDEX IF NOT EXISTS idx_faqs_category ON faqs(category);
CREATE INDEX IF NOT EXISTS idx_faqs_order ON faqs("order");
CREATE INDEX IF NOT EXISTS idx_content_key ON content(key);
CREATE INDEX IF NOT EXISTS idx_admins_email ON admins(email);
CREATE INDEX IF NOT EXISTS idx_admins_google_id ON admins(google_id);

-- Insert default content
INSERT INTO content (key, title, content) VALUES
  ('company_name', 'Company Name', 'UpFront'),
  ('company_tagline', 'Tagline', 'The Standard In Executive Search'),
  ('company_objective', 'Objective', 'We engineer pivotal connections between extraordinary talent and visionary organizations across India.'),
  ('about_mission', 'Our Mission', 'To redefine executive recruitment by connecting visionary organizations with transformative leadership talent across India.'),
  ('about_vision', 'Our Vision', 'To be the most trusted partner for executive search in India, known for our rigorous methodology and exceptional results.'),
  ('about_description', 'About Us', 'UpFront is a premier executive search firm specializing in C-suite and senior leadership placements across India. With over 15 years of excellence, we have built a proprietary network of 50,000+ elite candidates and maintain an industry-leading 98% retention rate.'),
  ('services_intro', 'Our Services', 'Comprehensive talent solutions designed for organizations operating at the highest levels across Mumbai, Bangalore, Delhi NCR, Hyderabad, and Pune.'),
  ('contact_email', 'Email', 'contact@upfront.in'),
  ('contact_phone', 'Phone', '+91 98765 43210'),
  ('contact_address', 'Address', 'Tower A, 5th Floor, Cyber City, Gurgaon, Haryana 122002'),
  ('social_instagram', 'Instagram', 'https://instagram.com/upfront'),
  ('social_linkedin', 'LinkedIn', 'https://linkedin.com/company/upfront'),
  ('social_twitter', 'Twitter', 'https://twitter.com/upfront'),
  ('social_github', 'GitHub', 'https://github.com/upfront')
ON CONFLICT (key) DO NOTHING;

-- Insert sample FAQs
INSERT INTO faqs (question, answer, category, "order") VALUES
  ('What services do you offer?', 'We offer Executive Search, Talent Advisory, Workforce Planning, and RPO Solutions. Our services are designed to help organizations find and retain top executive talent.', 'services', 1),
  ('How can I apply for jobs?', 'You can browse our current job openings on the Careers page and submit your application directly through our online form. Make sure to include your resume and cover letter.', 'careers', 2),
  ('How will I be contacted after applying?', 'Our recruitment team will review your application within 5-7 business days. If your profile matches our requirements, we will contact you via email or phone to schedule an interview.', 'careers', 3),
  ('How does your retained search methodology differ from contingency?', 'Retained search guarantees our dedicated focus and resources until the placement is successfully made. It allows for deeper market mapping, more rigorous assessment, and access to passive candidates who will not engage with contingent recruiters.', 'services', 4),
  ('What is your typical time-to-hire for a C-suite role?', 'While complex searches vary, our average time to present a finalized shortlist is 21 days, with typical completion from kickoff to accepted offer within 60-90 days. We prioritize precision over speed, but execute with extraordinary velocity.', 'services', 5)
ON CONFLICT DO NOTHING;

-- Insert sample testimonials
INSERT INTO testimonials (name, role, company, content, rating, "order") VALUES
  ('Rajesh Kumar', 'CEO', 'HealthTech India', 'We tried three other firms. UpFront found our Head of Product in 21 days. The impact was immediate.', 5, 1),
  ('Priya Sharma', 'VP of Operations', 'TechCorp India', 'UpFront''s rigorous methodology and deep industry knowledge helped us find the perfect CTO. Their retention rate speaks for itself.', 5, 2),
  ('Amit Patel', 'Founder', 'StartupX Bangalore', 'The team at UpFront understood our culture and found candidates that were not just qualified, but truly aligned with our vision.', 5, 3)
ON CONFLICT DO NOTHING;
