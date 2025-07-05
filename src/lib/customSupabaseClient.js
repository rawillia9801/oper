import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://xlwvqqaszvnheiwpeuti.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inhsd3ZxcWFzenZuaGVpd3BldXRpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTA2MTk5OTMsImV4cCI6MjA2NjE5NTk5M30.8aer-EQhKgsqDmp7UrRY89fGY-TD9IzFtlHqv5WQs_A';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);