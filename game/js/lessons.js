/* =====================================================================
 * Little Hands – lesson data (content only, no app logic)
 * ---------------------------------------------------------------------
 * Every language is one object in LITTLE_HANDS_LANGUAGES.
 * Every lesson = one letter. Strokes are drawn on a 100 x 100 grid
 * (0,0 = top-left). Write each stroke with stroke("SVG path").
 * The helper reads the start + end coordinates from the path, so the
 * stored data always contains: number, start, end, path, direction.
 * ===================================================================== */

/** Build one stroke object from an SVG path string (absolute commands). */
function stroke(path) {
  const nums = path.match(/-?\d+(\.\d+)?/g).map(Number);
  return {
    path: path,
    start: { x: nums[0], y: nums[1] },
    end: { x: nums[nums.length - 2], y: nums[nums.length - 1] },
    direction: "forward" // arrows follow the path from start to end
  };
}

/** Number strokes 1..n in writing order. */
function strokes() {
  return Array.from(arguments).map(function (s, i) {
    return Object.assign({ number: i + 1 }, stroke(s));
  });
}

const EN_UI = {
  instructions: "Start at the green dot and follow the arrows!",
  freeDraw: "Look at the letter and draw it!",
  praise: ["Great job!", "Wonderful!", "Keep going!", "You are doing amazing!", "Super star!"],
  done: "You did it!",
  another: "Let's try another letter!",
  placeholderNote: ""
};

const LITTLE_HANDS_LANGUAGES = [
  {
    code: "en",
    category: "alphabets",
    name: "English",
    nativeLabel: "English",
    sample: "Aa",
    theme: "sky",
    fontFamily: "'Baloo 2', 'Fredoka', system-ui, sans-serif",
    ui: EN_UI,
    lessons: [
      { letter: "A", word: "Apple", meaning: "Apple", image: "🍎", strokes: strokes("M50 15 L22 85", "M50 15 L78 85", "M33 58 L67 58") },
      { letter: "B", word: "Ball", meaning: "Ball", image: "⚽", strokes: strokes("M30 15 L30 85", "M30 15 C70 15 70 50 30 50", "M30 50 C78 50 78 85 30 85") },
      { letter: "C", word: "Cat", meaning: "Cat", image: "🐱", strokes: strokes("M72 25 C55 8 22 18 22 50 C22 82 55 92 72 75") },
      { letter: "D", word: "Dog", meaning: "Dog", image: "🐶", strokes: strokes("M30 15 L30 85", "M30 15 C82 15 82 85 30 85") },
      { letter: "E", word: "Elephant", meaning: "Elephant", image: "🐘", strokes: strokes("M30 15 L30 85", "M30 15 L72 15", "M30 50 L65 50", "M30 85 L72 85") },
      { letter: "F", word: "Fish", meaning: "Fish", image: "🐟", strokes: strokes("M30 15 L30 85", "M30 15 L72 15", "M30 50 L65 50") },
      { letter: "G", word: "Grapes", meaning: "Grapes", image: "🍇", strokes: strokes("M72 25 C55 8 22 18 22 50 C22 82 60 92 74 70 L74 55", "M56 55 L74 55") },
      { letter: "H", word: "House", meaning: "House", image: "🏠", strokes: strokes("M28 15 L28 85", "M72 15 L72 85", "M28 50 L72 50") },
      { letter: "I", word: "Ice cream", meaning: "Ice cream", image: "🍦", strokes: strokes("M50 15 L50 85", "M34 15 L66 15", "M34 85 L66 85") },
      { letter: "J", word: "Juice", meaning: "Juice", image: "🧃", strokes: strokes("M65 15 L65 68 C65 90 30 90 30 70", "M45 15 L80 15") },
      { letter: "K", word: "Kite", meaning: "Kite", image: "🪁", strokes: strokes("M30 15 L30 85", "M72 15 L30 55", "M42 46 L74 85") },
      { letter: "L", word: "Lion", meaning: "Lion", image: "🦁", strokes: strokes("M32 15 L32 85", "M32 85 L72 85") },
      { letter: "M", word: "Moon", meaning: "Moon", image: "🌙", strokes: strokes("M22 85 L22 15", "M22 15 L50 60", "M50 60 L78 15", "M78 15 L78 85") },
      { letter: "N", word: "Nest", meaning: "Nest", image: "🪺", strokes: strokes("M27 85 L27 15", "M27 15 L73 85", "M73 85 L73 15") },
      { letter: "O", word: "Orange", meaning: "Orange", image: "🍊", strokes: strokes("M50 15 C12 15 12 85 50 85 C88 85 88 15 50 15") },
      { letter: "P", word: "Parrot", meaning: "Parrot", image: "🦜", strokes: strokes("M30 15 L30 85", "M30 15 C76 15 76 52 30 52") },
      { letter: "Q", word: "Queen", meaning: "Queen", image: "👸", strokes: strokes("M50 15 C12 15 12 85 50 85 C88 85 88 15 50 15", "M58 66 L78 88") },
      { letter: "R", word: "Rabbit", meaning: "Rabbit", image: "🐰", strokes: strokes("M30 15 L30 85", "M30 15 C76 15 76 52 30 52", "M45 52 L74 85") },
      { letter: "S", word: "Sun", meaning: "Sun", image: "☀️", strokes: strokes("M70 25 C60 10 28 12 30 32 C32 50 70 48 70 68 C70 90 34 90 28 75") },
      { letter: "T", word: "Tree", meaning: "Tree", image: "🌳", strokes: strokes("M22 15 L78 15", "M50 15 L50 85") },
      { letter: "U", word: "Umbrella", meaning: "Umbrella", image: "☂️", strokes: strokes("M27 15 L27 62 C27 92 73 92 73 62 L73 15") },
      { letter: "V", word: "Van", meaning: "Van", image: "🚐", strokes: strokes("M22 15 L50 85", "M50 85 L78 15") },
      { letter: "W", word: "Whale", meaning: "Whale", image: "🐳", strokes: strokes("M15 15 L32 85", "M32 85 L50 35", "M50 35 L68 85", "M68 85 L85 15") },
      { letter: "X", word: "Xylophone", meaning: "Xylophone", image: "🎼", strokes: strokes("M25 15 L75 85", "M75 15 L25 85") },
      { letter: "Y", word: "Yo-yo", meaning: "Yo-yo", image: "🪀", strokes: strokes("M25 15 L50 50", "M75 15 L50 50", "M50 50 L50 85") },
      { letter: "Z", word: "Zebra", meaning: "Zebra", image: "🦓", strokes: strokes("M25 15 L75 15", "M75 15 L25 85", "M25 85 L75 85") }
    ]
  },


  /* NUMBERS 0–9 – same tracing engine, same data shape as letters. */
  {
    code: "num",
    category: "numbers",
    name: "Numbers",
    nativeLabel: "Numbers",
    sample: "123",
    theme: "mango",
    fontFamily: "'Baloo 2', 'Fredoka', system-ui, sans-serif",
    ui: EN_UI,
    lessons: [
      { letter: "0", word: "Zero", meaning: "Zero – an empty jar", image: "🫙", strokes: strokes("M50 15 C20 15 20 85 50 85 C80 85 80 15 50 15") },
      { letter: "1", word: "One", meaning: "One Sun", image: "☀️", strokes: strokes("M36 28 L52 15 L52 85") },
      { letter: "2", word: "Two", meaning: "Two Apples", image: "🍎🍎", strokes: strokes("M28 30 C30 10 72 10 72 33 C72 52 40 65 28 85 L74 85") },
      { letter: "3", word: "Three", meaning: "Three Stars", image: "⭐⭐⭐", strokes: strokes("M30 24 C44 8 72 14 70 33 C68 47 54 50 46 50 C70 50 76 70 68 80 C58 92 34 90 28 78") },
      { letter: "4", word: "Four", meaning: "Four Balloons", image: "🎈🎈🎈🎈", strokes: strokes("M58 15 L24 62 L78 62", "M60 15 L60 85") },
      { letter: "5", word: "Five", meaning: "Five Flowers", image: "🌸🌸🌸🌸🌸", strokes: strokes("M34 15 L31 47 C50 38 72 45 72 64 C72 88 40 92 28 78", "M34 15 L70 15") },
      { letter: "6", word: "Six", meaning: "Six Fish", image: "🐟🐟🐟🐟🐟🐟", strokes: strokes("M66 18 C40 10 26 35 27 60 C28 88 72 88 72 63 C72 42 34 42 28 62") },
      { letter: "7", word: "Seven", meaning: "Seven Ladybugs", image: "🐞🐞🐞🐞🐞🐞🐞", strokes: strokes("M28 15 L72 15 L42 85") },
      { letter: "8", word: "Eight", meaning: "Eight Butterflies", image: "🦋🦋🦋🦋🦋🦋🦋🦋", strokes: strokes("M50 15 C28 15 28 48 50 50 C74 52 74 85 50 85 C26 85 26 52 50 50 C72 48 72 15 50 15") },
      { letter: "9", word: "Nine", meaning: "Nine Balls", image: "⚽⚽⚽⚽⚽⚽⚽⚽⚽", strokes: strokes("M70 32 C66 12 30 12 30 34 C30 56 70 54 70 32 L70 85") }
    ]
  },

  /* ------------------------------------------------------------------
   * TAMIL – PLACEHOLDER STROKES
   * Verified handwriting stroke data is NOT yet available, so these
   * lessons have `placeholder: true` and `strokes: []`. The child sees
   * the real letter as a faint reference and can practise freely.
   * TO ADD VERIFIED DATA: replace `strokes: []` with
   *   strokes("M.. ..", "M.. ..")  (taken from a verified Tamil
   *   handwriting source, in authentic order) and remove `placeholder`.
   * ------------------------------------------------------------------ */
  {
    code: "ta",
    category: "alphabets",
    name: "Tamil",
    nativeLabel: "தமிழ்",
    sample: "அ",
    theme: "mango",
    fontFamily: "'Noto Sans Tamil', 'Latha', 'Tamil Sangam MN', sans-serif",
    ui: {
      instructions: "பச்சை புள்ளியில் தொடங்கி அம்புக்குறியைப் பின்பற்று!",
      freeDraw: "எழுத்தைப் பார்த்து எழுது!",
      praise: ["அருமை!", "மிகச் சிறப்பு!", "தொடர்ந்து எழுது!", "நீ அசத்துகிறாய்!"],
      done: "நீ செய்துவிட்டாய்!",
      another: "அடுத்த எழுத்தை முயற்சிப்போம்!",
      placeholderNote: "Guided strokes coming soon – practise freely"
    },
    lessons: [
      { letter: "அ", word: "அம்மா", meaning: "Mother", image: "👩", placeholder: true, strokes: [] },
      { letter: "ஆ", word: "ஆடு", meaning: "Goat", image: "🐐", placeholder: true, strokes: [] },
      { letter: "இ", word: "இலை", meaning: "Leaf", image: "🍃", placeholder: true, strokes: [] },
      { letter: "ஈ", word: "ஈ", meaning: "Fly", image: "🪰", placeholder: true, strokes: [] },
      { letter: "உ", word: "உடை", meaning: "Dress", image: "👗", placeholder: true, strokes: [] }
    ]
  },

  /* TELUGU – PLACEHOLDER STROKES (same rules as Tamil above) */
  {
    code: "te",
    category: "alphabets",
    name: "Telugu",
    nativeLabel: "తెలుగు",
    sample: "అ",
    theme: "berry",
    fontFamily: "'Noto Sans Telugu', 'Gautami', 'Telugu Sangam MN', sans-serif",
    ui: {
      instructions: "ఆకుపచ్చ చుక్క నుండి మొదలుపెట్టి బాణాలను అనుసరించు!",
      freeDraw: "అక్షరాన్ని చూసి రాయి!",
      praise: ["చాలా బాగుంది!", "అద్భుతం!", "ఇంకా రాయి!", "నువ్వు అదరగొడుతున్నావు!"],
      done: "నువ్వు సాధించావు!",
      another: "ఇంకో అక్షరం ప్రయత్నిద్దాం!",
      placeholderNote: "Guided strokes coming soon – practise freely"
    },
    lessons: [
      { letter: "అ", word: "అమ్మ", meaning: "Mother", image: "👩", placeholder: true, strokes: [] },
      { letter: "ఆ", word: "ఆవు", meaning: "Cow", image: "🐄", placeholder: true, strokes: [] },
      { letter: "ఇ", word: "ఇల్లు", meaning: "House", image: "🏠", placeholder: true, strokes: [] },
      { letter: "ఈ", word: "ఈగ", meaning: "Fly", image: "🪰", placeholder: true, strokes: [] },
      { letter: "ఉ", word: "ఉడుత", meaning: "Squirrel", image: "🐿️", placeholder: true, strokes: [] }
    ]
  }
];

/* Version 4: canonical lessons are unique per language. Categories reference IDs.
 * Unicode strings use NFC and consonant + dependent sign (never vowel letters).
 * Existing paths are reused; new native lessons are deliberately free practice. */
(function () {
  const split = (s) => s.trim().split(/\s+/);
  const lexicon = (s) => Object.fromEntries(s.split("|").map((row) => {
    const [letter, word, meaning, image] = row.split(";");
    return [letter.normalize("NFC"), { word, meaning, image: image || "📖" }];
  }));
  const specifications = [
    { code: "ta", name: "Tamil", nativeLabel: "தமிழ்", sample: "அ", theme: "mango", locale: "ta-IN", font: "Tamil", icon: "🥭",
      vowels: "அ ஆ இ ஈ உ ஊ எ ஏ ஐ ஒ ஓ ஔ", consonants: "க ங ச ஞ ட ண த ந ப ம ய ர ல வ ழ ள ற ன", virama: "்",
      signs: ["", "ா", "ி", "ீ", "ு", "ூ", "ெ", "ே", "ை", "ொ", "ோ", "ௌ"],
      labels: ["உயிரெழுத்துக்கள்", "மெய்யெழுத்துக்கள்", "உயிர்மெய்யெழுத்துக்கள்", "ஆயுத எழுத்து"],
      words: "அ;அம்மா;Mother;👩|ஆ;ஆடு;Goat;🐐|இ;இலை;Leaf;🍃|ஈ;ஈ;Fly;🪰|உ;உடை;Dress;👗|ஊ;ஊஞ்சல்;Swing;🛝|எ;எலி;Mouse;🐭|ஏ;ஏணி;Ladder;🪜|ஐ;ஐந்து;Five;🖐️|ஒ;ஒட்டகம்;Camel;🐪|ஓ;ஓடம்;Boat;⛵|ஔ;ஔவை;Avvai, poet;📖|க;கப்பல்;Ship;🚢|ங;சிங்கம்;Lion;🦁|ச;சங்கு;Conch;🐚|ஞ;ஞாயிறு;Sunday;☀️|ட;படம்;Picture;🖼️|ண;அணில்;Squirrel;🐿️|த;தாமரை;Lotus;🪷|ந;நரி;Fox;🦊|ப;பந்து;Ball;⚽|ம;மரம்;Tree;🌳|ய;யானை;Elephant;🐘|ர;ரயில்;Train;🚂|ல;இலை;Leaf;🍃|வ;வானம்;Sky;🌤️|ழ;பழம்;Fruit;🍌|ள;வளை;Bangle;⭕|ற;பறவை;Bird;🐦|ன;மீன்;Fish;🐟|ஃ;எஃகு;Steel;🥄" },
    { code: "te", name: "Telugu", nativeLabel: "తెలుగు", sample: "అ", theme: "berry", locale: "te-IN", font: "Telugu", icon: "🪁",
      vowels: "అ ఆ ఇ ఈ ఉ ఊ ఋ ౠ ఌ ౡ ఎ ఏ ఐ ఒ ఓ ఔ", consonants: "క ఖ గ ఘ ఙ చ ఛ జ ఝ ఞ ట ఠ డ ఢ ణ త థ ద ధ న ప ఫ బ భ మ య ర ల వ శ ష స హ ళ క్ష ఱ", virama: "్",
      signs: ["", "ా", "ి", "ీ", "ు", "ూ", "ృ", "ౄ", "ౢ", "ౣ", "ె", "ే", "ై", "ొ", "ో", "ౌ"], labels: ["అచ్చులు", "హల్లులు", "గుణింతాలు", "ఒత్తులు"],
      conjuncts: "క్క గ్గ చ్చ జ్జ ట్ట డ్డ త్త ద్ద న్న ప్ప బ్బ మ్మ ల్ల వ్వ శ్ర త్ర జ్ఞ",
      words: "అ;అమ్మ;Mother;👩|ఆ;ఆవు;Cow;🐄|ఇ;ఇల్లు;House;🏠|ఈ;ఈగ;Fly;🪰|ఉ;ఉడుత;Squirrel;🐿️|ఊ;ఊయల;Swing;🛝|ఋ;ఋషి;Sage;🧘|ఎ;ఎలుక;Mouse;🐭|ఏ;ఏనుగు;Elephant;🐘|ఐ;ఐదు;Five;🖐️|ఒ;ఒంటె;Camel;🐪|ఓ;ఓడ;Ship;🚢|ఔ;ఔషధం;Medicine;💊|క;కలము;Pen;🖊️|ఖ;ఖడ్గం;Sword;⚔️|గ;గడియారం;Clock;🕒|ఘ;ఘంట;Bell;🔔|ఙ;వాఙ్మయం;Literature;📚|చ;చిలుక;Parrot;🦜|ఛ;ఛత్రం;Umbrella;☂️|జ;జడ;Braid;👧|ఝ;ఝరి;Stream;🏞️|ఞ;జ్ఞానం;Knowledge;📚|ట;టమాటా;Tomato;🍅|ఠ;కంఠం;Throat;🗣️|డ;డబ్బా;Box;📦|ఢ;ఢంకా;Drum;🥁|ణ;వీణ;Veena;🎵|త;తలుపు;Door;🚪|థ;రథం;Chariot;🛞|ద;దానిమ్మ;Pomegranate;🍎|ధ;ధనుస్సు;Bow;🏹|న;నక్షత్రం;Star;⭐|ప;పలక;Slate;📝|ఫ;ఫలం;Fruit;🍌|బ;బంతి;Ball;⚽|భ;భూమి;Earth;🌍|మ;మామిడి;Mango;🥭|య;యానము;Vehicle;🚗|ర;రైలు;Train;🚂|ల;లత;Vine;🌿|వ;వాన;Rain;🌧️|శ;శంఖం;Conch;🐚|ష;షట్కోణం;Hexagon;🔷|స;సూర్యుడు;Sun;☀️|హ;హంస;Swan;🦢|ళ;తాళం;Lock;🔒|క్ష;క్షీరం;Milk;🥛" },
    { code: "ml", name: "Malayalam", nativeLabel: "മലയാളം", sample: "അ", theme: "mint", locale: "ml-IN", font: "Malayalam", icon: "🥥",
      vowels: "അ ആ ഇ ഈ ഉ ഊ ഋ ൠ ഌ എ ഏ ഐ ഒ ഓ ഔ", consonants: "ക ഖ ഗ ഘ ങ ച ഛ ജ ഝ ഞ ട ഠ ഡ ഢ ണ ത ഥ ദ ധ ന പ ഫ ബ ഭ മ യ ര ല വ ശ ഷ സ ഹ ള ഴ റ", virama: "്",
      signs: ["", "ാ", "ി", "ീ", "ു", "ൂ", "ൃ", "െ", "േ", "ൈ", "ൊ", "ോ", "ൗ"], labels: ["സ്വരങ്ങൾ", "വ്യഞ്ജനങ്ങൾ", "ചില്ലക്ഷരങ്ങൾ", "സ്വരചിഹ്നങ്ങൾ"],
      chillus: "ൺ ൻ ർ ൽ ൾ ൿ", conjuncts: "ക്ക ങ്ങ ച്ച ഞ്ച ഞ്ഞ ട്ട ണ്ണ ത്ത ന്ത ന്ന പ്പ മ്മ ല്ല ക്ഷ ശ്ര",
      words: "അ;അമ്മ;Mother;👩|ആ;ആന;Elephant;🐘|ഇ;ഇല;Leaf;🍃|ഈ;ഈച്ച;Fly;🪰|ഉ;ഉറുമ്പ്;Ant;🐜|ഊ;ഊഞ്ഞാൽ;Swing;🛝|ഋ;ഋഷി;Sage;🧘|എ;എലി;Mouse;🐭|ഏ;ഏണി;Ladder;🪜|ഐ;ഐശ്വര്യം;Prosperity;🌟|ഒ;ഒട്ടകം;Camel;🐪|ഓ;ഓണം;Onam;🌸|ഔ;ഔഷധം;Medicine;💊|ക;കാക്ക;Crow;🐦‍⬛|ഖ;ഖനി;Mine;⛏️|ഗ;ഗാനം;Song;🎵|ഘ;ഘടികാരം;Clock;🕒|ങ;മാങ്ങ;Mango;🥭|ച;ചക്ക;Jackfruit;🌳|ഛ;ഛത്രം;Umbrella;☂️|ജ;ജലം;Water;💧|ഝ;ഝടിതി;Quickly;⚡|ഞ;ഞണ്ട്;Crab;🦀|ട;പട്ടം;Kite;🪁|ഠ;പാഠം;Lesson;📖|ഡ;ഡപ്പി;Small box;📦|ഢ;ദൃഢം;Firm;💪|ണ;മണം;Fragrance;🌸|ത;തത്ത;Parrot;🦜|ഥ;രഥം;Chariot;🛞|ദ;ദീപം;Lamp;🪔|ധ;ധനം;Wealth;🪙|ന;നക്ഷത്രം;Star;⭐|പ;പശു;Cow;🐄|ഫ;ഫലം;Fruit;🍌|ബ;ബലൂൺ;Balloon;🎈|ഭ;ഭൂമി;Earth;🌍|മ;മരം;Tree;🌳|യ;യാത്ര;Journey;🚂|ര;രവി;Sun;☀️|ല;ലത;Vine;🌿|വ;വീട്;House;🏠|ശ;ശലഭം;Butterfly;🦋|ഷ;ഷട്കോണം;Hexagon;🔷|സ;സിംഹം;Lion;🦁|ഹ;ഹംസം;Swan;🦢|ള;വള;Bangle;⭕|ഴ;മഴ;Rain;🌧️|റ;റോസ്;Rose;🌹|ൺ;മൺ;Soil;🌱|ൻ;മീൻ;Fish;🐟|ർ;അവർ;They;👫|ൽ;പാൽ;Milk;🥛|ൾ;വാൾ;Sword;⚔️" },
    { code: "kn", name: "Kannada", nativeLabel: "ಕನ್ನಡ", sample: "ಅ", theme: "lilac", locale: "kn-IN", font: "Kannada", icon: "🌻",
      vowels: "ಅ ಆ ಇ ಈ ಉ ಊ ಋ ಎ ಏ ಐ ಒ ಓ ಔ", consonants: "ಕ ಖ ಗ ಘ ಙ ಚ ಛ ಜ ಝ ಞ ಟ ಠ ಡ ಢ ಣ ತ ಥ ದ ಧ ನ ಪ ಫ ಬ ಭ ಮ ಯ ರ ಲ ವ ಶ ಷ ಸ ಹ ಳ", virama: "್",
      signs: ["", "ಾ", "ಿ", "ೀ", "ು", "ೂ", "ೃ", "ೆ", "ೇ", "ೈ", "ೊ", "ೋ", "ೌ", "ಂ", "ಃ"], labels: ["ಸ್ವರಗಳು", "ವ್ಯಂಜನಗಳು", "ಯೋಗವಾಹಗಳು", "ಗುಣಿತಾಕ್ಷರಗಳು"],
      conjuncts: "ಕ್ಕ ಗ್ಗ ಚ್ಚ ಜ್ಜ ಟ್ಟ ಣ್ಣ ತ್ತ ನ್ನ ಪ್ಪ ಮ್ಮ ಲ್ಲ ಕ್ಷ ಜ್ಞ ಶ್ರ",
      words: "ಅ;ಅಮ್ಮ;Mother;👩|ಆ;ಆನೆ;Elephant;🐘|ಇ;ಇಲಿ;Mouse;🐭|ಈ;ಈರುಳ್ಳಿ;Onion;🧅|ಉ;ಉಡುಪು;Clothes;👕|ಊ;ಊಟ;Meal;🍲|ಋ;ಋಷಿ;Sage;🧘|ಎ;ಎಲೆ;Leaf;🍃|ಏ;ಏಣಿ;Ladder;🪜|ಐ;ಐದು;Five;🖐️|ಒ;ಒಂಟೆ;Camel;🐪|ಓ;ಓದು;Reading;📖|ಔ;ಔಷಧಿ;Medicine;💊|ಕ;ಕಮಲ;Lotus;🪷|ಖ;ಖಡ್ಗ;Sword;⚔️|ಗ;ಗಡಿಯಾರ;Clock;🕒|ಘ;ಘಂಟೆ;Bell;🔔|ಙ;ವಾಙ್ಮಯ;Literature;📚|ಚ;ಚಿಟ್ಟೆ;Butterfly;🦋|ಛ;ಛತ್ರಿ;Umbrella;☂️|ಜ;ಜಿಂಕೆ;Deer;🦌|ಝ;ಝರಿ;Stream;🏞️|ಞ;ಜ್ಞಾನ;Knowledge;📚|ಟ;ಟೊಮೇಟೊ;Tomato;🍅|ಠ;ಪಾಠ;Lesson;📖|ಡ;ಡಬ್ಬಿ;Box;📦|ಢ;ಢಮರುಗ;Drum;🥁|ಣ;ಹಣ್ಣು;Fruit;🍌|ತ;ತಾಯಿ;Mother;👩|ಥ;ರಥ;Chariot;🛞|ದ;ದೀಪ;Lamp;🪔|ಧ;ಧನ;Wealth;🪙|ನ;ನಾಯಿ;Dog;🐶|ಪ;ಪತಂಗ;Kite;🪁|ಫ;ಫಲ;Fruit;🍌|ಬ;ಬಾಳೆ;Banana;🍌|ಭ;ಭೂಮಿ;Earth;🌍|ಮ;ಮರ;Tree;🌳|ಯ;ಯಾನ;Journey;🚗|ರ;ರೈಲು;Train;🚂|ಲ;ಲತೆ;Vine;🌿|ವ;ವನ;Forest;🌳|ಶ;ಶಂಖ;Conch;🐚|ಷ;ಷಟ್ಕೋನ;Hexagon;🔷|ಸ;ಸಿಂಹ;Lion;🦁|ಹ;ಹಸು;Cow;🐄|ಳ;ಬಳೆ;Bangle;⭕|ಅಂ;ಅಂಗಿ;Shirt;👕|ಅಃ;ದುಃಖ;Sadness;😔" },
    { code: "bn", name: "Bengali", nativeLabel: "বাংলা", sample: "অ", theme: "orange", locale: "bn-IN", font: "Bengali", icon: "🐯",
      vowels: "অ আ ই ঈ উ ঊ ঋ এ ঐ ও ঔ", consonants: "ক খ গ ঘ ঙ চ ছ জ ঝ ঞ ট ঠ ড ঢ ণ ত থ দ ধ ন প ফ ব ভ ম য র ল শ ষ স হ ড় ঢ় য় ৎ", virama: "্",
      signs: ["", "া", "ি", "ী", "ু", "ূ", "ৃ", "ে", "ৈ", "ো", "ৌ"], labels: ["স্বরবর্ণ", "ব্যঞ্জনবর্ণ", "কারচিহ্ন", "যুক্তবর্ণ"],
      conjuncts: "ক্ষ জ্ঞ ত্র শ্র ক্ক ঙ্ক ঙ্গ ঞ্চ ঞ্জ ট্ট ন্ত ন্দ ম্প ম্ব ল্ল", marks: "ং ঃ ঁ",
      words: "অ;অজগর;Python;🐍|আ;আম;Mango;🥭|ই;ইঁদুর;Mouse;🐭|ঈ;ঈগল;Eagle;🦅|উ;উট;Camel;🐪|ঊ;ঊষা;Dawn;🌅|ঋ;ঋষি;Sage;🧘|এ;এক;One;☀️|ঐ;ঐক্য;Unity;🤝|ও;ওল;Yam;🥔|ঔ;ঔষধ;Medicine;💊|ক;কলম;Pen;🖊️|খ;খরগোশ;Rabbit;🐰|গ;গরু;Cow;🐄|ঘ;ঘড়ি;Clock;🕒|ঙ;রঙ;Colour;🎨|চ;চাঁদ;Moon;🌙|ছ;ছাতা;Umbrella;☂️|জ;জাহাজ;Ship;🚢|ঝ;ঝুড়ি;Basket;🧺|ঞ;জ্ঞান;Knowledge;📚|ট;টমেটো;Tomato;🍅|ঠ;ঠোঁট;Lips;👄|ড;ডাব;Tender coconut;🥥|ঢ;ঢাক;Drum;🥁|ণ;হরিণ;Deer;🦌|ত;তরমুজ;Watermelon;🍉|থ;থালা;Plate;🍽️|দ;দই;Yogurt;🥣|ধ;ধান;Paddy;🌾|ন;নৌকা;Boat;⛵|প;পাখি;Bird;🐦|ফ;ফুল;Flower;🌸|ব;বই;Book;📖|ভ;ভালুক;Bear;🐻|ম;মাছ;Fish;🐟|য;যান;Vehicle;🚗|র;রথ;Chariot;🛞|ল;লাটিম;Spinning top;🪀|শ;শাপলা;Water lily;🪷|ষ;ষাঁড়;Bull;🐂|স;সূর্য;Sun;☀️|হ;হাতি;Elephant;🐘|ড়;বড়;Big;🐘|ঢ়;আষাঢ়;Rainy month;🌧️|য়;ময়ূর;Peacock;🦚|ৎ;উৎসব;Festival;🎉" },
    { code: "hi", name: "Hindi", nativeLabel: "हिन्दी", sample: "अ", theme: "pink", locale: "hi-IN", font: "Devanagari", icon: "🪷",
      vowels: "अ आ इ ई उ ऊ ऋ ए ऐ ओ औ अं अः", consonants: "क ख ग घ ङ च छ ज झ ञ ट ठ ड ढ ण त थ द ध न प फ ब भ म य र ल व श ष स ह", virama: "्",
      signs: ["", "ा", "ि", "ी", "ु", "ू", "ृ", "े", "ै", "ो", "ौ"], labels: ["स्वर", "व्यंजन", "मात्राएँ", "बारहखड़ी", "संयुक्ताक्षर", "अतिरिक्त वर्ण"],
      matras: "ा ि ी ु ू ृ े ै ो ौ ं ः ँ", conjuncts: "क्ष त्र ज्ञ श्र", additional: "ड़ ढ़",
      words: "अ;अनार;Pomegranate;🍎|आ;आम;Mango;🥭|इ;इमली;Tamarind;🌳|ई;ईख;Sugarcane;🌾|उ;उल्लू;Owl;🦉|ऊ;ऊन;Wool;🧶|ऋ;ऋषि;Sage;🧘|ए;एक;One;☀️|ऐ;ऐनक;Glasses;👓|ओ;ओखली;Mortar;🥣|औ;औरत;Woman;👩|अं;अंगूर;Grapes;🍇|अः;दुःख;Sadness;😔|क;कमल;Lotus;🪷|ख;खरगोश;Rabbit;🐰|ग;गमला;Flower pot;🪴|घ;घर;House;🏠|ङ;वाङ्मय;Literature;📚|च;चम्मच;Spoon;🥄|छ;छाता;Umbrella;☂️|ज;जहाज;Ship;🚢|झ;झंडा;Flag;🚩|ञ;ज्ञान;Knowledge;📚|ट;टमाटर;Tomato;🍅|ठ;ठेला;Cart;🛒|ड;डमरू;Drum;🥁|ढ;ढोल;Drum;🥁|ण;बाण;Arrow;🏹|त;तरबूज;Watermelon;🍉|थ;थाली;Plate;🍽️|द;दरवाज़ा;Door;🚪|ध;धनुष;Bow;🏹|न;नल;Tap;🚰|प;पतंग;Kite;🪁|फ;फल;Fruit;🍌|ब;बतख;Duck;🦆|भ;भालू;Bear;🐻|म;मछली;Fish;🐟|य;यज्ञ;Ritual;🔥|र;रथ;Chariot;🛞|ल;लट्टू;Spinning top;🪀|व;वन;Forest;🌳|श;शेर;Lion;🦁|ष;षट्कोण;Hexagon;🔷|स;सूरज;Sun;☀️|ह;हाथी;Elephant;🐘|ड़;पेड़;Tree;🌳|ढ़;सीढ़ी;Stairs;🪜|क्ष;क्षमा;Forgiveness;🤝|त्र;त्रिशूल;Trident;🔱|ज्ञ;ज्ञान;Knowledge;📚|श्र;श्रम;Work;🧑‍🌾" }
  ];
  const idFor = (code, letter) => code + "-u" + Array.from(letter.normalize("NFC")).map((c) => c.codePointAt(0).toString(16)).join("-");
  const english = LITTLE_HANDS_LANGUAGES.find((l) => l.code === "en");
  const numbers = LITTLE_HANDS_LANGUAGES.find((l) => l.code === "num");
  [english, numbers].forEach((lang) => {
    lang.locale = "en-IN"; lang.icon = lang.code === "en" ? "🍎" : "🔢";
    lang.legacyIds = lang.lessons.map((l) => idFor(lang.code, l.letter));
    lang.lessons.forEach((l) => { l.id = idFor(lang.code, l.letter); l.pronunciation = lang.code === "num" ? l.word : l.letter + " for " + l.word; l.audio = null; });
    lang.categories = lang.code === "en" ? [
      { id: "vowels", name: "Vowels", english: "Vowels", lessonIds: lang.lessons.filter((l) => "AEIOU".includes(l.letter)).map((l) => l.id) },
      { id: "consonants", name: "Consonants", english: "Consonants", lessonIds: lang.lessons.filter((l) => !"AEIOU".includes(l.letter)).map((l) => l.id) },
      { id: "numbers", name: "Numbers", english: "0–9", language: "num", lessonIds: numbers.lessons.map((l) => idFor("num", l.letter)) }
    ] : [{ id: "numbers", name: "Numbers", english: "0–9", lessonIds: lang.lessons.map((l) => l.id) }];
  });
  const oldLanguages = LITTLE_HANDS_LANGUAGES.slice();
  specifications.forEach((spec) => {
    const old = oldLanguages.find((l) => l.code === spec.code);
    const words = lexicon(spec.words);
    const lang = Object.assign({}, old || {}, {
      code: spec.code, category: "alphabets", name: spec.name, nativeLabel: spec.nativeLabel,
      sample: spec.sample, theme: spec.theme, locale: spec.locale, icon: spec.icon,
      fontFamily: "'Noto Sans " + spec.font + "', sans-serif", categories: [], lessons: [],
      ui: Object.assign({}, EN_UI, old ? old.ui : {}, { placeholderNote: "Free practice" }),
      legacyIds: old ? old.lessons.map((l) => idFor(spec.code, l.letter)) : []
    });
    const unique = new Map();
    const add = (letter, base, family) => {
      letter = letter.normalize("NFC"); const id = idFor(spec.code, letter);
      if (unique.has(id)) return id;
      const existing = old && old.lessons.find((l) => l.letter.normalize("NFC") === letter);
      const direct = words[letter];
      const related = words[base && base.normalize("NFC")];
      const ex = direct || related;
      const content = ex || { word: letter, meaning: "Character practice · no common beginner word", image: "📖" };
      const l = Object.assign({}, existing || {}, content, {
        id, letter, language: spec.code, family: family || null,
        exampleMode: direct ? "word" : related ? "family" : "character",
        strokes: existing ? existing.strokes : [], placeholder: existing ? !!existing.placeholder : true, audio: null
      });
      l.pronunciation = spec.code === "hi" && direct ? letter + " से " + l.word : letter + ". " + (ex ? l.word : "");
      unique.set(id, l); lang.lessons.push(l); return id;
    };
    const category = (id, name, english, chars, baseFn) => {
      const c = { id, name, english, lessonIds: chars.map((ch) => add(ch, baseFn ? baseFn(ch) : null)) };
      lang.categories.push(c); return c;
    };
    // Keep original positions for migrations, but navigation uses category IDs.
    if (old) old.lessons.forEach((l) => add(l.letter));
    const vowels = split(spec.vowels), consonants = split(spec.consonants);
    category("vowels", spec.labels[0], "Vowels", vowels);
    category("consonants", spec.labels[1], "Consonants", spec.code === "ta" ? consonants.map((c) => c + spec.virama) : consonants, (ch) => ch.replace(spec.virama, ""));
    const compounds = (id, name, english, bases) => {
      const c = { id, name, english, lessonIds: [], families: [] };
      bases.forEach((base) => {
        const ids = spec.signs.map((sign) => add(base + sign, base, base));
        c.families.push({ label: base, lessonIds: ids }); c.lessonIds.push(...ids);
      }); lang.categories.push(c);
    };
    const signs = (id, name, english, marks) => category(id, name, english, marks.map((s) => "◌" + s));
    if (spec.code === "ta") {
      compounds("compounds", spec.labels[2], "Compound letters", consonants);
      category("special", spec.labels[3], "Special character", ["ஃ"]);
    } else if (spec.code === "te") {
      compounds("compounds", spec.labels[2], "Vowel combinations", consonants);
      category("forms", spec.labels[3], "Consonant forms", consonants.filter((c) => c !== "క్ష").map((c) => c + spec.virama), (ch) => ch.slice(0, -1));
      category("conjuncts", "సంయుక్తాక్షరాలు", "Common conjuncts", split(spec.conjuncts));
    } else if (spec.code === "ml") {
      category("chillus", spec.labels[2], "Chillu letters", split(spec.chillus));
      signs("signs", spec.labels[3], "Vowel signs", ["ാ", "ി", "ീ", "ു", "ൂ", "ൃ", "ൄ", "ൢ", "ൣ", "െ", "േ", "ൈ", "ൊ", "ോ", "ൗ"]);
      category("conjuncts", "കൂട്ടക്ഷരങ്ങൾ", "Common conjuncts", split(spec.conjuncts));
    } else if (spec.code === "kn") {
      category("yogavahas", spec.labels[2], "Yogavahas", ["ಅಂ", "ಅಃ"]);
      compounds("compounds", spec.labels[3], "Vowel combinations", consonants);
      category("conjuncts", "ಒತ್ತಕ್ಷರಗಳು", "Common conjuncts", split(spec.conjuncts));
    } else if (spec.code === "bn") {
      signs("signs", spec.labels[2], "Vowel signs", spec.signs.slice(1));
      signs("marks", "চিহ্ন", "Additional marks", split(spec.marks));
      category("conjuncts", spec.labels[3], "Common conjuncts", split(spec.conjuncts));
    } else {
      signs("matras", spec.labels[2], "Matras", split(spec.matras));
      compounds("compounds", spec.labels[3], "Barakhadi", consonants.concat(split(spec.additional)));
      category("conjuncts", spec.labels[4], "Conjunct letters", split(spec.conjuncts));
      category("additional", spec.labels[5], "Additional letters", split(spec.additional));
    }
    const pos = LITTLE_HANDS_LANGUAGES.findIndex((l) => l.code === spec.code);
    if (pos >= 0) LITTLE_HANDS_LANGUAGES[pos] = lang; else LITTLE_HANDS_LANGUAGES.push(lang);
  });
  // A dependent sign is shown on a dotted circle, but spoken using a consonant.
  LITTLE_HANDS_LANGUAGES.forEach((lang) => {
    const real = lang.lessons.filter((l) => l.exampleMode === "word");
    lang.lessons.forEach((l) => {
      if (!l.exampleMode || l.exampleMode === "word") return;
      const target = l.letter.replace("◌", "");
      const match = real.find((ex) => ex.word.normalize("NFC").includes(target));
      if (match) { l.word = match.word; l.meaning = match.meaning; l.image = match.image; l.exampleMode = "word"; }
      if (l.letter.startsWith("◌")) l.pronunciation = (lang.code === "hi" ? "क" : lang.code === "ml" ? "ക" : "ক") + target + ". " + (match ? match.word : "");
      else if (match) l.pronunciation = lang.code === "hi" ? l.letter + " से " + match.word : l.letter + ". " + match.word;
    });
  });
  window.LittleHandsData = { languages: LITTLE_HANDS_LANGUAGES, idFor };
})();
