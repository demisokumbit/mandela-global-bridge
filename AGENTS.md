<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

- Keep receipt decision validation in a browser-safe pure module shared by the owner review screen and rule tests, so incomplete checks and duplicate transactions cannot be approved through that screen.
- Owner review screens use the existing data provider; do not imply cross-device sharing or bank verification while records remain device-local.
- Lovable Cloud is connected; use its generated clients and preserve the bearer-token middleware alongside existing CSRF and error middleware so future protected server functions receive user sessions safely.
- Cloud recovery uses Lovable's native database export, daily backup restore, and Storage controls; the app provides guidance, never database dumps, privileged file-copy jobs, or unverified backup inventories.
- Validate owner payment/support settings with a shared browser-safe schema; merge only editable fields into existing settings and never recalculate quotes already attached to bookings.
- Complete assisted requests through the shared pure helper so repeat actions cannot create duplicate bookings; preserve the owner-entered quote and mark the booking as assisted.
