# Local PostgreSQL Bootstrap

If migration fails with `role "app" does not exist`, run one of the following paths.

## Option A: Docker (Recommended)
1. Start Docker Desktop.
2. Run `docker compose up -d` from repository root.
3. Run `npm run db:migrate -w @app/api`.

## Option B: Existing Local PostgreSQL
Create user and database manually (run as postgres superuser):

```sql
create role app with login password 'app';
create database app_db owner app;
grant all privileges on database app_db to app;
```

Then keep DATABASE_URL in .env as:

`postgres://app:app@localhost:5432/app_db`
