-- Run this in Supabase → SQL Editor → New Query

-- Student progress table
CREATE TABLE IF NOT EXISTS student_progress (
  id              uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id         uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  experiment_id   text NOT NULL,
  completed       boolean DEFAULT false,
  completed_at    timestamptz,
  created_at      timestamptz DEFAULT now(),
  UNIQUE(user_id, experiment_id)
);

-- Enable Row Level Security
ALTER TABLE student_progress ENABLE ROW LEVEL SECURITY;

-- Policy: users can only see their own progress
CREATE POLICY "Users see own progress"
  ON student_progress FOR SELECT
  USING (auth.uid() = user_id);

-- Policy: users can insert their own progress
CREATE POLICY "Users insert own progress"
  ON student_progress FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Policy: users can update their own progress
CREATE POLICY "Users update own progress"
  ON student_progress FOR UPDATE
  USING (auth.uid() = user_id);
