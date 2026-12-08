# Smartagri.AppHost

.NET Aspire orchestrator for local development. Infrastructure (PostgreSQL, RabbitMQ, RustFS) is external and is not
managed by the AppHost; connection strings and object storage settings are in `appsettings.json` (override via user secrets).

## Start sequence

```sh
docker compose -f deploy/local.docker-compose.yml up -d --wait
pnpm install
dotnet run --project sources/infra/AppHost --launch-profile http
```

Dashboard: http://localhost:15888 (HTTP only, no dev certificate needed).

Resources: `migrator` (runs first, exits 0), `idp` (5001), `srv-admin`, `srv-coop`, `srv-farm`, `srv-trace`
(Aspire-assigned ports), `gateway` (5000), `app-admin` (4200), `app-trace` (5173), `app-farm` (5174, Flutter web-server).

`builder.AddDockerComposeEnvironment("compose")` declares the publish target for a later `aspire publish`.
