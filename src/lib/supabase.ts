import { createClient } from '@supabase/supabase-js';


// Initialize database client
const supabaseUrl = 'https://nsdhlhmhyujpicucrwtr.databasepad.com';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImEyYTkzNWYwLTMzN2ItNDQ1My04Njk5LTc0YWI3ZjY1ZGQwZiJ9.eyJwcm9qZWN0SWQiOiJuc2RobGhtaHl1anBpY3Vjcnd0ciIsInJvbGUiOiJhbm9uIiwiaWF0IjoxNzcxNTc1ODI2LCJleHAiOjIwODY5MzU4MjYsImlzcyI6ImZhbW91cy5kYXRhYmFzZXBhZCIsImF1ZCI6ImZhbW91cy5jbGllbnRzIn0.oyJwgtKv6Y9ozkjQwQfl5_noUksw2wnbaF6AUzV1OAE';
const supabase = createClient(supabaseUrl, supabaseKey);
// user= qrscan-info-store
// mdp $YS37Lp9mu+7_9x
export { supabase };