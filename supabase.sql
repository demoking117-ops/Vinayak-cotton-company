-- Run this once in Supabase: SQL Editor -> New query -> paste -> Run
create table prices(id text primary key, country text default 'India', state text not null, price numeric not null, unit text, note text, ts bigint);
create table queries(id text primary key, name text, phone text, text text not null, ts bigint);
alter table prices enable row level security;
alter table queries enable row level security;
create policy "anyone reads prices" on prices for select using (true);
create policy "admin manages prices" on prices for all to authenticated using (true) with check (true);
create policy "anyone sends question" on queries for insert with check (char_length(text) <= 1000);
create policy "admin manages questions" on queries for all to authenticated using (true) with check (true);
