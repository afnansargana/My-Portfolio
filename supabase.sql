create table public.messages (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  name text not null check (char_length(name) <= 100),
  email text not null check (char_length(email) <= 200),
  phone text check (char_length(phone) <= 30),
  message text not null check (char_length(message) <= 5000)
);
alter table public.messages enable row level security;
grant insert on public.messages to anon;
create policy "anyone can send" on public.messages for insert to anon with check (true);

create function public.owner_messages(pass text)
returns setof public.messages
language sql security definer set search_path = public as $$
  select * from public.messages
  where encode(sha256(convert_to(pass, 'UTF8')), 'hex') = 'cce1a162ce33cfa38ba3222f09d9842c50287ed17b26f9141d396e3e2e051380'
  order by created_at desc;
$$;
grant execute on function public.owner_messages(text) to anon;
