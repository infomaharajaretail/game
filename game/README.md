# Little Hands – Version 4

A lightweight handwriting-learning game for ages 3–7, extended from the working Version 3 game. Seven languages, numbers, category/letter selection, coloured ink, pronunciation, sound settings, demonstrations, hints and a static demo support page.

## Run locally

Extract the ZIP and open `Little-Hands-Version-4/index.html` in a modern browser. No React, npm, build step, paid API or backend is required. For service-worker caching and the most reliable audio/clipboard behaviour, serve the folder with any static web server (optional: `python3 -m http.server 8000`, then open `http://localhost:8000`).

Bootstrap 5.2.3 and Google Fonts are external stylesheet enhancements. The game's layout and functionality use its own CSS and vanilla JavaScript. Native script fonts fall back to device fonts when offline. Open it online first for the best typography. Music starts only after the first user gesture.

## Deploy to GitHub Pages

1. Upload **the contents** of `Little-Hands-Version-4/` to the chosen repository folder. Keep `index.html`, `support.html`, `css`, `js`, `assets`, `manifest.json` and `service-worker.js` together.
2. In GitHub, open Settings → Pages → Deploy from a branch; choose the branch and supported root or `/docs` publishing folder.
3. If your existing deployment keeps the game in `/game/`, replace the contents of that folder and open the published `/game/index.html` URL.
4. All asset links, the web manifest and offline scope are relative. No repository-name configuration is needed.
5. The Version 4 worker replaces older `little-lines-*` / `little-hands-*` caches. Reload once after deployment. For future releases, change the cache version in `service-worker.js`.

## Files

- `index.html`: language, category, letter and practice screens; shared settings.
- `support.html`: separate demo contribution page.
- `css/style.css`: responsive layout, themes, SVG guides, ink colours and animations.
- `js/lessons.js`: **all** language content, original English/number stroke data, native specifications and generated families.
- `js/app.js`: shared SVG tracing, navigation, coverage, hints, helper hand and celebrations.
- `js/audio.js`: shared music, effects, owl voice, lesson pronunciation and settings.
- `js/config.js`: sound defaults, saved-preference validation, progress migration, ink colour names and payment configuration.
- `js/support.js`: demo QR fallback and UPI copy.
- `js/offline.js`, `service-worker.js`, `manifest.json`: optional static offline installation.
- `assets/audio/`: complete original music, effects and owl voice files.
- `TESTING-REPORT.md`: counts, checks, references and limitations.

## Languages and inventory conventions

English, Tamil, Telugu, Malayalam, Kannada, Bengali and Hindi each have native labels, script-specific fonts, individually selectable lessons and independent progress. Numbers 0–9 are available separately and from English categories.

Primary alphabets are reported separately from signs and generated combinations:

| Language | Primary/taught inventory | Additional study categories | Unique lessons |
| --- | --- | --- | ---: |
| English | 5 vowels + 21 consonants = 26 | Numbers link (10 shared number lessons) | 26 |
| Tamil | 12 vowels + 18 mei + 216 uyirmei + 1 ayutha = 247 traditional letters | Compounds grouped in 18 families | 247 |
| Telugu | Requested convention: 16 vowels + 36 consonant entries = 52 | 576 guninthalu, 35 dead consonant forms, 17 common conjuncts | 644 |
| Malayalam | 15 vowel entries + 36 consonants = 51 | 6 chillus, 15 signs, 15 common combinations | 87 |
| Kannada | 13 vowels + 34 consonants = 47 | 2 yogavahas, 510 family entries, 14 conjuncts | 539 |
| Bengali | 11 vowels + 36 consonant forms = 47 | 10 vowel signs, 3 separate marks, 15 conjuncts | 75 |
| Hindi | 13 taught vowel forms + 33 primary consonants = 46 | 13 matras, 385 barakhadi entries, 4 conjuncts, 2 additional letters | 415 |
| Numbers | 0–9 | Shared original tracing engine | 10 |

**Total: 2,043 unique lessons; 36 guided and 2,007 free-practice.** Categories can share a canonical lesson (for example क appears both in consonants and Barakhadi), so adding category counts is not a unique-letter count.

Telugu follows the user's explicitly enumerated 52-entry convention. క్ష is structurally a conjunct but is included among its requested 36 entries; ఱ and rare vocalic vowels are retained because they were explicitly requested. Historical ౘ/ౙ are not added. The consonant-form category shows visible virama forms, not standalone fabricated subjoined shapes; common conjuncts show their contextual forms.

Malayalam uses the 15-entry school-chart convention including rare ൠ and ഌ, 36 consonants and the six encoded chillu letters. Rare vocalic ൡ is not added to the primary inventory; its dependent sign is available in the separate signs category. Kannada uses 13 modern vowels, 34 consonants and two separately classified yogavahas. Bengali keeps the three appended primer marks out of the consonant count; the 36 consonant forms comprise 32 base entries plus ড়, ঢ়, য় and ৎ. Hindi's 13 taught vowel forms include अं and अः; these are not claimed to be 13 independent Unicode vowel letters.

## Add a language or update words

In `js/lessons.js`, extend the `specifications` array with a code, native/English name, locale, font, inventory strings, dependent-sign list, category labels and lexicon. Add its font to the HTML font link. Extend the shared category-construction branch only for a genuinely new category pattern; never create a separate drawing engine.

Lexicon rows use `letter;native word;English meaning;emoji`, separated by `|`. Edit these rows to improve teaching examples. A letter can occur inside a word instead of at its beginning, especially for rare consonants. Family lessons use a clearly labelled family word when a specific example is unavailable. Rare lessons with no common beginner word show character practice, not a fabricated word. Native-speaker educational review is still recommended; this release does not claim every example was professionally validated.

NFC-normalized letter strings produce stable `language-u<codepoints>` IDs. Categories reference those IDs and share lessons rather than duplicate them. Tamil combines a **pulli-free base** with the 12 dependent-sign choices. Other scripts combine live consonants with dependent signs in logical Unicode order; the font positions marks visually. Do not concatenate independent vowel letters to form syllables.

## Add letters and verified handwriting strokes

The original English A–Z and 0–9 remain in their existing lesson arrays. Example:

```js
{ letter: "A", word: "Apple", meaning: "Apple", image: "🍎",
  strokes: strokes("M50 15 L22 85", "M50 15 L78 85", "M33 58 L67 58") }
```

For a native lesson, supply verified data in the final language lesson object after generation (or extend the content-only specification to carry it):

```js
const lang = LITTLE_HANDS_LANGUAGES.find((l) => l.code === "hi");
const item = lang && lang.lessons.find((l) => l.letter === "क");
if (item) {
  // Only use paths transcribed from an authoritative handwriting reference.
  // item.strokes = strokes(verifiedPath1, verifiedPath2);
  // item.placeholder = false;
}
```

Use absolute M/L/C/Q SVG commands on the 100 × 100 grid. Record the reference and authentic order, direction, starts and ends; Devanagari's headline must follow that reference, not a made-up rule. The stroke helper numbers paths and extracts endpoints. Never turn font outlines into pretend handwriting order.

**Every Tamil, Telugu, Malayalam, Kannada, Bengali and Hindi lesson currently uses free practice.** It displays a native reference glyph and Free practice label, has no invented arrows/numbers, and uses the existing free-drawing completion threshold. Verified native stroke data remains an external content requirement. Help provides encouragement in free practice; Replay and Arrows are disabled there.

## Pronunciation and recordings

Letter pronunciation is independent of owl voice and effects. It defaults on, supports a separate volume slider and cancels previous speech on lesson change. The speaker button replays the current lesson. Hindi word lessons use `अ से अनार`; other scripts use letter, pause, native example word, and English uses `A for Apple`.

Only matching voices are used: `en-IN` (or another English voice), `ta-IN`, `te-IN`, `ml-IN`, `kn-IN`, `bn-IN`, `hi-IN`. Voice availability depends on the device. The app waits briefly for asynchronously loaded voices; if none match, it shows an availability message and remains usable. It never substitutes a wrong-language voice. Dotted-circle signs are pronounced in a consonant context.

To add prerecorded pronunciation, put a licensed recording in `assets/audio/`, then set `lesson.audio = "your-recording.mp3"` on the canonical lesson. This filename is relative to `assets/audio/`; the shared audio engine uses it when matching speech synthesis is unavailable. Add new required files to the service worker cache list. No native pronunciation recordings are bundled in this release.

## Music and effects

Replace local files without changing their names, or edit filenames in `js/audio.js`:

- `music.wav`: quiet 16-second instrumental; Web Audio loops gaplessly, with `<audio loop>` fallback.
- `click.mp3`, `back.mp3`, `clear.mp3`, `success.mp3`, `stars.mp3`.
- `voice-great-job.mp3`, `voice-wonderful.mp3`, `voice-keep-going.mp3`, `voice-fantastic.mp3`.

The original generated recordings are retained. New-device defaults: music ON at 35%, effects ON at 65%, owl voice ON, Auto Demo ON and pronunciation ON. Existing saved values are preserved. Update only defaults in `js/config.js`; do not overwrite stored preferences. First interaction unlocks playback; browsers may still block audio in some settings. All media failures are nonfatal.

## Drawing colours and progress

Ten named swatches affect **new** SVG ink paths only; existing strokes and original guides do not change. Colour is saved independently under `littleHandsColour`. Settings stay under `littleHandsSound`, hints under `littleHandsHints`, and progress under `littleHandsProgress`.

Old numeric-index progress migrates using the original en/num/ta/te lesson order. New progress uses stable IDs. A deployment on a different origin cannot access preferences stored on the old origin. Drawings remain across pointer interactions within a lesson; they are intentionally reset when changing lessons or pressing Clear.

## Configure the support QR and UPI ID

Edit `window.LittleHandsConfig.payment` in `js/config.js`:

```js
payment: {
  qrImage: "assets/images/static-qrimage.png",
  upiId: "demo-upiid",
  enabled: true,
  demo: true
}
```

The default is **demo only**. There is deliberately no real QR or payment credential; a friendly placeholder is rendered without a broken image request. To configure genuine voluntary contributions later, supply your own QR file and UPI ID and set `demo: false`. Serve over HTTP/HTTPS for QR loading; a `file://` launch retains the safe placeholder. Set `enabled: false` to disable contribution copying. This page never collects banking data, integrates a gateway or reports payment success.

## Hints, offline operation and limitations

The static ZIP works without any backend. On GitHub Pages it uses built-in encouraging hints without attempting an unavailable AI endpoint. Inside the Lovable app, the existing `/api/hint` integration is retained, with local fallback on failure. No API keys are bundled.

The service worker caches local core files and audio after a successful HTTP/HTTPS visit. External Bootstrap/fonts are not guaranteed offline; device fonts remain important. `file://` cannot run a service worker and clipboard permissions vary. No payments, login, cloud storage or paid TTS are introduced. See the testing report for exact verification and outstanding content limitations.
