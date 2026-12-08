# No Word For It: handover

Start every new chat with: "Read docs/no-word-for-it/HANDOFF.md, then …".

## What it is

A side project for Anushka's portfolio, made to impress ElevenLabs, Wispr Flow and creative-AI companies. A digital book of 50 untranslatable words, one per place. Each word is spoken in its own language by ElevenLabs, and its letters ink in as the voice says them. Route: `/no-word-for-it`.

## Structure

The book is modelled on cardendenboy.com:
- pages that bend as they turn;
- one dark pill bar at the bottom: Contents | ← word → | Settings; holding an arrow flicks through pages; `C` opens Contents;
- Settings holds sound, English and copy link;
- a small "No Word For It" wordmark top left, the only title outside the book, that scrolls back up to the landing;
- one line of credit in each bottom corner, level with the bar (hidden under 1080 px wide).

The giant title that used to sit behind the book was removed in the redesign (user: the title must not repeat).

A landing comes before the book, modelled on zapier.com/zapconnect: one wide illustration pinned while you scroll, running from day to dusk to night, then fading into the book.

## Files

| File | What it does |
| --- | --- |
| `src/app/no-word-for-it/page.tsx` | The route. Renders `<Hero />`, then `<div id="book"><Book /></div>`. |
| `src/app/no-word-for-it/book.css` | All book styles. Palette variables are on `.nw`. |
| `src/app/no-word-for-it/hero.css` | Landing styles. |
| `src/components/nwfi/Book.tsx` | The book. The model is described below the table. |
| `src/components/nwfi/Hero.tsx` | Scroll-scrubbed landing. Progress `p` is eased toward the scroll position, and layers are found by `data-l`. A `#word` link in the URL skips it. |
| `src/components/nwfi/Flow.tsx` | Animated grainy gradient for each place (WebGL). |
| `src/components/nwfi/voice.ts` | `speak()`, `stopVoice()`, `hasAudio()`, `voiceLevel()` (0–1 loudness for the gradients). The browser fallback prefers women's voices. |
| `src/components/nwfi/sfx.ts` | `pageTurn()`: the paper sound, synthesised (no file). `audioCtx()`: the one shared audio context. |
| `src/content/no-word-for-it/words.json` | The 50 words. |
| `src/content/no-word-for-it/places.ts` | `PLACES[id].lang` (BCP-47 code) for the browser voice. `REGIONS` and `regionOf(place)` group the Contents list; add any new `place` to `REGION_OF`. |
| `scripts/generate-audio.mjs` | Generates the ElevenLabs audio (see Audio). |
| `public/no-word-for-it/hero.jpg` | The landing illustration (made with Figma AI). |
| `public/no-word-for-it/audio/` | Audio files plus `manifest.json`. The manifest is currently `[]`. |

### Book.tsx

**Spreads.** The book is a sequence of spreads, numbered as follows:

| Spread | Left page | Right page |
| --- | --- | --- |
| -1 | — | Cover |
| 0 | Endpaper | Title |
| 1 to 50 | Gradient plate | Word page |
| 51 (`LAST`) | Colophon | End |

**Page turn.**
- The turning leaf is cut into `STRIPS` = 10 nested strips, each with its own `rotateY`, so it bends. The bend is `BEND` = 34 degrees.
- It runs on `requestAnimationFrame`: `SLOW` = 820 ms per turn, or `FAST` = 340 ms when holding an arrow.
- The leaf is motion-blurred through the CSS variable `--mb`.
- The page it lands on comes into focus with the `.is-landing` class.

**After a turn settles.**
- The URL hash is updated to the word's id.
- `speak()` runs, and the letters ink in from character timestamps.
- Fallback timers: letters are shown after 1.6 s and the meaning after 5 s, in case the voice never starts.

**Pages caught mid-turn.** These render with `still = true`, so `Flow` shows a still CSS version and no extra WebGL context is created.

**Navigation.**
- `panel` is `null`, `"contents"` or `"tools"` (shown as Settings). They are separate panels, each one press away from the bar; Contents also opens with `C`.
- Panels are light paper cards (paper background, hairlines, Newsreader heading) over the dark bar, so they read as part of the book rather than as app chrome.
- The pill's word label also opens Contents. Opening it centres and focuses the current word. Escape closes either panel and hands focus back to the button that opened it.
- `C` only works while the book fills the screen, not from the landing. It ignores Cmd, Ctrl and Alt combinations.
- The wordmark (`.nw-mark`) sits where the landing's own wordmark does. Clicking it stops the voice, drops the word from the URL and smooth-scrolls to the top (instantly under reduced motion), so the landing plays back from night to day.
- On phones Contents and Settings shrink to icons and the count leaves the label.
- The wordmark also closes the book (back to the cover) once the landing is in view, so coming back down opens on the cover. Links to a word still open that word.
- The cover is styled as a cloth hardcover: hinge groove (`.nw-cover::after`), title pressed into the cloth, plate set in a recess, and board thickness while closed.

**Layout and spacing.**
- `fit()` gives the book the same margin above and below: the bar's distance from the bottom plus the same gap again (24 + 44 + 24 on desktop, 16 + 44 + 16 on phones). On phones the single page may grow taller (up to width / 0.58) so it fills the height.
- Every page uses one padding, `--pad` = 10% of the page width, and spaces its lines in fractions of it. Change spacing there, not with one-off values.
- The plate's caption names the place; the word page then shows only `05 / 50`. On phones, where there is no plate, the word page shows the place too.

### Flow.tsx

- Four motions: blobs, ripple swirl, streaks and soft dots. Eight palettes.
- `look(i)` picks the motion and palette for word `i`, so neighbouring pages differ. The cover uses `index = 51`.
- Each run creates a fresh canvas. This is needed because React's development mode mounts components twice, and a released WebGL context can't be reused.
- Capped at about 30 fps. Draws a single frame when the user prefers reduced motion.

### voice.ts

- Uses ElevenLabs files when `manifest.json` lists the word.
- Otherwise falls back to the browser's `speechSynthesis` and estimates when each letter is spoken.

## Design decisions (keep these)

- **Palette:**
  - cream room `#f3ecdd`;
  - paper `#fbf7ee`;
  - navy ink `#1d2448`;
  - periwinkle cover `#8d9ee6`;
  - orange accent `#f0813a`.
- **Fonts:** EB Garamond for display and reading type, Hanken Grotesk for UI labels, loaded only on this route in `page.tsx` as `--nw-serif` and `--nw-sans` (Newsreader and Inter were dropped as too generic). Garamond sets small, so its sizes run about 10% larger than the old Newsreader ones.
- **Pictures on the left pages:** animated gradients, not illustrations. The user rejected inconsistent AI illustrations, so don't bring them back unless asked.
- **No kitsch props:** no drawn stamps, airmail stripes, postmarks or handwriting fonts.
- **No Figma AI credits left.** Don't call image generation tools.
- **Copy:** no author name on the cover. The corner credit still says "Collected and designed by Anushka Kelkar."
- **Motion:** respect reduced motion, use custom easing, and use `scale(0.97)` on press. The Emil Kowalski skills are installed in `.claude/skills/`.

## Audio

The user adds `ELEVENLABS_API_KEY` and `ELEVENLABS_VOICE_ID` to `.env.local`, then runs:

```
node scripts/generate-audio.mjs
```

It writes, for each word:
- `<id>-word.mp3` and `<id>-word.json` (character timestamps);
- `<id>-meaning.mp3`;
- `<id>-ambience.mp3`.

Then it writes `manifest.json`. Files that already exist are skipped. Flags: `--only=a,b` and `--no-ambience`.

## Known issues and caveats

- **Native-speaker checks:** iktsuarpok, yaaburnee, shemomedjamo, kuleana and dadirri still need checking.
- **Dev overlay:** the Next dev indicator ("N") overlaps the bottom-left corner text. This happens in development only.
- **Arrow keys on the landing:** ← and → still turn pages while you are up on the landing, out of sight. `C` is already limited to when the book is on screen; the arrows could use the same check.
- **Browser preview lag:** in the in-app browser pane, screenshots can lag behind animations. Check state with JavaScript (inline styles or computed styles) before trusting a screenshot.

## How to check work

Run `next dev` and open `localhost:3000/no-word-for-it`. Check:
- the landing scroll at 1440×900;
- the book at 1440×900 and at phone size (375×812);
- a turn forward and a turn back;
- a deep link such as `#komorebi`, after a full reload.

## Planned next chats (in order)

1. ~~**Navigation:**~~ done:
   - top-left "No Word For It" wordmark that scrolls back to the landing;
   - always-visible Contents button (keyboard shortcut `C`) that opens the 50 words grouped by region.
2. **Audio:** mostly done.
   - Done: the page-turn sound is made in code (`sfx.ts`) and rises in pitch the faster you flick. Ambience fade-in was already wired in `Book.tsx`.
   - Left: the user runs `scripts/generate-audio.mjs` with a woman's ElevenLabs voice. Ambience costs far more credits than the voice (sound effects are billed per second), so `--no-ambience` is the cheap first run.
3. ~~**Voice-reactive gradients:**~~ done. `Flow` reads `voiceLevel()` each frame: the colour ripples, brightens and speeds up with loudness. ElevenLabs files are measured with an analyser; the browser voice can't be, so it is estimated from letter timings. Desktop only: on phones the gradient is a still CSS band.
4. **Say it back:** the reader holds a button and says the word; the microphone captures it and the site scores the pronunciation letter by letter, inking the letters as the narrator's voice does now.
5. **Process page:** the case study write-up covering the decisions, how the letters sync to the voice, the page bend, and what was cut (stamps, illustrations).

Later ideas:
- a local voice for each word (ElevenLabs Voice Design);
- spoken search: describe a feeling and the book turns to the matching word;
- a share card;
- "your own word": AI coins a word for a feeling you describe;
- native-speaker recordings.
