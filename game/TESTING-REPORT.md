# Little Hands Version 4 – Testing report

Date: 7 December 2026 (UTC).

## Repository inspection and preservation

Inspected the recursive public GitHub tree and downloaded all files under `game/` from `https://github.com/infomaharajaretail/game/tree/main/game`. Before extension, repository `app.js`, `audio.js`, `lessons.js`, CSS and README matched this working project. Repository HTML additionally registered a `/game/`-specific PWA using “Little Lines” metadata. Version 4 retains static installation/offline functionality with relative scope and Little Hands metadata rather than copying that folder-specific configuration. Existing English/number SVG paths, audio media and tracing thresholds are retained.

## Language/category counts

Category entries may reference the same canonical lesson; unique totals do not double-count them.

| Language | Categories (entry counts) | Unique lessons | Guided | Free practice |
| --- | --- | ---: | ---: | ---: |
| English | Vowels (5), Consonants (21), Numbers (10) | 26 | 26 | 0 |
| Numbers | Numbers (10) | 10 | 10 | 0 |
| Tamil | உயிரெழுத்துக்கள் (12), மெய்யெழுத்துக்கள் (18), உயிர்மெய்யெழுத்துக்கள் (216), ஆயுத எழுத்து (1) | 247 | 0 | 247 |
| Telugu | అచ్చులు (16), హల్లులు (36), గుణింతాలు (576), ఒత్తులు (35), సంయుక్తాక్షరాలు (17) | 644 | 0 | 644 |
| Malayalam | സ്വരങ്ങൾ (15), വ്യഞ്ജനങ്ങൾ (36), ചില്ലക്ഷരങ്ങൾ (6), സ്വരചിഹ്നങ്ങൾ (15), കൂട്ടക്ഷരങ്ങൾ (15) | 87 | 0 | 87 |
| Kannada | ಸ್ವರಗಳು (13), ವ್ಯಂಜನಗಳು (34), ಯೋಗವಾಹಗಳು (2), ಗುಣಿತಾಕ್ಷರಗಳು (510), ಒತ್ತಕ್ಷರಗಳು (14) | 539 | 0 | 539 |
| Bengali | স্বরবর্ণ (11), ব্যঞ্জনবর্ণ (36), কারচিহ্ন (10), চিহ্ন (3), যুক্তবর্ণ (15) | 75 | 0 | 75 |
| Hindi | स्वर (13), व्यंजन (33), मात्राएँ (13), बारहखड़ी (385), संयुक्ताक्षर (4), अतिरिक्त वर्ण (2) | 415 | 0 | 415 |

**Total: 2,043 unique lessons; 36 guided tracing lessons; 2,007 native free-practice lessons.** The English Numbers category references the same 10 number lessons as the separate Numbers card.

Primary inventory: English 26; Tamil traditional 247 = 12 + 18 + 216 + 1; Telugu requested 52 = 16 + 36; Malayalam 51 = 15 vowel entries + 36 consonants; Kannada 47 = 13 + 34 (plus 2 separately classified yogavahas); Bengali 47 = 11 + 36 forms (32 base entries plus 4 additional forms, with the 3 marks separate); Hindi 46 taught entries = 13 vowel forms + 33 primary consonants, with 2 additional letters and 4 conjuncts separate. These are declared teaching conventions, not an assertion that every script has one universally agreed alphabet count.

## Automated checks

- 31 passing Vitest checks: routing, all seven languages, exact requested Tamil/Telugu/Hindi inventories, Tamil 247 total, correct Tamil/Hindi families, Malayalam/Kannada/Bengali classification, preserved English/numbers, no fabricated native stroke paths, NFC normalization, unique IDs, category reachability, all seven new defaults, saved-preference preservation, legacy progress migration and demo-only payment configuration.
- JavaScript syntax checks passed for the changed tracing, audio and lesson files.
- Preview compilation log reported build OK, with no runtime errors in browser testing.

## Actual browser flows

Chromium on the running static app (no demo server logic, no required account):

- Opened all seven languages and Numbers; opened every category and exercised every tile's real lesson-opening handler, checking nonempty content and native SVG glyph bounds. All 2,043 canonical lessons are reachable; shared category references were not counted twice.
- Drew Hindi free-practice ink in purple, changed to red, and drew again: both earlier and new SVG paths remained, with separate colour classes.
- Traced English A in its three separate genuine pointer gestures; all three lines remained, all guide coverage completed, the celebration appeared and the saved star read back after reload.
- Auto Demo produced the helper hand; drawing stopped it. Replay rendered all three paths. Clear removed ink. Next and Back changed between A and E in the English vowel category.
- Chromium touch input drew one line while a second finger rested on the board: the second touch did not create ink. Touch ended cleanly and drawing stopped the demonstration.
- Fresh settings showed music ON, music volume 35%, effects volume 65%, pronunciation ON. Background music created an active playback source after the settings interaction. Turning music OFF survived reload.
- Pronunciation: tested the missing-voice fallback on this Chromium device. A simulated device voice list separately verified `hi-IN`, the text `अ से अनार`, volume 0.85, cancellation and no speech calls when disabled. This checks the control logic, not audible native pronunciation quality.
- Support page displayed the demo placeholder without requesting a missing QR. Copy button showed UPI ID copied. No payment request/confirmation was made.
- After the service worker installed, a reload with networking disabled still showed all eight cards. Static local fallback hints remain available without a server.
- Zero JavaScript runtime errors recorded during these browser tests.

## Screen sizes and visual inspection

Tested and inspected screenshots at 360×640, 390×844, 768×1024, 1024×768, 1366×768, 1920×1080, plus 844×390 phone landscape. The native compound ढ़ौ was used to inspect combining marks and line fitting. All seven views had no horizontal scroll, no practice-page vertical scroll, no board/toolbar overlap and accessible controls. The SVG maintained its coordinate aspect ratio within the available drawing surface.

Measured drawing surfaces: about 347×332 at 360×640; 377×536 at 390×844; 565×812 at 768×1024; 771×556 at 1024×768; 1,037×556 at 1366×768; 1,469×868 at 1920×1080; 614×202 in phone landscape. Measurements precede any optional open colour palette, which occupies its own row and never overlays ink.

Home, native lesson, coloured-ink and celebration screenshots were visually reviewed as well. These are browser-emulated devices, not physical iOS/Android tablets or phones; real safe-area/browser-chrome behaviour still merits device testing.

## Content integrity and external requirements

- No verified Indian-language handwriting dataset was supplied or established. Every native lesson is explicitly free practice, with no fake stroke order, stroke numbers or direction arrows. Authentic guided native handwriting remains a content dependency, not a completed claim.
- Rare characters/conjuncts without a defensible beginner example use character-only practice. Compound lessons can use a clearly identified family word rather than falsely asserting that every combination starts that word. Across native lessons: 474 direct/containing-word examples, 1,451 family-word fallbacks and 82 character-only fallbacks. These examples have not all been reviewed by qualified native-language teachers.
- No native prerecorded pronunciation assets are supplied. Devices need an appropriate voice, or owners can add licensed local recordings. The test browser had no installed native voices; actual audio intelligibility and accent were not listened to or certified.
- Original generated music/effects/owl voice remain included; audible comfort and acoustic quality were not independently reviewed.
- No real QR/UPI information is provided; the requested demo ID is used. The missing image is deliberately replaced by a friendly placeholder.
- Bootstrap/Google Fonts are optional external styles; offline native typography depends on installed device fonts. Local core/audio caching was tested; fresh never-online offline installations and all external fonts are not guaranteed.
- Existing Lovable AI hint code is retained. Static Pages use local hints; this release does not certify the availability/quality of the hosted AI endpoint.

## Inventory and Unicode references

- Unicode 17, South and Central Asian scripts: https://www.unicode.org/versions/Unicode17.0.0/core-spec/chapter-12/ — logical consonant/sign order, virama, contextual conjuncts and Malayalam chillu encoding.
- Telugu school/primer conventions: https://desiutils.in/tools/telugu-varnamala and https://preply.com/en/blog/telugu-alphabet-guide/ — the 52-entry convention varies across primers; the exact requested list is implemented and historical additions excluded.
- Malayalam inventory/chart conventions: https://en.wikipedia.org/wiki/Malayalam_script — 15 vowel entries, 36 consonants, six chillus; rare vowel forms remain identified in the README.
- Kannada modern script inventory: https://en.wikipedia.org/wiki/Kannada_script — modern vowels/consonants and separate yogavahas.
- Bengali inventory/classification: https://en.wikipedia.org/wiki/Bengali_alphabet and https://desiutils.in/tools/bengali-varnamala — school count conventions and separate signs versus consonant forms.

References establish script inventory/composition, not authentic handwriting stroke order or professional validation of every example word.
