// Owner settings.
// Only the SHA-256 of the owner password is stored here, not the password.
export const OWNER_HASH =
  'cce1a162ce33cfa38ba3222f09d9842c50287ed17b26f9141d396e3e2e051380';

export const OWNER_EMAIL = 'muhammadafnan8299390@gmail.com';

// Email delivery. FormSubmit needs no key: the first message sends you an
// activation email, click the link once. Optional overrides go in .env.
export const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY ?? '';
export const MESSAGE_ENDPOINT =
  import.meta.env.VITE_MESSAGE_ENDPOINT || `https://formsubmit.co/ajax/${OWNER_EMAIL}`;

// Owner inbox database (see SETUP.md). Without these, messages only go to email.
export const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL ?? '';
export const SUPABASE_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY ?? '';
