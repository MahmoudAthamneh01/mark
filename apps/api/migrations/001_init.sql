create table if not exists schema_migrations (
  id serial primary key,
  version varchar(64) not null unique,
  applied_at timestamptz not null default now()
);

create table if not exists search_requests (
  id bigserial primary key,
  query_signature varchar(64) not null,
  source varchar(32) not null,
  cached_hit boolean not null default false,
  products_count int not null default 0,
  created_at timestamptz not null default now()
);

create index if not exists idx_search_requests_signature on search_requests(query_signature);
create index if not exists idx_search_requests_created_at on search_requests(created_at);
