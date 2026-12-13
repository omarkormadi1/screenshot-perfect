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

## Portfolio architecture
- Keep verified portfolio content and photo records in `src/lib/portfolio.ts`; this separates factual content from presentation and avoids invented credentials.
- Keep the scroll journey at `/` with section anchors; use Framer Motion scroll progress and shared motion values to connect chapters into one continuous immersive website.
- Dynamically load the R3F composition behind ClientOnly; the editorial content must remain server-rendered and independent of WebGL.
- Keep the opening portrait photographic rather than mounting the retained R3F composition; this preserves the requested portrait-first entrance without WebGL overhead.
- Keep all visual tokens, including 3D material colors, in `src/styles.css`; the scene reads resolved CSS colors after mounting.
- Content edits and photo previews are session-only until a storage service is requested; never present them as published or permanent changes.
- Keep the header transparent at the top and direction-aware with a small scroll threshold; reveal it on upward scrolling or keyboard focus to preserve navigation without covering photographs.
