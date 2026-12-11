<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep CTR SEO edits in each leaf route head; article display metadata remains separate so search copy changes do not alter the body.
- Render service FAQ answers and FAQPage from one shared question list, included only by the explicitly selected service routes, to keep visible answers and structured data consistent.

- Keep new hydraulic repair service content in a typed shared catalog rendered by the existing service shell, with opt-in factual copy so existing pages remain unchanged.
- Service-specific FAQ data must drive both the visible answers and FAQPage schema through the shared FAQ renderer.

- City-specific prose, FAQs, road context and SEO copy live in the city catalog; leaf routes own head metadata and the service shell receives city-specific coverage to avoid duplicate generic claims.
- Preview-host noindex is enforced server-side in src/server.ts (X-Robots-Tag + robots meta rewrite) and client-side via src/lib/analytics.ts; canonicals always use the official domain so copies never compete in search.
- GA4 loads only on the official domain from src/lib/analytics.ts with a single delegated click listener for WhatsApp/tel events, so new links are tracked without per-button code.
