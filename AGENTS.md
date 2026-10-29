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

## Project architecture

- Home stays a single scrolling page with anchored sections; category and project detail pages live at /work/$category and /work/$category/$project so each piece is shareable.
- All portfolio content lives in src/data/portfolio.ts; pages and cards read from it so work can be updated in one place.
- Project media is optional and separate from category covers; render playable supplied videos with extracted frame posters, and preserve empty media slots when no video exists.
- Category cards and project detail pages share ProjectVideo for consistent accessible click-to-toggle playback without native controls.
- Store visual styling in semantic tokens and global motion utilities; this keeps the high-contrast art direction consistent across sections.
- Mount the project finder once in the root shell; its same-origin streaming endpoint uses server-only AI Gateway calls and recommends only playable central portfolio entries, so every page shares one grounded recommendation flow.
- Persist AI access denials in the service-role-only operational state table; owners clear the pause only after restoring access to avoid repeated blocked calls across restarts.
