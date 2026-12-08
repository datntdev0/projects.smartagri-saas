-- Local development bootstrap. Runs once, on an empty data volume only.
-- Executed by the postgres superuser against POSTGRES_DB (smartagri).
-- Schemas (app_admin/app_coop/app_farm/app_trace) are created later by the Migrator, not here.

-- Owner role: used only by the Migrator (DDL, schema creation, RLS policies).
CREATE ROLE smartagri_owner LOGIN PASSWORD 'smartagri_owner';

-- Application role: used by services at runtime. Subject to row-level security.
CREATE ROLE smartagri_app LOGIN PASSWORD 'smartagri_app' NOSUPERUSER NOBYPASSRLS;

ALTER DATABASE smartagri OWNER TO smartagri_owner;
GRANT CONNECT ON DATABASE smartagri TO smartagri_app;

-- The owner may create schemas in the database it owns (implicit via ownership).
-- Keep PUBLIC from creating objects in the default schema.
REVOKE CREATE ON SCHEMA public FROM PUBLIC;
