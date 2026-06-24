# Hosting Analysis

| Platform           | Fit                      | Persistence                    | Australia region                                     | Notes                                                                              |
| ------------------ | ------------------------ | ------------------------------ | ---------------------------------------------------- | ---------------------------------------------------------------------------------- |
| Vercel             | Strong for Next.js       | External DB recommended        | Edge/global; region config available by plan         | Easiest public deployment, strong secrets, serverless timeouts require sweep caps. |
| Cloudflare         | Good with adaptation     | D1/R2/KV                       | Global edge                                          | Requires Next-on-Workers choices; provider SDK compatibility needs validation.     |
| Render             | Good Docker/service fit  | Persistent disks on paid plans | Region availability varies                           | Simple private web service with background jobs.                                   |
| Railway            | Good Docker/service fit  | Volumes/databases              | Region availability varies                           | Easy previews, cost can grow with always-on services.                              |
| Fly.io             | Strong Docker fit        | Volumes                        | Sydney region historically available; verify current | Good private production choice near Australia.                                     |
| Google Cloud Run   | Strong container fit     | Cloud SQL/Firestore            | Australia regions available                          | Reliable production choice with secret manager and IAM restrictions.               |
| Self-hosted Docker | Strong local/private fit | Local volume                   | User controlled                                      | Easiest local deployment; operator owns patching and backups.                      |

Recommendations:

- Easiest local deployment: Docker Compose or `pnpm dev`.
- Easiest private deployment: Render or Fly.io Docker service.
- Easiest public deployment: Vercel with external persistence.
- Lowest cost: self-hosted Docker for personal use; Vercel free tier for light demo use.
- Most reliable production: Google Cloud Run with Secret Manager and managed database.
