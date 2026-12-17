# Messages setup

## 1. Email
Deploy the site, send one test message, open the activation email from FormSubmit
in muhammadafnan8299390@gmail.com (check spam) and click the link.

## 2. Owner inbox (free Supabase)
1. Create a project on supabase.com.
2. SQL Editor: paste all of `supabase.sql` and press Run.
3. Copy the Project URL and the anon / publishable key.
4. Put them in `.env` (and in your hosting's environment variables):

       VITE_SUPABASE_URL=https://xxxx.supabase.co
       VITE_SUPABASE_ANON_KEY=xxxx

5. Build and deploy again. Click "© Afnan Developer" in the footer and log in.

Never put the service_role / secret key in this project.
