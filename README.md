# A little us — for LAAD

A three-page, locally hosted proposal website. No account, tracking, backend or build tool. All photographs and the sunflower background are local files.

## Preview on this PC

Double-click START-LOCAL.cmd and open http://127.0.0.1:4173 in your browser. Keep its terminal open while viewing; close it or press Ctrl+C to stop. Node.js is required (the launcher checks this PC's bundled runtime first, then your PATH). You can also open index.html directly for an offline preview.

## Personalise

- Edit `config.js` for the name, question, welcome notes and personal message.
- `photos.js` contains 30 sample photos. Replace each `src` with your own image path and update `caption`, `author` and `source`. Place photos in `assets/`.
- `PHOTO-CREDITS.md` credits the random sample photographs. They are illustrative, not actual shared memories.
- Styles live in `style.css`. Pages are `index.html`, `memories.html` and `choice.html`.

## Interactions

Welcome: random comments and a page-turn transition.
Memories: 30 gently floating/fading photos, pause, click to pin, zoom with a slider, close with Escape or the close button. Kept photos remain pinned during this page visit. Use “Let this one float” to unpin.
Choice: the No button playfully dodges a mouse pointer or touch tap. “No, seriously” always works. Keyboard activation of No also works. Yes celebrates in place. Reduced-motion device settings disable unnecessary motion.

Responses only change what is on screen. They are not saved or sent to anyone. Refreshing resets the page.

## Later: GitHub Pages

No repository has been created and nothing has been publicly published. When ready, upload the three HTML files, CSS, JavaScript, `.nojekyll`, and `assets/` to a public repository. GitHub Pages can serve them directly. You do not need the local server or launcher on GitHub. Personal photos in a public repository will be publicly visible.

## Assets

Sample photographs: Lorem Picsum / Unsplash. Individual credits are in PHOTO-CREDITS.md and each enlarged photo.
Sunflower artwork: generated with the built-in image-generation tool. Prompt: a cinematic dark warm-brown background with realistically lit golden sunflowers on the right, subtle gold dust and empty dark space on the left for readable text.

## Hardware theme
Shared responsive styling lives in hardware-theme.css. The heart-chip.svg illustration scales without losing sharpness. The gallery automatically fits available width, with a single column on very small screens. chips.webp is the user-supplied reference image; the second, watermarked reference was used only for visual inspiration. All assets remain local.

The No, seriously button now shows three heart.log messages on successive clicks, followed by Confirm No. Read the question again resets this sequence.
