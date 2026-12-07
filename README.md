# Fernruf website

Static bilingual landing page. Open index.html or ru.html directly in a browser. No build step, CDN, analytics or external fonts. The hero uses a small local Canvas 2D script, with a pause control, reduced-motion support and offscreen/background suspension. The site remains usable without JavaScript. The workspace preview is illustrative, not an actual screenshot.

Deploy the contents of this folder to a separate public repository named fernruf-site, then configure Settings → Pages → Deploy from a branch → main / (root). Expected URL: https://dimadr.github.io/fernruf-site/.

Before announcing the site: confirm wording, replace the illustrative workspace with a real sanitized screenshot if desired, make the application repository public when ready, and update the release status/download link only after the actual GitHub Release and DMG are published. Windows and Linux are planned; no fixed dates. No distribution license claim is made before the project license is finalized.

Hero: repeating FERNRUF letter field. The hovered cell and its four orthogonal neighbours display characters from 远程呼叫 (remote call); other cells keep their original letters. On pointer leave, the original field is restored. Native Canvas, no external dependencies. Motion can be paused; reduced-motion preference is respected.

## v4
Neutral wet-asphalt background (#303030), graphite panels (#383838), white text and existing mint hover accent. Letter-field behavior unchanged.

## v5
Refresh-rate Canvas rendering with time-based crossfade of the five targeted glyphs; previous targets fade back to Latin. Real macOS screenshot replaces the mockup in both languages. Screenshot contains real host aliases, so review before public deployment. No change to release status or colour palette.
