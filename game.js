// --------------------
// WORD DATA
// --------------------
const wordSets = {
  controlled_or: [
    { word: "fort", parts: ["f", "or", "t"], image: "zimages/controlledr_or/fort" },
    { word: "porch", parts: ["p", "or", "ch"], image: "zimages/controlledr_or/porch" },
    { word: "short", parts: ["sh", "or", "t"], image: "zimages/controlledr_or/short" },
    { word: "sport", parts: ["sp", "or", "t"], image: "zimages/controlledr_or/sport" },
    { word: "stork", parts: ["st", "or", "k"], image: "zimages/controlledr_or/stork" },
    { word: "storm", parts: ["st", "or", "m"], image: "zimages/controlledr_or/storm" },
    { word: "sword", parts: ["s", "w", "or", "d"], image: "zimages/controlledr_or/sword" },
    { word: "thorn", parts: ["th", "or", "n"], image: "zimages/controlledr_or/thorn" },

    // -------------------------
    // ⭐ NEW WORDS — OR
    // -------------------------
    { word: "corn", parts: ["c", "or", "n"], image: "zimages/controlledr_or/corn" },              // new word
    { word: "fork", parts: ["f", "or", "k"], image: "zimages/controlledr_or/fork" },              // new word
    { word: "horn", parts: ["h", "or", "n"], image: "zimages/controlledr_or/horn" },              // new word
    { word: "north", parts: ["n", "or", "th"], image: "zimages/controlledr_or/north" },          // new word
    { word: "torch", parts: ["t", "or", "ch"], image: "zimages/controlledr_or/torch" },          // new word
    { word: "torn", parts: ["t", "or", "n"], image: "zimages/controlledr_or/torn" },              // new word
    { word: "worn", parts: ["w", "or", "n"], image: "zimages/controlledr_or/worn" },              // new word
    { word: "pork", parts: ["p", "or", "k"], image: "zimages/controlledr_or/pork" },              // new word
    { word: "cord", parts: ["c", "or", "d"], image: "zimages/controlledr_or/cord" },              // new word
    { word: "sort", parts: ["s", "or", "t"], image: "zimages/controlledr_or/sort" },              // new word
    { word: "snort", parts: ["sn", "or", "t"], image: "zimages/controlledr_or/snort" },          // new word
    { word: "stormy", parts: ["st", "or", "m", "y"], image: "zimages/controlledr_or/stormy" },   // new word

    // -------------------------
    // ⭐ EXTRA NEW WORDS — OR
    // -------------------------
    { word: "born", parts: ["b", "or", "n"], image: "zimages/controlledr_or/born" }, // new word
    { word: "form", parts: ["f", "or", "m"], image: "zimages/controlledr_or/form" }, // new word
    { word: "story", parts: ["st", "or", "y"], image: "zimages/controlledr_or/story" }, // new word
    { word: "store", parts: ["st", "or", "e"], image: "zimages/controlledr_or/store" }, // new word
    { word: "more", parts: ["m", "or", "e"], image: "zimages/controlledr_or/more" }, // new word
    { word: "ignore", parts: ["i", "g", "n", "or", "e"], image: "zimages/controlledr_or/ignore" }, // new word
    { word: "explore", parts: ["e", "x", "pl", "or", "e"], image: "zimages/controlledr_or/explore" }, // new word
    { word: "score", parts: ["sc", "or", "e"], image: "zimages/controlledr_or/score" }, // new word
    { word: "adore", parts: ["a", "d", "or", "e"], image: "zimages/controlledr_or/adore" } // new word
  ],

  controlled_ir: [
    { word: "dirt", parts: ["d", "ir", "t"], image: "zimages/controlledr_ir/dirt" },
    { word: "first", parts: ["f", "ir", "s", "t"], image: "zimages/controlledr_ir/first" },
    { word: "shirt", parts: ["sh", "ir", "t"], image: "zimages/controlledr_ir/shirt" },
    { word: "skirt", parts: ["sk", "ir", "t"], image: "zimages/controlledr_ir/skirt" },
    { word: "stir", parts: ["s", "t", "ir"], image: "zimages/controlledr_ir/stir" },
    { word: "third", parts: ["th", "ir", "d"], image: "zimages/controlledr_ir/third" },
    { word: "twirl", parts: ["tw", "ir", "l"], image: "zimages/controlledr_ir/twirl" },
    { word: "squirt", parts: ["squ", "ir", "t"], image: "zimages/controlledr_ir/squirt" },

    // -------------------------
    // ⭐ NEW WORDS — IR
    // -------------------------
    { word: "bird", parts: ["b", "ir", "d"], image: "zimages/controlledr_ir/bird" },              // new word
    { word: "girl", parts: ["g", "ir", "l"], image: "zimages/controlledr_ir/girl" },              // new word
    { word: "firm", parts: ["f", "ir", "m"], image: "zimages/controlledr_ir/firm" },              // new word
    { word: "chirp", parts: ["ch", "ir", "p"], image: "zimages/controlledr_ir/chirp" },          // new word
    { word: "birth", parts: ["b", "ir", "th"], image: "zimages/controlledr_ir/birth" },          // new word
    { word: "circle", parts: ["c", "ir", "c", "l", "e"], image: "zimages/controlledr_ir/circle" },   // new word
    { word: "dirty", parts: ["d", "ir", "t", "y"], image: "zimages/controlledr_ir/dirty" },      // new word
    { word: "thirst", parts: ["th", "ir", "s", "t"], image: "zimages/controlledr_ir/thirst" },       // new word
    { word: "swirl", parts: ["sw", "ir", "l"], image: "zimages/controlledr_ir/swirl" },          // new word
    { word: "thirty", parts: ["th", "ir", "t", "y"], image: "zimages/controlledr_ir/thirty" }, // new word
    { word: "dirty", parts: ["d", "ir", "t", "y"], image: "zimages/controlledr_ir/dirty" } // new word
  ],


  // --------------------
  // CONTROLLED R — AR
  // --------------------
  controlled_ar: [
    { word: "car", parts: ["c", "ar"], image: "zimages/controlledr_ar/car" },
    { word: "jar", parts: ["j", "ar"], image: "zimages/controlledr_ar/jar" },
    { word: "star", parts: ["st", "ar"], image: "zimages/controlledr_ar/star" },
    { word: "bar", parts: ["b", "ar"], image: "zimages/controlledr_ar/bar" },
    { word: "far", parts: ["f", "ar"], image: "zimages/controlledr_ar/far" },
    { word: "arm", parts: ["ar", "m"], image: "zimages/controlledr_ar/arm" },
    { word: "art", parts: ["ar", "t"], image: "zimages/controlledr_ar/art" },
    { word: "cart", parts: ["c", "ar", "t"], image: "zimages/controlledr_ar/cart" },
    { word: "card", parts: ["c", "ar", "d"], image: "zimages/controlledr_ar/card" },
    { word: "yard", parts: ["y", "ar", "d"], image: "zimages/controlledr_ar/yard" },
    { word: "hard", parts: ["h", "ar", "d"], image: "zimages/controlledr_ar/hard" },
    { word: "park", parts: ["p", "ar", "k"], image: "zimages/controlledr_ar/park" },
    { word: "dark", parts: ["d", "ar", "k"], image: "zimages/controlledr_ar/dark" },
    { word: "bark", parts: ["b", "ar", "k"], image: "zimages/controlledr_ar/bark" },
    { word: "shark", parts: ["sh", "ar", "k"], image: "zimages/controlledr_ar/shark" },
    { word: "spark", parts: ["sp", "ar", "k"], image: "zimages/controlledr_ar/spark" },
    { word: "farm", parts: ["f", "ar", "m"], image: "zimages/controlledr_ar/farm" },
    { word: "harp", parts: ["h", "ar", "p"], image: "zimages/controlledr_ar/harp" },
    { word: "sharp", parts: ["sh", "ar", "p"], image: "zimages/controlledr_ar/sharp" },
    { word: "scarf", parts: ["sc", "ar", "f"], image: "zimages/controlledr_ar/scarf" },
    { word: "barn", parts: ["b", "ar", "n"], image: "zimages/controlledr_ar/barn" },
    { word: "yarn", parts: ["y", "ar", "n"], image: "zimages/controlledr_ar/yarn" },
    { word: "chart", parts: ["ch", "ar", "t"], image: "zimages/controlledr_ar/chart" },
    { word: "smart", parts: ["sm", "ar", "t"], image: "zimages/controlledr_ar/smart" },
    { word: "start", parts: ["st", "ar", "t"], image: "zimages/controlledr_ar/start" },
    { word: "march", parts: ["m", "ar", "ch"], image: "zimages/controlledr_ar/march" },
    { word: "arch", parts: ["ar", "ch"], image: "zimages/controlledr_ar/arch" },
    { word: "tart", parts: ["t", "ar", "t"], image: "zimages/controlledr_ar/tart" }
  ],

  // --------------------
  // CONTROLLED R — ER
  // --------------------
  controlled_er: [
    { word: "her", parts: ["h", "er"], image: "zimages/controlledr_er/her" },
    { word: "fern", parts: ["f", "er", "n"], image: "zimages/controlledr_er/fern" },
    { word: "herd", parts: ["h", "er", "d"], image: "zimages/controlledr_er/herd" },
    { word: "perch", parts: ["p", "er", "ch"], image: "zimages/controlledr_er/perch" },
    { word: "verb", parts: ["v", "er", "b"], image: "zimages/controlledr_er/verb" },
    { word: "stern", parts: ["st", "er", "n"], image: "zimages/controlledr_er/stern" },
    { word: "clerk", parts: ["cl", "er", "k"], image: "zimages/controlledr_er/clerk" },
    { word: "germ", parts: ["g", "er", "m"], image: "zimages/controlledr_er/germ" },
    { word: "term", parts: ["t", "er", "m"], image: "zimages/controlledr_er/term" },
    { word: "serve", parts: ["s", "er", "v", "e"], image: "zimages/controlledr_er/serve" },
    { word: "nerve", parts: ["n", "er", "v", "e"], image: "zimages/controlledr_er/nerve" },
    { word: "swerve", parts: ["sw", "er", "v", "e"], image: "zimages/controlledr_er/swerve" },
    { word: "tiger", parts: ["t", "i", "g", "er"], image: "zimages/controlledr_er/tiger" },
    { word: "letter", parts: ["l", "e", "tt", "er"], image: "zimages/controlledr_er/letter" },
    { word: "butter", parts: ["b", "u", "tt", "er"], image: "zimages/controlledr_er/butter" },
    { word: "ladder", parts: ["l", "a", "dd", "er"], image: "zimages/controlledr_er/ladder" },
    { word: "hammer", parts: ["h", "a", "mm", "er"], image: "zimages/controlledr_er/hammer" },
    { word: "river", parts: ["r", "i", "v", "er"], image: "zimages/controlledr_er/river" },
    { word: "sister", parts: ["s", "i", "s", "t", "er"], image: "zimages/controlledr_er/sister" },
    { word: "winter", parts: ["w", "i", "n", "t", "er"], image: "zimages/controlledr_er/winter" },
    { word: "spider", parts: ["sp", "i", "d", "er"], image: "zimages/controlledr_er/spider" },
    { word: "flower", parts: ["fl", "ow", "er"], image: "zimages/controlledr_er/flower" },
    { word: "dinner", parts: ["d", "i", "nn", "er"], image: "zimages/controlledr_er/dinner" },
    { word: "number", parts: ["n", "u", "m", "b", "er"], image: "zimages/controlledr_er/number" },
    { word: "silver", parts: ["s", "i", "l", "v", "er"], image: "zimages/controlledr_er/silver" },
    { word: "zipper", parts: ["z", "i", "pp", "er"], image: "zimages/controlledr_er/zipper" },
    { word: "monster", parts: ["m", "o", "n", "st", "er"], image: "zimages/controlledr_er/monster" },
    { word: "finger", parts: ["f", "i", "ng", "er"], image: "zimages/controlledr_er/finger" }
  ],

  // --------------------
  // CONTROLLED R — UR
  // --------------------
  controlled_ur: [
    { word: "fur", parts: ["f", "ur"], image: "zimages/controlledr_ur/fur" },
    { word: "burn", parts: ["b", "ur", "n"], image: "zimages/controlledr_ur/burn" },
    { word: "turn", parts: ["t", "ur", "n"], image: "zimages/controlledr_ur/turn" },
    { word: "hurt", parts: ["h", "ur", "t"], image: "zimages/controlledr_ur/hurt" },
    { word: "curl", parts: ["c", "ur", "l"], image: "zimages/controlledr_ur/curl" },
    { word: "surf", parts: ["s", "ur", "f"], image: "zimages/controlledr_ur/surf" },
    { word: "church", parts: ["ch", "ur", "ch"], image: "zimages/controlledr_ur/church" },
    { word: "churn", parts: ["ch", "ur", "n"], image: "zimages/controlledr_ur/churn" },
    { word: "burp", parts: ["b", "ur", "p"], image: "zimages/controlledr_ur/burp" },
    { word: "purr", parts: ["p", "ur", "r"], image: "zimages/controlledr_ur/purr" },
    { word: "purse", parts: ["p", "ur", "s", "e"], image: "zimages/controlledr_ur/purse" },
    { word: "nurse", parts: ["n", "ur", "s", "e"], image: "zimages/controlledr_ur/nurse" },
    { word: "curve", parts: ["c", "ur", "v", "e"], image: "zimages/controlledr_ur/curve" },
    { word: "blur", parts: ["bl", "ur"], image: "zimages/controlledr_ur/blur" },
    { word: "curb", parts: ["c", "ur", "b"], image: "zimages/controlledr_ur/curb" },
    { word: "turtle", parts: ["t", "ur", "t", "l", "e"], image: "zimages/controlledr_ur/turtle" },
    { word: "purple", parts: ["p", "ur", "p", "l", "e"], image: "zimages/controlledr_ur/purple" },
    { word: "burger", parts: ["b", "ur", "g", "er"], image: "zimages/controlledr_ur/burger" },
    { word: "turkey", parts: ["t", "ur", "k", "ey"], image: "zimages/controlledr_ur/turkey" },
    { word: "turf", parts: ["t", "ur", "f"], image: "zimages/controlledr_ur/turf" },
    { word: "burst", parts: ["b", "ur", "s", "t"], image: "zimages/controlledr_ur/burst" },
    { word: "slurp", parts: ["sl", "ur", "p"], image: "zimages/controlledr_ur/slurp" },
    { word: "hurdle", parts: ["h", "ur", "d", "l", "e"], image: "zimages/controlledr_ur/hurdle" },
    { word: "return", parts: ["r", "e", "t", "ur", "n"], image: "zimages/controlledr_ur/return" },
    { word: "curly", parts: ["c", "ur", "l", "y"], image: "zimages/controlledr_ur/curly" },
    { word: "turnip", parts: ["t", "ur", "n", "i", "p"], image: "zimages/controlledr_ur/turnip" }
  ],


  // --------------------
  // LONG VOWELS
  // --------------------
  longvowels_a: [
    { word: "brake", parts: ["br", "a", "k", "e"], image: "zimages/longvowels/a_brake" },
    { word: "cape", parts: ["c", "a", "p", "e"], image: "zimages/longvowels/a_cape" },
    { word: "chase", parts: ["ch", "a", "s", "e"], image: "zimages/longvowels/a_chase" },
    { word: "crate", parts: ["cr", "a", "t", "e"], image: "zimages/longvowels/a_crate" },
    { word: "grade", parts: ["gr", "a", "d", "e"], image: "zimages/longvowels/a_grade" },
    { word: "lame", parts: ["l", "a", "m", "e"], image: "zimages/longvowels/a_lame" },
    { word: "mane", parts: ["m", "a", "n", "e"], image: "zimages/longvowels/a_mane" },
    { word: "pane", parts: ["p", "a", "n", "e"], image: "zimages/longvowels/a_pane" },
    { word: "paste", parts: ["p", "a", "s", "t", "e"], image: "zimages/longvowels/a_paste" },
    { word: "save", parts: ["s", "a", "v", "e"], image: "zimages/longvowels/a_save" },
    { word: "tape", parts: ["t", "a", "p", "e"], image: "zimages/longvowels/a_tape" },

    // -------------------------
    // ⭐ EXTRA NEW WORDS — A
    // -------------------------
    { word: "grape", parts: ["gr", "a", "p", "e"], image: "zimages/longvowels/a_grape" }, // new word
    { word: "shape", parts: ["sh", "a", "p", "e"], image: "zimages/longvowels/a_shape" }, // new word
    { word: "scale", parts: ["sc", "a", "l", "e"], image: "zimages/longvowels/a_scale" }, // new word
    { word: "plane", parts: ["pl", "a", "n", "e"], image: "zimages/longvowels/a_plane" } // new word
  ],


  // --------------------
  // LONG VOWEL — E  (e_e, open e, ee, ea)  — max 5 sounds
  // --------------------
  longvowels_e: [
    { word: "these", parts: ["th", "e", "s", "e"], image: "zimages/longvowels/e_these" },
    { word: "theme", parts: ["th", "e", "m", "e"], image: "zimages/longvowels/e_theme" },
    { word: "scene", parts: ["sc", "e", "n", "e"], image: "zimages/longvowels/e_scene" },
    { word: "me", parts: ["m", "e"], image: "zimages/longvowels/e_me" },
    { word: "he", parts: ["h", "e"], image: "zimages/longvowels/e_he" },
    { word: "we", parts: ["w", "e"], image: "zimages/longvowels/e_we" },
    { word: "she", parts: ["sh", "e"], image: "zimages/longvowels/e_she" },
    { word: "bee", parts: ["b", "ee"], image: "zimages/longvowels/e_bee" },
    { word: "tree", parts: ["tr", "ee"], image: "zimages/longvowels/e_tree" },
    { word: "feet", parts: ["f", "ee", "t"], image: "zimages/longvowels/e_feet" },
    { word: "seed", parts: ["s", "ee", "d"], image: "zimages/longvowels/e_seed" },
    { word: "sheep", parts: ["sh", "ee", "p"], image: "zimages/longvowels/e_sheep" },
    { word: "green", parts: ["gr", "ee", "n"], image: "zimages/longvowels/e_green" },
    { word: "queen", parts: ["qu", "ee", "n"], image: "zimages/longvowels/e_queen" },
    { word: "wheel", parts: ["wh", "ee", "l"], image: "zimages/longvowels/e_wheel" },
    { word: "teeth", parts: ["t", "ee", "th"], image: "zimages/longvowels/e_teeth" },
    { word: "cheese", parts: ["ch", "ee", "s", "e"], image: "zimages/longvowels/e_cheese" },
    { word: "sleep", parts: ["sl", "ee", "p"], image: "zimages/longvowels/e_sleep" },
    { word: "leaf", parts: ["l", "ea", "f"], image: "zimages/longvowels/e_leaf" },
    { word: "seal", parts: ["s", "ea", "l"], image: "zimages/longvowels/e_seal" },
    { word: "beach", parts: ["b", "ea", "ch"], image: "zimages/longvowels/e_beach" },
    { word: "peach", parts: ["p", "ea", "ch"], image: "zimages/longvowels/e_peach" },
    { word: "eat", parts: ["ea", "t"], image: "zimages/longvowels/e_eat" },
    { word: "sweet", parts: ["sw", "ee", "t"], image: "zimages/longvowels/e_sweet" },
    { word: "meat", parts: ["m", "ea", "t"], image: "zimages/longvowels/e_meat" },
    { word: "sea", parts: ["s", "ea"], image: "zimages/longvowels/e_sea" },
    { word: "team", parts: ["t", "ea", "m"], image: "zimages/longvowels/e_team" },
    { word: "dream", parts: ["dr", "ea", "m"], image: "zimages/longvowels/e_dream" }
  ],

  longvowels_i: [
    { word: "bride", parts: ["br", "i", "d", "e"], image: "zimages/longvowels/i_bride" },
    { word: "pine", parts: ["p", "i", "n", "e"], image: "zimages/longvowels/i_pine" },
    { word: "shine", parts: ["sh", "i", "n", "e"], image: "zimages/longvowels/i_shine" },
    { word: "spine", parts: ["sp", "i", "n", "e"], image: "zimages/longvowels/i_spine" },
    { word: "stripe", parts: ["str", "i", "p", "e"], image: "zimages/longvowels/i_stripe" },

    // -------------------------
    // ⭐ EXTRA NEW WORDS — I
    // -------------------------
    { word: "slide", parts: ["sl", "i", "d", "e"], image: "zimages/longvowels/i_slide" }, // new word
    { word: "smile", parts: ["sm", "i", "l", "e"], image: "zimages/longvowels/i_smile" }, // new word
    { word: "while", parts: ["wh", "i", "l", "e"], image: "zimages/longvowels/i_while" }, // new word
    { word: "bribe", parts: ["br", "i", "b", "e"], image: "zimages/longvowels/i_bribe" } // new word
  ],


  longvowels_o: [
    { word: "choke", parts: ["ch", "o", "k", "e"], image: "zimages/longvowels/o_choke" },
    { word: "dome", parts: ["d", "o", "m", "e"], image: "zimages/longvowels/o_dome" },
    { word: "globe", parts: ["gl", "o", "b", "e"], image: "zimages/longvowels/o_globe" },
    { word: "smoke", parts: ["sm", "o", "k", "e"], image: "zimages/longvowels/o_smoke" },
    { word: "stove", parts: ["st", "o", "v", "e"], image: "zimages/longvowels/o_stove" },

    // -------------------------
    // ⭐ EXTRA NEW WORDS — O
    // -------------------------
    { word: "rope", parts: ["r", "o", "p", "e"], image: "zimages/longvowels/o_rope" }, // new word
    { word: "stone", parts: ["st", "o", "n", "e"], image: "zimages/longvowels/o_stone" }, // new word
    { word: "phone", parts: ["ph", "o", "n", "e"], image: "zimages/longvowels/o_phone" }, // new word
    { word: "throne", parts: ["thr", "o", "n", "e"], image: "zimages/longvowels/o_throne" } // new word
  ],


  longvowels_u: [
    { word: "dune", parts: ["d", "u", "n", "e"], image: "zimages/longvowels/u_dune" },
    { word: "flute", parts: ["fl", "u", "t", "e"], image: "zimages/longvowels/u_flute" },
    { word: "mule", parts: ["m", "u", "l", "e"], image: "zimages/longvowels/u_mule" },
    { word: "mute", parts: ["m", "u", "t", "e"], image: "zimages/longvowels/u_mute" },
    { word: "plume", parts: ["pl", "u", "m", "e"], image: "zimages/longvowels/u_plume" },
    { word: "prune", parts: ["pr", "u", "n", "e"], image: "zimages/longvowels/u_prune" },
    { word: "tune", parts: ["t", "u", "n", "e"], image: "zimages/longvowels/u_tune" },
    
    // -------------------------
    // ⭐ EXTRA NEW WORDS — U
    // -------------------------
    { word: "cube", parts: ["c", "u", "b", "e"], image: "zimages/longvowels/u_cube" }, // new word
    { word: "cute", parts: ["c", "u", "t", "e"], image: "zimages/longvowels/u_cute" }, // new word
    { word: "huge", parts: ["h", "u", "g", "e"], image: "zimages/longvowels/u_huge" }, // new word
    { word: "rude", parts: ["r", "u", "d", "e"], image: "zimages/longvowels/u_rude" } // new word
  ],



  // --------------------
  // CONSONANT BLEND L
  // --------------------
  consonantblend_l: [
    { word: "blimp", parts: ["bl", "i", "m", "p"], image: "zimages/consonantblend_l/blimp" },
    { word: "clam", parts: ["cl", "a", "m"], image: "zimages/consonantblend_l/clam" },
    { word: "clap", parts: ["cl", "a", "p"], image: "zimages/consonantblend_l/clap" },
    { word: "clock", parts: ["cl", "o", "ck"], image: "zimages/consonantblend_l/clock" },
    { word: "flag", parts: ["fl", "a", "g"], image: "zimages/consonantblend_l/flag" },
    { word: "flame", parts: ["fl", "a", "m", "e"], image: "zimages/consonantblend_l/flame" },
    { word: "flap", parts: ["fl", "a", "p"], image: "zimages/consonantblend_l/flap" },
    { word: "floss", parts: ["fl", "o", "ss"], image: "zimages/consonantblend_l/floss" },
    { word: "glad", parts: ["gl", "a", "d"], image: "zimages/consonantblend_l/glad" },
    { word: "glass", parts: ["gl", "a", "ss"], image: "zimages/consonantblend_l/glass" },
    { word: "globe", parts: ["gl", "o", "b", "e"], image: "zimages/consonantblend_l/globe" },
    { word: "plug", parts: ["pl", "u", "g"], image: "zimages/consonantblend_l/plug" },
    { word: "sled", parts: ["sl", "e", "d"], image: "zimages/consonantblend_l/sled" },
    { word: "sleep", parts: ["sl", "ee", "p"], image: "zimages/consonantblend_l/sleep" },
    { word: "sleeve", parts: ["sl", "ee", "v", "e"], image: "zimages/consonantblend_l/sleeve" },
    { word: "slide", parts: ["sl", "i", "d", "e"], image: "zimages/consonantblend_l/slide" },
    { word: "slime", parts: ["sl", "i", "m", "e"], image: "zimages/consonantblend_l/slime" },


    { word: "black", parts: ["bl", "a", "ck"], image: "zimages/consonantblend_l/black" }, // new
    { word: "blast", parts: ["bl", "a", "s", "t"], image: "zimages/consonantblend_l/blast" }, // new
    { word: "blend", parts: ["bl", "e", "n", "d"], image: "zimages/consonantblend_l/blend" }, // new
    { word: "blink", parts: ["bl", "i", "n", "k"], image: "zimages/consonantblend_l/blink" }, // new
    { word: "block", parts: ["bl", "o", "ck"], image: "zimages/consonantblend_l/block" }, // new
    { word: "blaze", parts: ["bl", "a", "z", "e"], image: "zimages/consonantblend_l/blaze" }, // new

    { word: "cliff", parts: ["cl", "i", "ff"], image: "zimages/consonantblend_l/cliff" }, // new
    { word: "cling", parts: ["cl", "i", "ng"], image: "zimages/consonantblend_l/cling" }, // new
    { word: "clip", parts: ["cl", "i", "p"], image: "zimages/consonantblend_l/clip" }, // new
    { word: "climb", parts: ["cl", "i", "m", "b"], image: "zimages/consonantblend_l/climb" }, // new
    { word: "clown", parts: ["cl", "ow", "n"], image: "zimages/consonantblend_l/clown" }, // new
    { word: "close", parts: ["cl", "o", "s", "e"], image: "zimages/consonantblend_l/close" }, // new

    { word: "flake", parts: ["fl", "a", "k", "e"], image: "zimages/consonantblend_l/flake" }, // new
    { word: "fling", parts: ["fl", "i", "ng"], image: "zimages/consonantblend_l/fling" }, // new
    { word: "float", parts: ["fl", "oa", "t"], image: "zimages/consonantblend_l/float" }, // new
    { word: "flock", parts: ["fl", "o", "ck"], image: "zimages/consonantblend_l/flock" }, // new
    { word: "flute", parts: ["fl", "u", "t", "e"], image: "zimages/consonantblend_l/flute" }, // new
    { word: "flint", parts: ["fl", "i", "n", "t"], image: "zimages/consonantblend_l/flint" }, // new

    { word: "glove", parts: ["gl", "o", "v", "e"], image: "zimages/consonantblend_l/glove" }, // new
    { word: "glide", parts: ["gl", "i", "d", "e"], image: "zimages/consonantblend_l/glide" }, // new
    { word: "glow", parts: ["gl", "ow"], image: "zimages/consonantblend_l/glow" }, // new
    { word: "gleam", parts: ["gl", "ea", "m"], image: "zimages/consonantblend_l/gleam" }, // new
    { word: "glare", parts: ["gl", "a", "r", "e"], image: "zimages/consonantblend_l/glare" }, // new
    { word: "gloss", parts: ["gl", "o", "ss"], image: "zimages/consonantblend_l/gloss" }, // new

    { word: "place", parts: ["pl", "a", "c", "e"], image: "zimages/consonantblend_l/place" }, // new
    { word: "plant", parts: ["pl", "a", "n", "t"], image: "zimages/consonantblend_l/plant" }, // new
    { word: "plate", parts: ["pl", "a", "t", "e"], image: "zimages/consonantblend_l/plate" }, // new
    { word: "plank", parts: ["pl", "a", "n", "k"], image: "zimages/consonantblend_l/plank" }, // new
    { word: "pluck", parts: ["pl", "u", "ck"], image: "zimages/consonantblend_l/pluck" }, // new
    { word: "plain", parts: ["pl", "ai", "n"], image: "zimages/consonantblend_l/plain" }, // new

    { word: "slam", parts: ["sl", "a", "m"], image: "zimages/consonantblend_l/slam" }, // new
    { word: "slap", parts: ["sl", "a", "p"], image: "zimages/consonantblend_l/slap" }, // new
    { word: "slant", parts: ["sl", "a", "n", "t"], image: "zimages/consonantblend_l/slant" }, // new
    { word: "slick", parts: ["sl", "i", "ck"], image: "zimages/consonantblend_l/slick" }, // new
    { word: "slip", parts: ["sl", "i", "p"], image: "zimages/consonantblend_l/slip" }, // new
    { word: "sloth", parts: ["sl", "o", "th"], image: "zimages/consonantblend_l/sloth" } // new
  ],

  // --------------------
  // CONSONANT BLEND R
  // --------------------
  consonantblend_r: [
    { word: "braid", parts: ["br", "ai", "d"], image: "zimages/consonantblend_r/braid" },
    { word: "brick", parts: ["br", "i", "ck"], image: "zimages/consonantblend_r/brick" },
    { word: "broom", parts: ["br", "oo", "m"], image: "zimages/consonantblend_r/broom" },
    { word: "crate", parts: ["cr", "a", "t", "e"], image: "zimages/consonantblend_r/crate" },
    { word: "cross", parts: ["cr", "o", "ss"], image: "zimages/consonantblend_r/cross" },
    { word: "dress", parts: ["dr", "e", "ss"], image: "zimages/consonantblend_r/dress" },
    { word: "drill", parts: ["dr", "i", "ll"], image: "zimages/consonantblend_r/drill" },
    { word: "drink", parts: ["dr", "i", "n", "k"], image: "zimages/consonantblend_r/drink" },
    { word: "frame", parts: ["fr", "a", "m", "e"], image: "zimages/consonantblend_r/frame" },
    { word: "frost", parts: ["fr", "o", "s", "t"], image: "zimages/consonantblend_r/frost" },
    { word: "grill", parts: ["gr", "i", "ll"], image: "zimages/consonantblend_r/grill" },
    { word: "print", parts: ["pr", "i", "n", "t"], image: "zimages/consonantblend_r/print" },
    { word: "prize", parts: ["pr", "i", "z", "e"], image: "zimages/consonantblend_r/prize" },
    { word: "train", parts: ["tr", "ai", "n"], image: "zimages/consonantblend_r/train" },
    { word: "trash", parts: ["tr", "a", "sh"], image: "zimages/consonantblend_r/trash" },
    { word: "trunk", parts: ["tr", "u", "n", "k"], image: "zimages/consonantblend_r/trunk" },

    { word: "brag", parts: ["br", "a", "g"], image: "zimages/consonantblend_r/brag" }, // new
    { word: "brim", parts: ["br", "i", "m"], image: "zimages/consonantblend_r/brim" }, // new
    { word: "brush", parts: ["br", "u", "sh"], image: "zimages/consonantblend_r/brush" }, // new
    { word: "brass", parts: ["br", "a", "ss"], image: "zimages/consonantblend_r/brass" }, // new
    { word: "bread", parts: ["br", "ea", "d"], image: "zimages/consonantblend_r/bread" }, // new

    { word: "crab", parts: ["cr", "a", "b"], image: "zimages/consonantblend_r/crab" }, // new
    { word: "crack", parts: ["cr", "a", "ck"], image: "zimages/consonantblend_r/crack" }, // new
    { word: "crisp", parts: ["cr", "i", "s", "p"], image: "zimages/consonantblend_r/crisp" }, // new
    { word: "crow", parts: ["cr", "ow"], image: "zimages/consonantblend_r/crow" }, // new
    { word: "crust", parts: ["cr", "u", "s", "t"], image: "zimages/consonantblend_r/crust" }, // new

    { word: "drag", parts: ["dr", "a", "g"], image: "zimages/consonantblend_r/drag" }, // new
    { word: "drip", parts: ["dr", "i", "p"], image: "zimages/consonantblend_r/drip" }, // new
    { word: "droop", parts: ["dr", "oo", "p"], image: "zimages/consonantblend_r/droop" }, // new
    { word: "drain", parts: ["dr", "ai", "n"], image: "zimages/consonantblend_r/drain" }, // new
    { word: "draft", parts: ["dr", "a", "f", "t"], image: "zimages/consonantblend_r/draft" }, // new

    { word: "crab", parts: ["cr", "a", "b"], image: "zimages/consonantblend_r/crab" }, // new
    { word: "crack", parts: ["cr", "a", "ck"], image: "zimages/consonantblend_r/crack" }, // new
    { word: "crisp", parts: ["cr", "i", "s", "p"], image: "zimages/consonantblend_r/crisp" }, // new
    { word: "crow", parts: ["cr", "ow"], image: "zimages/consonantblend_r/crow" }, // new
    { word: "crust", parts: ["cr", "u", "s", "t"], image: "zimages/consonantblend_r/crust" }, // new

    { word: "drag", parts: ["dr", "a", "g"], image: "zimages/consonantblend_r/drag" }, // new
    { word: "drip", parts: ["dr", "i", "p"], image: "zimages/consonantblend_r/drip" }, // new
    { word: "droop", parts: ["dr", "oo", "p"], image: "zimages/consonantblend_r/droop" }, // new
    { word: "drain", parts: ["dr", "ai", "n"], image: "zimages/consonantblend_r/drain" }, // new
    { word: "draft", parts: ["dr", "a", "f", "t"], image: "zimages/consonantblend_r/draft" }, // new

    { word: "fry", parts: ["fr", "y"], image: "zimages/consonantblend_r/fry" }, // new
    { word: "fresh", parts: ["fr", "e", "sh"], image: "zimages/consonantblend_r/fresh" }, // new
    { word: "friend", parts: ["fr", "ie", "nd"], image: "zimages/consonantblend_r/friend" }, // new
    { word: "freight", parts: ["fr", "ei", "gh", "t"], image: "zimages/consonantblend_r/freight" }, // new
    { word: "fruit", parts: ["fr", "ui", "t"], image: "zimages/consonantblend_r/fruit" }, // new

    { word: "grab", parts: ["gr", "a", "b"], image: "zimages/consonantblend_r/grab" }, // new
    { word: "grain", parts: ["gr", "ai", "n"], image: "zimages/consonantblend_r/grain" }, // new
    { word: "grew", parts: ["gr", "ew"], image: "zimages/consonantblend_r/grew" }, // new
    { word: "grip", parts: ["gr", "i", "p"], image: "zimages/consonantblend_r/grip" }, // new
    { word: "groan", parts: ["gr", "oa", "n"], image: "zimages/consonantblend_r/groan" }, // new

    { word: "pram", parts: ["pr", "a", "m"], image: "zimages/consonantblend_r/pram" }, // new
    { word: "press", parts: ["pr", "e", "ss"], image: "zimages/consonantblend_r/press" }, // new
    { word: "pride", parts: ["pr", "i", "d", "e"], image: "zimages/consonantblend_r/pride" }, // new
    { word: "prank", parts: ["pr", "a", "n", "k"], image: "zimages/consonantblend_r/prank" }, // new
    { word: "prove", parts: ["pr", "o", "v", "e"], image: "zimages/consonantblend_r/prove" }, // new

    { word: "track", parts: ["tr", "a", "ck"], image: "zimages/consonantblend_r/track" }, // new
    { word: "trap", parts: ["tr", "a", "p"], image: "zimages/consonantblend_r/trap" }, // new
    { word: "tread", parts: ["tr", "ea", "d"], image: "zimages/consonantblend_r/tread" }, // new
    { word: "treat", parts: ["tr", "ea", "t"], image: "zimages/consonantblend_r/treat" }, // new
    { word: "trout", parts: ["tr", "ou", "t"], image: "zimages/consonantblend_r/trout" } // new
  ],

  // --------------------
  // CONSONANT BLEND S
  // --------------------
  consonantblend_s: [
    { word: "scab", parts: ["sc", "a", "b"], image: "zimages/consonantblend_s/scab" },
    { word: "scarf", parts: ["sc", "ar", "f"], image: "zimages/consonantblend_s/scarf" },
    { word: "scoop", parts: ["sc", "oo", "p"], image: "zimages/consonantblend_s/scoop" },
    { word: "skate", parts: ["sk", "a", "t", "e"], image: "zimages/consonantblend_s/skate" },
    { word: "skull", parts: ["sk", "u", "ll"], image: "zimages/consonantblend_s/skull" },
    { word: "skunk", parts: ["sk", "u", "n", "k"], image: "zimages/consonantblend_s/skunk" },
    { word: "smell", parts: ["sm", "e", "ll"], image: "zimages/consonantblend_s/smell" },
    { word: "smock", parts: ["sm", "o", "ck"], image: "zimages/consonantblend_s/smock" },
    { word: "sneeze", parts: ["sn", "ee", "z", "e"], image: "zimages/consonantblend_s/sneeze" },
    { word: "snip", parts: ["sn", "i", "p"], image: "zimages/consonantblend_s/snip" },
    { word: "snore", parts: ["sn", "or", "e"], image: "zimages/consonantblend_s/snore" },
    { word: "snout", parts: ["sn", "ou", "t"], image: "zimages/consonantblend_s/snout" },
    { word: "stack", parts: ["st", "a", "ck"], image: "zimages/consonantblend_s/stack" },
    { word: "stem", parts: ["st", "e", "m"], image: "zimages/consonantblend_s/stem" },
    { word: "sting", parts: ["st", "i", "ng"], image: "zimages/consonantblend_s/sting" },
    { word: "storm", parts: ["st", "or", "m"], image: "zimages/consonantblend_s/storm" },
    { word: "sweet", parts: ["sw", "ee", "t"], image: "zimages/consonantblend_s/sweet" },
    { word: "swim", parts: ["sw", "i", "m"], image: "zimages/consonantblend_s/swim" },

    { word: "scale", parts: ["sc", "a", "l", "e"], image: "zimages/consonantblend_s/scale" }, // new
    { word: "scold", parts: ["sc", "o", "l", "d"], image: "zimages/consonantblend_s/scold" }, // new
    { word: "scout", parts: ["sc", "ou", "t"], image: "zimages/consonantblend_s/scout" }, // new
    { word: "screen", parts: ["scr", "ee", "n"], image: "zimages/consonantblend_s/screen" }, // new
    { word: "scrap", parts: ["scr", "a", "p"], image: "zimages/consonantblend_s/scrap" }, // new

    { word: "skid", parts: ["sk", "i", "d"], image: "zimages/consonantblend_s/skid" }, // new
    { word: "skill", parts: ["sk", "i", "ll"], image: "zimages/consonantblend_s/skill" }, // new
    { word: "skip", parts: ["sk", "i", "p"], image: "zimages/consonantblend_s/skip" }, // new
    { word: "skirt", parts: ["sk", "ir", "t"], image: "zimages/consonantblend_s/skirt" }, // new
    { word: "skate", parts: ["sk", "a", "t", "e"], image: "zimages/consonantblend_s/skate" }, // new

    { word: "smart", parts: ["sm", "ar", "t"], image: "zimages/consonantblend_s/smart" }, // new
    { word: "smash", parts: ["sm", "a", "sh"], image: "zimages/consonantblend_s/smash" }, // new
    { word: "smirk", parts: ["sm", "ir", "k"], image: "zimages/consonantblend_s/smirk" }, // new
    { word: "smoke", parts: ["sm", "o", "k", "e"], image: "zimages/consonantblend_s/smoke" }, // new

    { word: "snack", parts: ["sn", "a", "ck"], image: "zimages/consonantblend_s/snack" }, // new
    { word: "snap", parts: ["sn", "a", "p"], image: "zimages/consonantblend_s/snap" }, // new
    { word: "snake", parts: ["sn", "a", "k", "e"], image: "zimages/consonantblend_s/snake" }, // new
    { word: "snoop", parts: ["sn", "oo", "p"], image: "zimages/consonantblend_s/snoop" }, // new
    { word: "snow", parts: ["sn", "ow"], image: "zimages/consonantblend_s/snow" }, // new

    { word: "space", parts: ["sp", "a", "c", "e"], image: "zimages/consonantblend_s/space" }, // new
    { word: "spade", parts: ["sp", "a", "d", "e"], image: "zimages/consonantblend_s/spade" }, // new
    { word: "spend", parts: ["sp", "e", "n", "d"], image: "zimages/consonantblend_s/spend" }, // new
    { word: "spice", parts: ["sp", "i", "c", "e"], image: "zimages/consonantblend_s/spice" }, // new
    { word: "spoon", parts: ["sp", "oo", "n"], image: "zimages/consonantblend_s/spoon" }, // new

    { word: "stage", parts: ["st", "a", "g", "e"], image: "zimages/consonantblend_s/stage" }, // new
    { word: "stair", parts: ["st", "ai", "r"], image: "zimages/consonantblend_s/stair" }, // new
    { word: "straw", parts: ["st", "r", "aw"], image: "zimages/consonantblend_s/straw" }, // new
    { word: "string", parts: ["st", "r", "i", "ng"], image: "zimages/consonantblend_s/string" }, // new
    { word: "stone", parts: ["st", "o", "n", "e"], image: "zimages/consonantblend_s/stone" }, // new

    { word: "swirl", parts: ["sw", "ir", "l"], image: "zimages/consonantblend_s/swirl" }, // new
    { word: "swing", parts: ["sw", "i", "ng"], image: "zimages/consonantblend_s/swing" }, // new
    { word: "swarm", parts: ["sw", "ar", "m"], image: "zimages/consonantblend_s/swarm" }, // new
    { word: "swipe", parts: ["sw", "i", "p", "e"], image: "zimages/consonantblend_s/swipe" }, // new
    { word: "swoop", parts: ["sw", "oo", "p"], image: "zimages/consonantblend_s/swoop" } // new
  ],

  // --------------------
  // DIAGRAPHS
  // --------------------
  diagraphs_ch: [
    { word: "beach", parts: ["b", "ea", "ch"], image: "zimages/diagraphs/ch/beach" },
    { word: "bunch", parts: ["b", "u", "n", "ch"], image: "zimages/diagraphs/ch/bunch" },
    { word: "chat", parts: ["ch", "a", "t"], image: "zimages/diagraphs/ch/chat" },
    { word: "cheek", parts: ["ch", "ee", "k"], image: "zimages/diagraphs/ch/cheek" },
    { word: "cheese", parts: ["ch", "ee", "s", "e"], image: "zimages/diagraphs/ch/cheese" },
    { word: "chest", parts: ["ch", "e", "s", "t"], image: "zimages/diagraphs/ch/chest" },
    { word: "chimp", parts: ["ch", "i", "m", "p"], image: "zimages/diagraphs/ch/chimp" },
    { word: "chip", parts: ["ch", "i", "p"], image: "zimages/diagraphs/ch/chip" },
    { word: "chop", parts: ["ch", "o", "p"], image: "zimages/diagraphs/ch/chop" },
    { word: "church", parts: ["ch", "ur", "ch"], image: "zimages/diagraphs/ch/church" },
    { word: "couch", parts: ["c", "ou", "ch"], image: "zimages/diagraphs/ch/couch" },
    { word: "lunch", parts: ["l", "u", "n", "ch"], image: "zimages/diagraphs/ch/lunch" },
    { word: "march", parts: ["m", "ar", "ch"], image: "zimages/diagraphs/ch/march" },
    { word: "peach", parts: ["p", "ea", "ch"], image: "zimages/diagraphs/ch/peach" },
    { word: "pinch", parts: ["p", "i", "n", "ch"], image: "zimages/diagraphs/ch/pinch" },
    { word: "punch", parts: ["p", "u", "n", "ch"], image: "zimages/diagraphs/ch/punch" },
    { word: "search", parts: ["s", "ear", "ch"], image: "zimages/diagraphs/ch/search" },
    { word: "teach", parts: ["t", "ea", "ch"], image: "zimages/diagraphs/ch/teach" },
    { word: "torch", parts: ["t", "or", "ch"], image: "zimages/diagraphs/ch/torch" },

    { word: "chin", parts: ["ch", "i", "n"], image: "zimages/diagraphs/ch/chin" }, // new
    { word: "chef", parts: ["ch", "e", "f"], image: "zimages/diagraphs/ch/chef" }, // new
    { word: "chess", parts: ["ch", "e", "ss"], image: "zimages/diagraphs/ch/chess" }, // new
    { word: "check", parts: ["ch", "e", "ck"], image: "zimages/diagraphs/ch/check" }, // new
    { word: "chick", parts: ["ch", "i", "ck"], image: "zimages/diagraphs/ch/chick" }, // new
    { word: "champ", parts: ["ch", "a", "m", "p"], image: "zimages/diagraphs/ch/champ" }, // new
    { word: "chunk", parts: ["ch", "u", "n", "k"], image: "zimages/diagraphs/ch/chunk" }, // new
    
    { word: "chase", parts: ["ch", "a", "s", "e"], image: "zimages/diagraphs/ch/chase" }, // new
    { word: "chore", parts: ["ch", "or", "e"], image: "zimages/diagraphs/ch/chore" }, // new
    { word: "chime", parts: ["ch", "i", "m", "e"], image: "zimages/diagraphs/ch/chime" }, // new

    { word: "chain", parts: ["ch", "ai", "n"], image: "zimages/diagraphs/ch/chain" }, // new
    { word: "chair", parts: ["ch", "air"], image: "zimages/diagraphs/ch/chair" }, // new
    { word: "chart", parts: ["ch", "ar", "t"], image: "zimages/diagraphs/ch/chart" }, // new
    { word: "cheap", parts: ["ch", "ea", "p"], image: "zimages/diagraphs/ch/cheap" }, // new
    { word: "cheat", parts: ["ch", "ea", "t"], image: "zimages/diagraphs/ch/cheat" }, // new

    { word: "chew", parts: ["ch", "ew"], image: "zimages/diagraphs/ch/chew" }, // new
    { word: "chili", parts: ["ch", "i", "l", "i"], image: "zimages/diagraphs/ch/chili" }, // new
    { word: "churn", parts: ["ch", "ur", "n"], image: "zimages/diagraphs/ch/churn" }, // new

    { word: "bench", parts: ["b", "e", "n", "ch"], image: "zimages/diagraphs/ch/bench" }, // new
    { word: "branch", parts: ["br", "a", "n", "ch"], image: "zimages/diagraphs/ch/branch" }, // new
    { word: "catch", parts: ["c", "a", "t", "ch"], image: "zimages/diagraphs/ch/catch" }, // new
    { word: "cinch", parts: ["c", "i", "n", "ch"], image: "zimages/diagraphs/ch/cinch" }, // new
    { word: "ditch", parts: ["d", "i", "t", "ch"], image: "zimages/diagraphs/ch/ditch" }, // new
    { word: "finch", parts: ["f", "i", "n", "ch"], image: "zimages/diagraphs/ch/finch" }, // new
    { word: "hatch", parts: ["h", "a", "t", "ch"], image: "zimages/diagraphs/ch/hatch" }, // new
    { word: "latch", parts: ["l", "a", "t", "ch"], image: "zimages/diagraphs/ch/latch" }, // new
    { word: "match", parts: ["m", "a", "t", "ch"], image: "zimages/diagraphs/ch/match" }, // new
    { word: "stretch", parts: ["str", "e", "t", "ch"], image: "zimages/diagraphs/ch/stretch" } // new
  ],

  diagraphs_ng: [
    { word: "bang", parts: ["b", "a", "ng"], image: "zimages/diagraphs/ng/bang" },
    { word: "fang", parts: ["f", "a", "ng"], image: "zimages/diagraphs/ng/fang" },
    { word: "gong", parts: ["g", "o", "ng"], image: "zimages/diagraphs/ng/gong" },
    { word: "king", parts: ["k", "i", "ng"], image: "zimages/diagraphs/ng/king" },
    { word: "long", parts: ["l", "o", "ng"], image: "zimages/diagraphs/ng/long" },
    { word: "lung", parts: ["l", "u", "ng"], image: "zimages/diagraphs/ng/lung" },
    { word: "pong", parts: ["p", "o", "ng"], image: "zimages/diagraphs/ng/pong" },
    { word: "ring", parts: ["r", "i", "ng"], image: "zimages/diagraphs/ng/ring" },
    { word: "rung", parts: ["r", "u", "ng"], image: "zimages/diagraphs/ng/rung" },
    { word: "sing", parts: ["s", "i", "ng"], image: "zimages/diagraphs/ng/sing" },
    { word: "song", parts: ["s", "o", "ng"], image: "zimages/diagraphs/ng/song" },
    { word: "spring", parts: ["sp", "r", "i", "ng"], image: "zimages/diagraphs/ng/spring" },
    { word: "sting", parts: ["st", "i", "ng"], image: "zimages/diagraphs/ng/sting" },
    { word: "string", parts: ["str", "i", "ng"], image: "zimages/diagraphs/ng/string" },
    { word: "strong", parts: ["str", "o", "ng"], image: "zimages/diagraphs/ng/strong" },
    { word: "swing", parts: ["sw", "i", "ng"], image: "zimages/diagraphs/ng/swing" },
    { word: "tong", parts: ["t", "o", "ng"], image: "zimages/diagraphs/ng/tong" },
    { word: "wing", parts: ["w", "i", "ng"], image: "zimages/diagraphs/ng/wing" },

    { word: "hang", parts: ["h", "a", "ng"], image: "zimages/diagraphs/ng/hang" }, // new
    { word: "sang", parts: ["s", "a", "ng"], image: "zimages/diagraphs/ng/sang" }, // new
    { word: "sung", parts: ["s", "u", "ng"], image: "zimages/diagraphs/ng/sung" }, // new
    { word: "gang", parts: ["g", "a", "ng"], image: "zimages/diagraphs/ng/gang" }, // new

    { word: "clang", parts: ["cl", "a", "ng"], image: "zimages/diagraphs/ng/clang" }, // new
    { word: "slang", parts: ["sl", "a", "ng"], image: "zimages/diagraphs/ng/slang" }, // new
    { word: "cling", parts: ["cl", "i", "ng"], image: "zimages/diagraphs/ng/cling" }, // new
    { word: "sling", parts: ["sl", "i", "ng"], image: "zimages/diagraphs/ng/sling" }, // new
    { word: "fling", parts: ["fl", "i", "ng"], image: "zimages/diagraphs/ng/fling" }, // new
    { word: "flung", parts: ["fl", "u", "ng"], image: "zimages/diagraphs/ng/flung" }, // new

    { word: "bring", parts: ["br", "i", "ng"], image: "zimages/diagraphs/ng/bring" }, // new
    { word: "wring", parts: ["wr", "i", "ng"], image: "zimages/diagraphs/ng/wring" }, // new
    { word: "wrong", parts: ["wr", "o", "ng"], image: "zimages/diagraphs/ng/wrong" }, // new
    { word: "stung", parts: ["st", "u", "ng"], image: "zimages/diagraphs/ng/stung" }, // new
    { word: "sprung", parts: ["spr", "u", "ng"], image: "zimages/diagraphs/ng/sprung" }, // new

    { word: "thong", parts: ["th", "o", "ng"], image: "zimages/diagraphs/ng/thong" }, // new
    { word: "along", parts: ["a", "l", "o", "ng"], image: "zimages/diagraphs/ng/along" }, // new
    { word: "young", parts: ["y", "ou", "ng"], image: "zimages/diagraphs/ng/young" }, // new
    { word: "sitting", parts: ["s", "i", "tt", "i", "ng"], image: "zimages/diagraphs/ng/sitting" }, // new    
    { word: "ping", parts: ["p", "i", "ng"], image: "zimages/diagraphs/ng/ping" }, // new
    { word: "zing", parts: ["z", "i", "ng"], image: "zimages/diagraphs/ng/zing" } // new
  ],

  diagraphs_sh: [
    { word: "blush", parts: ["bl", "u", "sh"], image: "zimages/diagraphs/sh/blush" },
    { word: "cash", parts: ["c", "a", "sh"], image: "zimages/diagraphs/sh/cash" },
    { word: "ship", parts: ["sh", "i", "p"], image: "zimages/diagraphs/sh/ship" },
    { word: "shrimp", parts: ["sh", "r", "i", "m", "p"], image: "zimages/diagraphs/sh/shrimp" },
    { word: "shrug", parts: ["sh", "r", "u", "g"], image: "zimages/diagraphs/sh/shrug" },

    { word: "shock", parts: ["sh", "o", "ck"], image: "zimages/diagraphs/sh/shock" }, // new
    { word: "shook", parts: ["sh", "oo", "k"], image: "zimages/diagraphs/sh/shook" }, // new
    { word: "shoot", parts: ["sh", "oo", "t"], image: "zimages/diagraphs/sh/shoot" }, // new
    { word: "shack", parts: ["sh", "a", "ck"], image: "zimages/diagraphs/sh/shack" }, // new
    { word: "shell", parts: ["sh", "e", "ll"], image: "zimages/diagraphs/sh/shell" }, // new
    { word: "shelf", parts: ["sh", "e", "l", "f"], image: "zimages/diagraphs/sh/shelf" }, // new
    { word: "shrub", parts: ["sh", "r", "u", "b"], image: "zimages/diagraphs/sh/shrub" }, // new

    { word: "shade", parts: ["sh", "a", "d", "e"], image: "zimages/diagraphs/sh/shade" }, // new
    { word: "shake", parts: ["sh", "a", "k", "e"], image: "zimages/diagraphs/sh/shake" }, // new
    { word: "shine", parts: ["sh", "i", "n", "e"], image: "zimages/diagraphs/sh/shine" }, // new
    { word: "shrine", parts: ["sh", "r", "i", "n", "e"], image: "zimages/diagraphs/sh/shrine" }, // new

    { word: "sharp", parts: ["sh", "ar", "p"], image: "zimages/diagraphs/sh/sharp" }, // new
    { word: "sheep", parts: ["sh", "ee", "p"], image: "zimages/diagraphs/sh/sheep" }, // new
    { word: "sheet", parts: ["sh", "ee", "t"], image: "zimages/diagraphs/sh/sheet" }, // new
    { word: "shirt", parts: ["sh", "ir", "t"], image: "zimages/diagraphs/sh/shirt" }, // new
    { word: "shore", parts: ["sh", "or", "e"], image: "zimages/diagraphs/sh/shore" }, // new
    { word: "short", parts: ["sh", "or", "t"], image: "zimages/diagraphs/sh/short" }, // new
    { word: "shout", parts: ["sh", "ou", "t"], image: "zimages/diagraphs/sh/shout" }, // new

    { word: "shrink", parts: ["sh", "r", "i", "n", "k"], image: "zimages/diagraphs/sh/shrink" }, // new
    { word: "shrill", parts: ["sh", "r", "i", "ll"], image: "zimages/diagraphs/sh/shrill" }, // new
    { word: "shuffle", parts: ["sh", "u", "ff", "l", "e"], image: "zimages/diagraphs/sh/shuffle" }, // new

    { word: "shower", parts: ["sh", "ow", "er"], image: "zimages/diagraphs/sh/shower" }, // new
    { word: "shimmer", parts: ["sh", "i", "mm", "er"], image: "zimages/diagraphs/sh/shimmer" }, // new
    { word: "shiver", parts: ["sh", "i", "v", "er"], image: "zimages/diagraphs/sh/shiver" } // new
  ],

  diagraphs_th: [
    { word: "bath", parts: ["b", "a", "th"], image: "zimages/diagraphs/th/bath" },
    { word: "earth", parts: ["ear", "th"], image: "zimages/diagraphs/th/earth" },
    { word: "moth", parts: ["m", "o", "th"], image: "zimages/diagraphs/th/moth" },
    { word: "sloth", parts: ["sl", "o", "th"], image: "zimages/diagraphs/th/sloth" },
    { word: "thick", parts: ["th", "i", "ck"], image: "zimages/diagraphs/th/thick" },
    { word: "thief", parts: ["th", "ie", "f"], image: "zimages/diagraphs/th/thief" },
    { word: "think", parts: ["th", "i", "n", "k"], image: "zimages/diagraphs/th/think" },
    { word: "thorn", parts: ["th", "or", "n"], image: "zimages/diagraphs/th/thorn" },
    { word: "three", parts: ["th", "r", "ee"], image: "zimages/diagraphs/th/three" },
    { word: "thumb", parts: ["th", "u", "m", "b"], image: "zimages/diagraphs/th/thumb" },
    { word: "tooth", parts: ["t", "oo", "th"], image: "zimages/diagraphs/th/tooth" },

    { word: "thank", parts: ["th", "a", "n", "k"], image: "zimages/diagraphs/th/thank" }, // new
    { word: "thin", parts: ["th", "i", "n"], image: "zimages/diagraphs/th/thin" }, // new
    { word: "thing", parts: ["th", "i", "ng"], image: "zimages/diagraphs/th/thing" }, // new
    { word: "then", parts: ["th", "e", "n"], image: "zimages/diagraphs/th/then" }, // new
    { word: "them", parts: ["th", "e", "m"], image: "zimages/diagraphs/th/them" }, // new
    { word: "thirst", parts: ["th", "ir", "s", "t"], image: "zimages/diagraphs/th/thirst" }, // new

    { word: "throb", parts: ["th", "r", "o", "b"], image: "zimages/diagraphs/th/throb" }, // new
    { word: "thud", parts: ["th", "u", "d"], image: "zimages/diagraphs/th/thud" }, // new
    { word: "thug", parts: ["th", "u", "g"], image: "zimages/diagraphs/th/thug" }, // new
    { word: "thumbs", parts: ["th", "u", "m", "b", "s"], image: "zimages/diagraphs/th/thumbs" }, // new
    { word: "thump", parts: ["th", "u", "m", "p"], image: "zimages/diagraphs/th/thump" }, // new
    { word: "thunder", parts: ["th", "u", "n", "d", "er"], image: "zimages/diagraphs/th/thunder" }, // new

    { word: "thatch", parts: ["th", "a", "t", "ch"], image: "zimages/diagraphs/th/thatch" }, // new
    { word: "thatch", parts: ["th", "a", "t", "ch"], image: "zimages/diagraphs/th/thatch" }, // new
    { word: "thaw", parts: ["th", "aw"], image: "zimages/diagraphs/th/thaw" }, // new
    { word: "thrice", parts: ["th", "r", "i", "c", "e"], image: "zimages/diagraphs/th/thrice" }, // new

    { word: "there", parts: ["th", "ere"], image: "zimages/diagraphs/th/there" }, // new
    { word: "these", parts: ["th", "e", "s", "e"], image: "zimages/diagraphs/th/these" }, // new
    { word: "they", parts: ["th", "ey"], image: "zimages/diagraphs/th/they" }, // new

    { word: "thrice", parts: ["th", "r", "i", "c", "e"], image: "zimages/diagraphs/th/thrice" }, // new
    { word: "throw", parts: ["th", "r", "ow"], image: "zimages/diagraphs/th/throw" }, // new
    { word: "thinker", parts: ["th", "i", "n", "k", "er"], image: "zimages/diagraphs/th/thinker" }, // new

    { word: "throne", parts: ["th", "r", "o", "n", "e"], image: "zimages/diagraphs/th/throne" }, // new
    { word: "throat", parts: ["th", "r", "oa", "t"], image: "zimages/diagraphs/th/throat" }, // new
    { word: "thrive", parts: ["th", "r", "i", "v", "e"], image: "zimages/diagraphs/th/thrive" } // new
  ]
};


/* ===================================================== */
/* ⭐⭐⭐⭐⭐ PHONICS ENGINE — COPY AND PASTE THIS PART ⭐⭐⭐⭐⭐ */
/* ===================================================== */

/* ----------------------------------------------- */
/* URL WORD SET LOADER */
/* ----------------------------------------------- */

const urlParams = new URLSearchParams(window.location.search)
const selectedSet = urlParams.get("set") || ""

/* ?set=longvowels_a                 -> one sound
   ?set=longvowels_a,diagraphs_sh    -> several sounds mixed together
   ?set=all                          -> every sound in wordSets        */
let chosenKeys = selectedSet.toLowerCase() === "all"
  ? Object.keys(wordSets)
  : selectedSet.split(",").map(k => k.trim()).filter(k => wordSets[k])

/* nothing valid picked? fall back to the old default */
if(chosenKeys.length === 0) chosenKeys = ["controlled_or"]

/* join all picked lists into one, skipping exact duplicates (same image) */
const words = []
const seenWords = new Set()
chosenKeys.forEach(key => {
  wordSets[key].forEach(w => {
    const id = w.image || w.word
    if(!seenWords.has(id)){
      seenWords.add(id)
      words.push(w)
    }
  })
})

let currentIndex = 0
let selectedLetters = []


/* ----------------------------------------------- */
/* DOM ELEMENTS */
/* ----------------------------------------------- */

const imageEl = document.getElementById("image")
const lettersEl = document.getElementById("letters")
const blendBtn = document.getElementById("blendBtn")
const spinBtn = document.getElementById("spinBtn")

/* HEADER BUTTONS */

const shuffleBtn = document.getElementById("shuffleBtn")
const prevWordBtn = document.getElementById("prevWordBtn")
const nextWordBtn = document.getElementById("nextWordBtn")
const mainMenuBtn = document.getElementById("mainMenuBtn")


/* ===================================================== */
/* IMAGE PLACEHOLDER SYSTEM (CandyTrack style) */
/* ===================================================== */

function loadImage(basePath){

const placeholder = "zimages/zplaceholder.png"

/* show placeholder immediately */
imageEl.src = placeholder

const extensions = [".png",".jpg",".jpeg"]

let loaded = false

extensions.forEach(ext=>{

const img = new Image()

img.onload = function(){

if(!loaded){
loaded = true
imageEl.src = basePath + ext
}

}

img.src = basePath + ext

})

}


/* ----------------------------------------------- */
/* LOAD WORD */
/* ----------------------------------------------- */

function loadWord(){

const data = words[currentIndex]

lettersEl.innerHTML=""
selectedLetters=[]

/* IMAGE */

loadImage(data.image)

/* LETTERS */

data.parts.forEach((part,i)=>{

const btn=document.createElement("button")
btn.className="letter-btn"
btn.textContent=part

btn.onclick=()=>selectLetter(btn,i)

lettersEl.appendChild(btn)

})

blendBtn.disabled=true
blendBtn.classList.remove("ready")

spinBtn.disabled=true
spinBtn.classList.remove("active")
spinBtn.classList.add("muted")

}


/* ----------------------------------------------- */
/* SELECT LETTER */
/* ----------------------------------------------- */

function selectLetter(btn,index){

if(btn.classList.contains("selected")) return

btn.classList.add("selected")
selectedLetters.push(index)

if(selectedLetters.length===words[currentIndex].parts.length){

blendBtn.disabled=false
blendBtn.classList.add("ready")

}

}


/* ----------------------------------------------- */
/* BLEND BUTTON */
/* ----------------------------------------------- */

blendBtn.onclick=()=>{

blendBtn.classList.remove("ready")

document.querySelectorAll(".letter-btn").forEach(btn=>{

btn.classList.remove("selected")
btn.classList.add("blended")

})

setTimeout(()=>{

spinBtn.disabled=false
spinBtn.classList.remove("muted")
spinBtn.classList.add("active")

},900)

}


/* ----------------------------------------------- */
/* HEADER BUTTON EVENTS */
/* ----------------------------------------------- */

shuffleBtn.onclick=()=>{

currentIndex = Math.floor(Math.random()*words.length)
loadWord()

}

prevWordBtn.onclick=()=>{

currentIndex--
if(currentIndex<0) currentIndex = words.length-1
loadWord()

}

nextWordBtn.onclick=()=>{

currentIndex++
if(currentIndex>=words.length) currentIndex=0
loadWord()

}

mainMenuBtn.onclick=()=>{

window.location.href="index.html"

}


/* ===================================================== */
/* 🎮 GAMEPLAY SELECTOR EVENT (Rigging Switch) */
/* ===================================================== */

const rigSelector = document.getElementById("rigSelector")

rigSelector.addEventListener("change", function(){

rigMode = this.value

console.log("Gameplay mode:", rigMode)

/* RESET RIGGING 3 */
rig3Pattern = []
rig3Index = 0

/* RESET RIGGING 2 MEMORY */
lastResult = "miss"
streak = 0
spinsSinceScore = 0

})

/* ===================================================== */
/* END GAMEPLAY SELECTOR */
/* ===================================================== */



/* ===================================================== */
/* END GAMEPLAY SELECTOR */
/* ===================================================== */

/* ----------------------------------------------- */
/* INITIAL LOAD */
/* ----------------------------------------------- */

loadWord()


/* ===================================================== */
/* ⭐⭐⭐⭐⭐ END PHONICS ENGINE — COPY AND PASTE THIS PART ⭐⭐⭐⭐⭐ */
/* ===================================================== */






/* ===================================================== */
/* GAME ENGINE – WHEEL */
/* ===================================================== */


/* ===================================================== */
/* 🎨 25 WHEEL THEMES                                    */
/* goal   = the emoji that wins a point (3 slices)       */
/* others = the 5 other slices                           */
/* colors = 8 slice colours                              */
/* rim / hub / bulb / pointer = wheel frame colours      */
/* sparkle = emojis flying off the wheel while it spins  */
/* ===================================================== */

const themes = {

fruit: {
  name:"🍎 Fruit Wheel", goal:"🍎", goalName:"apple",
  others:["🍊","🍋","🍍","🍇","🍉"],
  colors:["#ffadad","#ffd6a5","#fdffb6","#caffbf","#9bf6ff","#a0c4ff","#bdb2ff","#ffc6ff"],
  rim:["#ff595e","#ffca3a"], accent:"#ffffff", bulb:"#fff3b0",
  hub:["#ffd84d","#ff9f1c"], hubText:"#5a2d00", pointer:"#ff3b3b",
  page:"#e9f6ff", text:"#222", popup:"#fffdf5",
  sparkle:["✨","🍎","🍊","⭐"],
  confetti:["#ff595e","#ffca3a","#8ac926","#1982c4","#6a4c93","#ff924c"],
  confettiEmoji:["🍎","🍊","🍋","🍇","🍉"]
},

candy: {
  name:"🍭 Candy Land", goal:"🍭", goalName:"lollipop",
  others:["🍬","🍫","🧁","🍩","🍪"],
  colors:["#ff8fc8","#ffd6ec","#c8a2ff","#ffe1f0","#ff6fb5","#fbe7ff","#9ad7ff","#ffc4e1"],
  rim:["#ff4fa3","#ffffff"], accent:"#ffffff", bulb:"#ffe0f0",
  hub:["#ff9ed2","#ff4fa3"], hubText:"#ffffff", pointer:"#ff4fa3",
  page:"#fff0f8", text:"#6b1d45", popup:"#fff5fb",
  sparkle:["🍬","💖","✨","🍭"],
  confetti:["#ff66cc","#ff9ecf","#b388ff","#7fdbff","#fff176","#ff5c8a"],
  confettiEmoji:["🍬","🍭","💖","🧁","🍩"]
},

ocean: {
  name:"🐠 Under the Sea", goal:"🐠", goalName:"fish",
  others:["🐙","🐳","🦀","🐚","🐬"],
  colors:["#48cae4","#90e0ef","#00b4d8","#caf0f8","#0096c7","#ade8f4","#7fd8e8","#e0fbfc"],
  rim:["#0077b6","#90e0ef"], accent:"#ffffff", bulb:"#caf0f8",
  hub:["#7fffd4","#00b4d8"], hubText:"#03506f", pointer:"#ff7f50",
  page:"#dff6ff", text:"#03506f", popup:"#f0fcff",
  sparkle:["🫧","🫧","✨","💦"],
  confetti:["#00b4d8","#48cae4","#90e0ef","#0077b6","#ffffff","#7fffd4"],
  confettiEmoji:["🫧","🐚","🐠","🐬","⭐"]
},

space: {
  name:"🚀 Outer Space", goal:"🚀", goalName:"rocket",
  others:["🪐","🌙","⭐","☄️","🛸"],
  colors:["#3a2f8f","#5b47c9","#1b2366","#7b61ff","#2d1b69","#4b3aa8","#24306e","#6a4cd6"],
  rim:["#b388ff","#00e5ff"], accent:"#ffd84d", bulb:"#fff6b0",
  hub:["#9b7bff","#4527a0"], hubText:"#ffffff", pointer:"#00e5ff",
  page:"#1d2157", text:"#ffffff", popup:"#f3f0ff",
  sparkle:["⭐","✨","💫","🌟"],
  confetti:["#b388ff","#7fdbff","#ffffff","#ffd84d","#ff66cc","#00e5ff"],
  confettiEmoji:["⭐","🌟","💫","🪐","🚀"]
},

farm: {
  name:"🐷 Farm Friends", goal:"🐷", goalName:"pig",
  others:["🐮","🐔","🐴","🐑","🐥"],
  colors:["#ffd6a5","#caffbf","#fdffb6","#ffb4a2","#e9f5db","#ffe5b4","#b5e48c","#ffcad4"],
  rim:["#d94b3d","#f6d36b"], accent:"#ffffff", bulb:"#fff3b0",
  hub:["#ef6b5b","#c9372a"], hubText:"#ffffff", pointer:"#8b5a2b",
  page:"#fdf6e3", text:"#5a3311", popup:"#fffaf0",
  sparkle:["🌾","✨","🌻","🌽"],
  confetti:["#ffd84d","#e53935","#3ecf5b","#8b5a2b","#ff8c00","#ffffff"],
  confettiEmoji:["🌻","🌽","🥕","🐷","🌾"]
},

jungle: {
  name:"🦁 Jungle Safari", goal:"🦁", goalName:"lion",
  others:["🐒","🦒","🐘","🦓","🦜"],
  colors:["#80b918","#d4e09b","#55a630","#f6f4d2","#2b9348","#cbdfbd","#aacc00","#eef5db"],
  rim:["#386641","#f2cc8f"], accent:"#fefae0", bulb:"#fff3b0",
  hub:["#ffd166","#ee9b00"], hubText:"#3a2400", pointer:"#bc6c25",
  page:"#eef7e4", text:"#1b4332", popup:"#fbfff5",
  sparkle:["🌿","🍃","✨","🌴"],
  confetti:["#80b918","#ffd166","#ee9b00","#386641","#f2cc8f","#2b9348"],
  confettiEmoji:["🌿","🌴","🍌","🦁","🍃"]
},

bugs: {
  name:"🐞 Bug Garden", goal:"🐞", goalName:"ladybug",
  others:["🐝","🦋","🐛","🐌","🐜"],
  colors:["#c7f9cc","#ffcad4","#fff3b0","#b5e48c","#ffd6ff","#e9ff70","#a0e7e5","#ffe5ec"],
  rim:["#2d6a4f","#ff4d6d"], accent:"#ffffff", bulb:"#fff3b0",
  hub:["#ff6b6b","#c9184a"], hubText:"#ffffff", pointer:"#2d6a4f",
  page:"#f1faee", text:"#1b4332", popup:"#fbfff8",
  sparkle:["🌸","🍃","✨","🌼"],
  confetti:["#ff4d6d","#ffd60a","#70e000","#ffffff","#ff8fab","#38b000"],
  confettiEmoji:["🐞","🌸","🌼","🍃","🦋"]
},

icecream: {
  name:"🍦 Ice Cream Shop", goal:"🍦", goalName:"ice cream",
  others:["🍰","🍮","🍧","🍨","🎂"],
  colors:["#fff1e6","#fde2e4","#e2ece9","#fad2e1","#dfe7fd","#ffefcf","#cddafd","#bee1e6"],
  rim:["#ff8fab","#a0e7e5"], accent:"#ffffff", bulb:"#fff5f8",
  hub:["#ffc8dd","#ff8fab"], hubText:"#7a1f3d", pointer:"#ff8fab",
  page:"#fff7fa", text:"#7a1f3d", popup:"#fffafc",
  sparkle:["🍒","✨","💖","🍓"],
  confetti:["#ffc8dd","#bde0fe","#a2d2ff","#ffafcc","#cdb4db","#fff3b0"],
  confettiEmoji:["🍦","🍒","🍰","🍓","✨"]
},

veggies: {
  name:"🥕 Veggie Patch", goal:"🥕", goalName:"carrot",
  others:["🥦","🌽","🍅","🥒","🍆"],
  colors:["#caffbf","#ffd6a5","#d8f3dc","#ffadad","#b7e4c7","#fdffb6","#95d5b2","#ffe5d9"],
  rim:["#2d6a4f","#ff9f1c"], accent:"#ffffff", bulb:"#fff3b0",
  hub:["#ffb347","#ff7b00"], hubText:"#ffffff", pointer:"#2d6a4f",
  page:"#f3fbea", text:"#1b4332", popup:"#fafff5",
  sparkle:["🌱","✨","🥬","🍃"],
  confetti:["#ff7b00","#40916c","#ffd166","#e63946","#95d5b2","#ffffff"],
  confettiEmoji:["🥕","🥦","🌽","🍅","🌱"]
},

weather: {
  name:"🌈 Weather Wheel", goal:"🌈", goalName:"rainbow",
  others:["☀️","⛅","❄️","⚡","☔"],
  colors:["#a2d2ff","#fff3b0","#cdeffd","#ffd6a5","#bde0fe","#e2f0cb","#c3bef0","#ffe5ec"],
  rim:["#4d96ff","#ffd60a"], accent:"#ffffff", bulb:"#ffffff",
  hub:["#ffe066","#ffb703"], hubText:"#5a3d00", pointer:"#4d96ff",
  page:"#e6f6ff", text:"#1d4e89", popup:"#f7fcff",
  sparkle:["☁️","✨","🌈","💧"],
  confetti:["#ff5a5a","#ff9a1f","#ffd60a","#3ee07a","#3cb4ff","#b07cff"],
  confettiEmoji:["🌈","☁️","☀️","⭐","💧"]
},

vehicles: {
  name:"🚗 Things That Go", goal:"🚗", goalName:"car",
  others:["🚌","🚒","🚓","🚜","✈️"],
  colors:["#ff6b6b","#ffd93d","#6bcb77","#4d96ff","#ff9f45","#c77dff","#ffe066","#5ce1e6"],
  rim:["#222222","#ffd93d"], accent:"#ffffff", bulb:"#fff3b0",
  hub:["#4d96ff","#1d4e89"], hubText:"#ffffff", pointer:"#ff3b3b",
  page:"#eef3f8", text:"#222", popup:"#ffffff",
  sparkle:["💨","✨","⭐","🏁"],
  confetti:["#ff6b6b","#ffd93d","#6bcb77","#4d96ff","#222222","#ffffff"],
  confettiEmoji:["🏁","🚗","⭐","🚌","💨"]
},

sports: {
  name:"⚽ Sports Day", goal:"⚽", goalName:"football",
  others:["🏀","🏈","🎾","🏐","⚾"],
  colors:["#6bcb77","#4caf50","#a5d6a7","#43a047","#81c784","#388e3c","#c8e6c9","#2e7d32"],
  rim:["#ffffff","#ff3b3b"], accent:"#ffffff", bulb:"#ffffff",
  hub:["#ffa94d","#f76707"], hubText:"#ffffff", pointer:"#ffd700",
  page:"#eaf9ea", text:"#1b5e20", popup:"#fbfff9",
  sparkle:["⭐","🏅","✨","💨"],
  confetti:["#3ecf5b","#ffffff","#ffd84d","#ff3b3b","#2f80ff","#ff8c00"],
  confettiEmoji:["🏅","🏆","⚽","⭐","🎉"]
},

music: {
  name:"🎸 Music Party", goal:"🎸", goalName:"guitar",
  others:["🥁","🎺","🎹","🎷","🎻"],
  colors:["#ff7eb3","#7b61ff","#00d1ff","#ffd60a","#ff4ecd","#00f5a0","#ff9f1c","#b388ff"],
  rim:["#111111","#ff4ecd"], accent:"#ffffff", bulb:"#00f5ff",
  hub:["#333333","#000000"], hubText:"#ffffff", pointer:"#ff4ecd",
  page:"#f3edff", text:"#3c096c", popup:"#fbf8ff",
  sparkle:["🎵","🎶","✨","⭐"],
  confetti:["#ff4ecd","#7b61ff","#00d1ff","#ffd60a","#00f5a0","#ffffff"],
  confettiEmoji:["🎵","🎶","🎸","🥁","⭐"]
},

toys: {
  name:"🧸 Toy Box", goal:"🧸", goalName:"teddy bear",
  others:["🪀","🧩","🎲","🪁","🚂"],
  colors:["#ff6b6b","#ffa94d","#ffe066","#69db7c","#4dabf7","#b197fc","#ff8fab","#63e6be"],
  rim:["#ff6b6b","#4dabf7"], accent:"#ffffff", bulb:"#ffffff",
  hub:["#ffe066","#fab005"], hubText:"#5f3dc4", pointer:"#5f3dc4",
  page:"#f4f0ff", text:"#3b2a8f", popup:"#fdfbff",
  sparkle:["⭐","🎉","✨","🎈"],
  confetti:["#ff3b3b","#2f80ff","#ffd84d","#3ecf5b","#ff8c00","#b388ff"],
  confettiEmoji:["🎉","🎈","🧩","⭐","🧸"]
},

flowers: {
  name:"🌸 Flower Garden", goal:"🌸", goalName:"blossom",
  others:["🌻","🌷","🌹","🌼","🌺"],
  colors:["#ffc8dd","#d8f3dc","#ffafcc","#fff3b0","#cdb4db","#b7e4c7","#ffe5ec","#e2ece9"],
  rim:["#ff8fab","#52b788"], accent:"#ffffff", bulb:"#fff0f6",
  hub:["#ffafcc","#ff6b9e"], hubText:"#ffffff", pointer:"#52b788",
  page:"#f3fbea", text:"#c9184a", popup:"#fffafc",
  sparkle:["🌸","🌼","✨","🍃"],
  confetti:["#ffafcc","#ffc8dd","#cdb4db","#ffd6a5","#b9fbc0","#ffffff"],
  confettiEmoji:["🌸","🌼","🌷","🦋","✨"]
},

dinos: {
  name:"🦕 Dino Land", goal:"🦕", goalName:"dinosaur",
  others:["🦖","🌋","🥚","🌴","🦴"],
  colors:["#a7c957","#f2e8cf","#6a994e","#ffd8a8","#bc4749","#dde5b6","#adc178","#f4a261"],
  rim:["#386641","#bc6c25"], accent:"#fefae0", bulb:"#ffe8a3",
  hub:["#f4a261","#bc6c25"], hubText:"#ffffff", pointer:"#386641",
  page:"#f4f1de", text:"#386641", popup:"#fffdf3",
  sparkle:["🌿","✨","🥚","🍃"],
  confetti:["#a7c957","#6a994e","#f4a261","#bc4749","#f2e8cf","#ffd166"],
  confettiEmoji:["🦕","🦖","🌴","🥚","🌿"]
},

pets: {
  name:"🐱 Pet Shop", goal:"🐱", goalName:"kitty",
  others:["🐹","🐰","🐭","🐠","🐦"],
  colors:["#ffd6e0","#c1fba4","#fff3b0","#a0e7e5","#ffcad4","#e4c1f9","#fcf6bd","#d0f4de"],
  rim:["#ff99c8","#a9def9"], accent:"#ffffff", bulb:"#ffffff",
  hub:["#a9def9","#4d96ff"], hubText:"#ffffff", pointer:"#ff99c8",
  page:"#fff5f8", text:"#6d2e46", popup:"#fffafc",
  sparkle:["🐾","💕","✨","🦴"],
  confetti:["#ff99c8","#a9def9","#e4c1f9","#fcf6bd","#d0f4de","#ffffff"],
  confettiEmoji:["🐾","💕","🐱","🐰","⭐"]
},

winter: {
  name:"⛄ Winter Fun", goal:"⛄", goalName:"snowman",
  others:["❄️","🧤","🧣","🎿","🧊"],
  colors:["#e0f4ff","#a2d2ff","#ffffff","#bde0fe","#cdeffd","#90e0ef","#f0f8ff","#caf0f8"],
  rim:["#7fc8ff","#ffffff"], accent:"#7fc8ff", bulb:"#ffffff",
  hub:["#e6f6ff","#8fd0ff"], hubText:"#0b4f8a", pointer:"#e63946",
  page:"#eaf6ff", text:"#0b4f8a", popup:"#f7fcff",
  sparkle:["❄️","✨","❄️","💙"],
  confetti:["#ffffff","#bfe6ff","#7fc8ff","#e0f4ff","#a0c4ff","#d6e6ff"],
  confettiEmoji:["❄️","⛄","✨","❄️","💙"]
},

party: {
  name:"🎈 Birthday Party", goal:"🎈", goalName:"balloon",
  others:["🎉","🎁","🎂","🎊","🪅"],
  colors:["#ff595e","#ffca3a","#8ac926","#1982c4","#6a4c93","#ff924c","#ff6fb5","#52a675"],
  rim:["#ff595e","#ffca3a"], accent:"#ffffff", bulb:"#fff3b0",
  hub:["#ff8fab","#ff006e"], hubText:"#ffffff", pointer:"#6a4c93",
  page:"#fff8f0", text:"#6a4c93", popup:"#fffdf8",
  sparkle:["🎉","🎊","✨","🎈"],
  confetti:["#ff595e","#ffca3a","#8ac926","#1982c4","#6a4c93","#ff8fab"],
  confettiEmoji:["🎈","🎉","🎂","🎁","🎊"]
},

treasure: {
  name:"💎 Treasure Chest", goal:"💎", goalName:"diamond",
  others:["🪙","👑","💍","🔮","🗝️"],
  colors:["#ffd60a","#7b2cbf","#ffc300","#3c096c","#ffe066","#5a189a","#f9c74f","#9d4edd"],
  rim:["#ffd700","#7b2cbf"], accent:"#ffd700", bulb:"#fff6b0",
  hub:["#ffe066","#ffb703"], hubText:"#3c096c", pointer:"#ffd700",
  page:"#f6efff", text:"#3c096c", popup:"#fffbea",
  sparkle:["✨","💎","🪙","🌟"],
  confetti:["#ffd700","#ffc300","#9d4edd","#e0aaff","#ffffff","#4cc9f0"],
  confettiEmoji:["💎","🪙","👑","✨","🌟"]
},

breakfast: {
  name:"🥞 Yummy Breakfast", goal:"🥞", goalName:"pancakes",
  others:["🍳","🥐","🧇","🥓","🥛"],
  colors:["#ffe8a3","#fff3d6","#f6c177","#ffffff","#ffd27f","#fde4cf","#f4a261","#fff8e1"],
  rim:["#c68642","#fff3d6"], accent:"#ffffff", bulb:"#fff3b0",
  hub:["#ffd27f","#e09f3e"], hubText:"#5a3311", pointer:"#c68642",
  page:"#fff8ec", text:"#5a3311", popup:"#fffcf5",
  sparkle:["🧈","✨","🍓","☕"],
  confetti:["#ffd27f","#e09f3e","#ffffff","#c68642","#ff8fab","#ffe8a3"],
  confettiEmoji:["🥞","🍓","🧈","🥐","✨"]
},

fastfood: {
  name:"🍔 Burger Bar", goal:"🍔", goalName:"burger",
  others:["🍕","🍟","🌭","🌮","🥤"],
  colors:["#ffd23f","#e63946","#ffe3a3","#f77f00","#fff3b0","#ff6b6b","#ffd166","#7cb518"],
  rim:["#e63946","#ffd23f"], accent:"#ffffff", bulb:"#fff3b0",
  hub:["#ffd23f","#f77f00"], hubText:"#7a2e00", pointer:"#e63946",
  page:"#fff9e8", text:"#7a2e00", popup:"#fffdf5",
  sparkle:["🍟","✨","⭐","🧀"],
  confetti:["#ffd23f","#e63946","#7cb518","#f77f00","#ffffff","#ff6b6b"],
  confettiEmoji:["🍔","🍟","🍕","🌭","⭐"]
},

birds: {
  name:"🦉 Bird Tree", goal:"🦉", goalName:"owl",
  others:["🦜","🐧","🦆","🦩","🐤"],
  colors:["#b5e48c","#ffd6a5","#99d98c","#ffcad4","#d9ed92","#a0c4ff","#76c893","#fdffb6"],
  rim:["#6f4518","#b5e48c"], accent:"#ffffff", bulb:"#fff3b0",
  hub:["#ffd166","#f4a261"], hubText:"#3a2400", pointer:"#6f4518",
  page:"#f0f9e8", text:"#3a5a40", popup:"#fbfff7",
  sparkle:["🪶","🍃","✨","🌿"],
  confetti:["#b5e48c","#ffd166","#f4a261","#a0c4ff","#ff8fab","#ffffff"],
  confettiEmoji:["🪶","🦉","🍃","⭐","🌿"]
},

magic: {
  name:"🦄 Magic Unicorn", goal:"🦄", goalName:"unicorn",
  others:["🏰","🪄","🌈","👑","🧚"],
  colors:["#ffc8dd","#cdb4db","#bde0fe","#fff3b0","#ffafcc","#a2d2ff","#e4c1f9","#caffbf"],
  rim:["#c77dff","#ffd6ff"], accent:"#ffffff", bulb:"#ffffff",
  hub:["#e0aaff","#9d4edd"], hubText:"#ffffff", pointer:"#ff66cc",
  page:"#fbf3ff", text:"#7b2cbf", popup:"#fefaff",
  sparkle:["✨","💫","🌟","🦄"],
  confetti:["#c77dff","#e0aaff","#ffd6ff","#ffd700","#ffffff","#ff99c8"],
  confettiEmoji:["🦄","🌈","✨","💫","👑"]
},

hearts: {
  name:"💖 Rainbow Hearts", goal:"💖", goalName:"pink heart",
  others:["💛","💚","💙","💜","🧡"],
  colors:["#ffe5ec","#fff3b0","#d8f3dc","#d7e3fc","#e9d5ff","#ffe0c2","#ffd6e0","#e2f0cb"],
  rim:["#ff4d8d","#ffd6e0"], accent:"#ffffff", bulb:"#ffffff",
  hub:["#ff8fab","#ff4d8d"], hubText:"#ffffff", pointer:"#ff4d8d",
  page:"#fff0f6", text:"#c9184a", popup:"#fff8fb",
  sparkle:["💖","💕","✨","💗"],
  confetti:["#ff4d8d","#ffd60a","#3ecf5b","#3cb4ff","#b07cff","#ff9a1f"],
  confettiEmoji:["💖","💛","💚","💙","💜"]
}

}

let themeKey = "fruit"
let theme = themes.fruit
const pickOne = arr => arr[Math.floor(Math.random()*arr.length)]


/* ===================================================== */
/* 🟩 WHEEL SLICES (goal is on slices 1, 4 and 7)        */
/* ===================================================== */

let fruits = []
let pointFruit = "🍎"
let chosenGoal = null      // emoji picked in the 🎯 dropdown

function themeEmojis(){
  return [theme.goal, ...theme.others]
}

function buildSlices(){
  const all = themeEmojis()
  const g = all.includes(chosenGoal) ? chosenGoal : theme.goal
  const o = all.filter(e => e !== g)
  fruits = [g, o[0], o[1], g, o[2], o[3], g, o[4]]
  pointFruit = g
}

let dogScore=0
let tigerScore=0
let currentTeam="dog"

let dogSpins=0
let tigerSpins=0

let gameFinished=false

const canvas=document.getElementById("wheel")
const ctx=canvas.getContext("2d")

const slices=8
const sliceAngle=360/slices

const dogBox=document.getElementById("dogTeam")
const tigerBox=document.getElementById("tigerTeam")

const pointer=document.getElementById("pointer")
const wheelContainer=document.getElementById("wheelContainer")
const fxLayer=document.getElementById("fxLayer")

let spinning=false
let currentRotation=0     // wheel keeps turning from where it stopped


let rigMode = "3"   // safe default gameplay dropdown rigging123

let lastResult = "miss"  // rigging2
let streak = 0           // rigging2
let spinsSinceScore = 0  // rigging2

let rig3Pattern = []   // rigging3
let rig3Index = 0      // rigging3


/* ===================================================== */
/* 🎨 THEME DROPDOWN                                     */
/* ===================================================== */

const themeSelector = document.getElementById("themeSelector")

Object.entries(themes).forEach(([key,t])=>{
  const o = document.createElement("option")
  o.value = key
  o.textContent = t.name
  themeSelector.appendChild(o)
})

themeSelector.addEventListener("change",function(){
  chosenGoal = null
  applyTheme(this.value)
})

const goalSelector = document.getElementById("goalSelector")

function fillGoalSelector(){
  goalSelector.innerHTML = ""
  themeEmojis().forEach(e=>{
    const o = document.createElement("option")
    o.value = e
    o.textContent = "🎯 " + e
    goalSelector.appendChild(o)
  })
  goalSelector.value = pointFruit
}

goalSelector.addEventListener("change",function(){
  chosenGoal = this.value
  buildSlices()
  updateScoreboardFruit()
  updateInstructions()
})



function applyTheme(key){

  themeKey = themes[key] ? key : "fruit"
  theme = themes[themeKey]
  themeSelector.value = themeKey

  /* colours for the page, rim, lights, hub and pointer */
  const r = document.documentElement.style
  r.setProperty("--page-bg", theme.page)
  r.setProperty("--page-text", theme.text)
  r.setProperty("--rim1", theme.rim[0])
  r.setProperty("--rim2", theme.rim[1])
  r.setProperty("--bulb", theme.bulb)
  r.setProperty("--hub1", theme.hub[0])
  r.setProperty("--hub2", theme.hub[1])
  r.setProperty("--hub-text", theme.hubText)
  r.setProperty("--pointer", theme.pointer)
  r.setProperty("--popup-bg", theme.popup)
  r.setProperty("--glow", theme.rim[0])

  buildSlices()
  fillGoalSelector()

  wheelContainer.dataset.rim = "waves"
  r.setProperty("--rim-light", theme.bulb)

  updateScoreboardFruit()
  updateInstructions()

}


/* ===================================================== */
/* 🟩 UPDATE SCOREBOARD FRUIT */
/* ===================================================== */

function updateScoreboardFruit(){

document.querySelectorAll(".apple").forEach(el=>{
el.textContent=pointFruit
})

}


/* ===================================================== */
/* 🟩 UPDATE INSTRUCTIONS */
/* ===================================================== */

function updateInstructions(){

document.querySelector(".instructions").innerText=
`Spin! Land on ${pointFruit} to win a point. First team to 3 wins!`

}


/* ===================================================== */
/* 🎨 DRAW WHEEL (shiny slices, gold lines, highlight)   */
/* highlight = slice number to light up after a spin     */
/* ===================================================== */

let highlightSlice = -1
let landTime = 0          // when the wheel stopped (for the tile squish)

const EMOJI_FONT = "px serif"


/* ===================================================== */
/* ✨ GOLD GLITTER OUTLINE round the point emoji         */
/* (made from the emoji's own shape, no shadow on the    */
/*  emoji itself so it always shows on iPad)             */
/* ===================================================== */

const outlineCanvas = document.createElement("canvas")
outlineCanvas.width = outlineCanvas.height = 180
const octx = outlineCanvas.getContext("2d")

function goldOutline(emoji, size, t){

  octx.globalCompositeOperation = "source-over"
  octx.clearRect(0,0,180,180)
  octx.font = size + EMOJI_FONT
  octx.textAlign = "center"
  octx.textBaseline = "middle"
  octx.fillStyle = "#000"

  /* draw the emoji all the way round = a fatter copy of its shape */
  const w = 6
  for(let k=0;k<16;k++){
    const a = k*Math.PI/8
    octx.fillText(emoji, 90 + Math.cos(a)*w, 90 + Math.sin(a)*w)
  }

  /* colour that shape with moving gold shimmer */
  octx.globalCompositeOperation = "source-in"
  const a = t/450
  const g = octx.createLinearGradient(90+Math.cos(a)*90, 90+Math.sin(a)*90, 90-Math.cos(a)*90, 90-Math.sin(a)*90)
  g.addColorStop(0, "#b8860b")
  g.addColorStop(0.3, "#ffd700")
  g.addColorStop(0.5, "#fffbe0")
  g.addColorStop(0.7, "#ffd700")
  g.addColorStop(1, "#b8860b")
  octx.fillStyle = g
  octx.fillRect(0,0,180,180)

  /* glitter specks on the gold */
  octx.globalCompositeOperation = "source-atop"
  for(let k=0;k<26;k++){
    const x = (k*53 + Math.floor(t/140)*17) % 180
    const y = (k*97 + Math.floor(t/140)*29) % 180
    octx.fillStyle = k % 3 ? "rgba(255,255,255,0.95)" : "rgba(255,240,170,0.95)"
    octx.fillRect(x, y, 3, 3)
  }

  octx.globalCompositeOperation = "source-over"
  return outlineCanvas
}

/* little twinkling stars round the point emoji */
function twinkles(cx, cy, t, seed){
  for(let k=0;k<5;k++){
    const ph = t/300 + k*1.7 + seed
    const s = Math.max(0, Math.sin(ph))
    if(s < 0.15) continue
    const a = k*1.26 + seed
    const r = 52 + (k%2)*8
    const x = cx + Math.cos(a)*r
    const y = cy + Math.sin(a)*r
    const L = 4 + s*7
    ctx.save()
    ctx.globalAlpha = s
    ctx.strokeStyle = "#fff6c0"
    ctx.lineWidth = 2.5
    ctx.beginPath()
    ctx.moveTo(x-L,y); ctx.lineTo(x+L,y)
    ctx.moveTo(x,y-L); ctx.lineTo(x,y+L)
    ctx.stroke()
    ctx.fillStyle = "#ffffff"
    ctx.beginPath(); ctx.arc(x,y,2.2,0,Math.PI*2); ctx.fill()
    ctx.restore()
  }
}


/* ===================================================== */
/* 🎨 DRAW ONE SLICE (+ its emoji)                        */
/* ===================================================== */

function drawSlice(i, t, isLanded){

  const center=280
  const radius=276
  const angle=i*sliceAngle
  const start=angle*Math.PI/180
  const end=(angle+sliceAngle)*Math.PI/180

  /* slice colour */
  ctx.beginPath()
  ctx.moveTo(center,center)
  ctx.arc(center,center,radius,start,end)
  ctx.closePath()
  ctx.fillStyle=theme.colors[i]
  ctx.fill()

  /* soft shine from the middle */
  const shine = ctx.createRadialGradient(center,center,20,center,center,radius)
  shine.addColorStop(0,"rgba(255,255,255,0.55)")
  shine.addColorStop(0.55,"rgba(255,255,255,0.08)")
  shine.addColorStop(1,"rgba(0,0,0,0.12)")
  ctx.fillStyle=shine
  ctx.fill()

  /* the landed tile: brighter with a glowing gold edge */
  if(isLanded){
    ctx.fillStyle="rgba(255,255,255,0.4)"
    ctx.fill()
    ctx.save()
    ctx.lineWidth=10
    ctx.strokeStyle="#ffd700"
    ctx.shadowColor="#ffd700"
    ctx.shadowBlur=22
    ctx.stroke()
    ctx.restore()
  }

  /* emoji (upright when its slice is at the top) */
  ctx.save()
  ctx.translate(center,center)
  ctx.rotate((angle+sliceAngle/2)*Math.PI/180 + Math.PI/2)

  const emoji = fruits[i]
  const big = emoji === pointFruit
  const size = big ? 94 : 84

  if(big){
    ctx.save()
    ctx.shadowColor="rgba(255,200,0,0.9)"
    ctx.shadowBlur=14
    ctx.drawImage(goldOutline(emoji, size, t), -90, -182-90)
    ctx.restore()
    twinkles(0, -182, t, i)
  }

  ctx.font=size+EMOJI_FONT
  ctx.textAlign="center"
  ctx.textBaseline="middle"
  ctx.shadowColor="transparent"
  ctx.shadowBlur=0
  ctx.fillStyle="#000"
  ctx.fillText(emoji,0,-182)

  ctx.restore()
}


/* ===================================================== */
/* 🎨 DRAW WHEEL                                          */
/* the landed tile is drawn last, popped out a little    */
/* with a soft squishy bounce                            */
/* ===================================================== */

function drawWheel(highlight = highlightSlice, t = performance.now()){

const center=280
const radius=276

ctx.clearRect(0,0,560,560)

for(let i=0;i<slices;i++){
  if(i !== highlight) drawSlice(i, t, false)
}

/* lines between slices */
ctx.save()
ctx.strokeStyle=theme.accent
ctx.lineWidth=5
ctx.shadowColor="rgba(0,0,0,0.2)"
ctx.shadowBlur=4
for(let i=0;i<slices;i++){
  const a=i*sliceAngle*Math.PI/180
  ctx.beginPath()
  ctx.moveTo(center,center)
  ctx.lineTo(center+Math.cos(a)*radius, center+Math.sin(a)*radius)
  ctx.stroke()
}
ctx.restore()

/* inner ring + little dots on the edge */
ctx.save()
ctx.strokeStyle=theme.accent
ctx.lineWidth=6
ctx.beginPath()
ctx.arc(center,center,radius-3,0,Math.PI*2)
ctx.stroke()
for(let i=0;i<slices;i++){
  const a=(i*sliceAngle)*Math.PI/180
  ctx.beginPath()
  ctx.arc(center+Math.cos(a)*(radius-14), center+Math.sin(a)*(radius-14), 7, 0, Math.PI*2)
  ctx.fillStyle=theme.accent
  ctx.shadowColor="rgba(0,0,0,0.3)"
  ctx.shadowBlur=4
  ctx.fill()
}
ctx.restore()

/* 🍮 the landed tile: soft squishy bump, then stays popped out */
if(highlight >= 0){
  const e = t - landTime
  const mid = (highlight*sliceAngle + sliceAngle/2)*Math.PI/180
  const px = center + Math.cos(mid)*radius*0.62
  const py = center + Math.sin(mid)*radius*0.62

  const settle = 1.06
  const wob = e < 1400 ? Math.sin(e/75) * Math.exp(-e/380) * 0.16 : 0
  const grow = e < 250 ? 1 + (settle-1)*(e/250) : settle

  ctx.save()
  ctx.translate(px,py)
  ctx.rotate(mid)                       // squish along the tile
  ctx.scale(grow*(1+wob), grow*(1-wob))
  ctx.rotate(-mid)
  ctx.translate(-px,-py)
  drawSlice(highlight, t, true)
  ctx.restore()
}

}


/* keep the gold outline glittering + tile squishing */
let lastDraw = 0
function shimmerLoop(t){
  if(t - lastDraw > 33){ drawWheel(highlightSlice, t); lastDraw = t }
  requestAnimationFrame(shimmerLoop)
}
requestAnimationFrame(shimmerLoop)


/* ===================================================== */
/* SMART RIGGING SYSTEM 1 */
/* ===================================================== */

function chooseFruit1(){ // rig 1

let baseChance=0.25

if(currentTeam==="dog"){

if(dogScore<tigerScore){
baseChance+=0.18
}

if(tigerScore===2 && dogScore===1){
baseChance+=0.22
}

}

else{

if(tigerScore<dogScore){
baseChance+=0.18
}

if(dogScore===2 && tigerScore===1){
baseChance+=0.22
}

}

baseChance += Math.random()*0.22
baseChance += (Math.random()-0.5)*0.08

if(Math.random()<baseChance){
return pointFruit
}

const nonApple = fruits.filter(f => f !== pointFruit)
return nonApple[Math.floor(Math.random()*nonApple.length)]

}



/* ===================================================== */
/* SMART RIGGING SYSTEM 2 */
/* ===================================================== */

function chooseFruit2(){ // rig 2

let baseChance = 0.25

if(currentTeam==="dog"){

if(dogScore<tigerScore){
baseChance+=0.18
}

if(tigerScore===2 && dogScore===1){
baseChance+=0.22
}

}else{

if(tigerScore<dogScore){
baseChance+=0.18
}

if(dogScore===2 && tigerScore===1){
baseChance+=0.22
}

}

/* RANDOMNESS */
baseChance += Math.random()*0.22
baseChance += (Math.random()-0.5)*0.08

/* CHAOS SWITCH */
if(Math.random() < 0.2){
baseChance = 1 - baseChance
}

/* ⭐ SCORE SPACING */
if(spinsSinceScore === 0){
baseChance *= 0.4
}

if(spinsSinceScore >= 2){
baseChance += 0.2
}

/* ANTI-STREAK */
if(streak >= 2){
baseChance = lastResult === "score" ? 0.1 : 0.7
}

/* SCORING */
if(Math.random() < baseChance){

spinsSinceScore = 0

if(lastResult === "score"){
streak++
}else{
streak = 1
}

lastResult = "score"

return pointFruit
}

/* MISS */
spinsSinceScore++

if(lastResult === "miss"){
streak++
}else{
streak = 1
}

lastResult = "miss"

const nonApple = fruits.filter(f => f !== pointFruit)
return nonApple[Math.floor(Math.random()*nonApple.length)]

}



/* ===================================================== */
/* SMART RIGGING SYSTEM 3– SCRIPTED CHAOS SYSTEM */
/* ===================================================== */


function generateRig3Pattern(){

rig3Pattern = []
rig3Index = 0

let totalSpins = 10 + Math.floor(Math.random()*5) // 10–14 rounds of gameplay (paste this if want to change back to 10-16, let totalSpins = 10 + Math.floor(Math.random()*7) // 10–14)


for(let i=0;i<totalSpins;i++){

// EARLY GAME (mostly misses)
if(i < 3){
rig3Pattern.push(Math.random() < 0.2 ? "score" : "miss")
}

// MID GAME (mixed)
else if(i < 8){
rig3Pattern.push(Math.random() < 0.4 ? "score" : "miss")
}

// END GAME (dramatic)
else{
rig3Pattern.push(Math.random() < 0.7 ? "score" : "miss")
}

}

// Ensure at least 4–6 scores total
let scoreCount = rig3Pattern.filter(x=>x==="score").length

while(scoreCount < 4){
let randIndex = Math.floor(Math.random()*rig3Pattern.length)
rig3Pattern[randIndex] = "score"
scoreCount++
}

}


function chooseFruit3(){ // rig 3

// generate pattern once
if(rig3Pattern.length === 0){
generateRig3Pattern()
}

let resultType = rig3Pattern[rig3Index] || "miss"

rig3Index++


// ⭐ FAIRNESS TWEAK
if(resultType === "score" && Math.random() < 0.10){
resultType = "miss"
}


// ⭐ FINAL DRAMA BOOST (last 2 spins)
if(rig3Index > rig3Pattern.length - 2){
resultType = Math.random() < 0.85 ? "score" : "miss"
}


// SCORE
if(resultType === "score"){
return pointFruit
}


// MISS
const nonApple = fruits.filter(f => f !== pointFruit)
return nonApple[Math.floor(Math.random()*nonApple.length)]

}



/* ===================================================== */
/* SMART RIGGING SYSTEM FOR RIGGING 123 ALL
/* ===================================================== */

function chooseFruit(){

if(rigMode === "1"){
return chooseFruit1()
}

if(rigMode === "2"){
return chooseFruit2()
}

if(rigMode === "3"){
return chooseFruit3()
}

}




/* ===================================================== */
/* ✨ LITTLE EMOJI BURST HELPER */
/* ===================================================== */

function flyEmoji(emoji, x, y, dx, dy, size, life){
  const p = document.createElement("div")
  p.className = "fly-fx"
  p.textContent = emoji
  p.style.left = x + "px"
  p.style.top = y + "px"
  p.style.fontSize = size + "px"
  p.style.setProperty("--x", dx + "px")
  p.style.setProperty("--y", dy + "px")
  p.style.animationDuration = life + "s"
  fxLayer.appendChild(p)
  setTimeout(()=>p.remove(), life*1000 + 100)
}

function wheelCenter(){
  const r = canvas.getBoundingClientRect()
  return { x:r.left + r.width/2, y:r.top + r.height/2, r:r.width/2 }
}


/* ===================================================== */
/* 🌀 WHILE SPINNING: emojis fly off the wheel           */
/* ===================================================== */

let sparkleTimer = null

function startSpinEffects(){

  wheelContainer.classList.add("spinning")

  sparkleTimer = setInterval(()=>{
    const c = wheelCenter()
    for(let i=0;i<2;i++){
      const a = Math.random()*Math.PI*2
      const x = c.x + Math.cos(a)*(c.r*0.8)
      const y = c.y + Math.sin(a)*(c.r*0.8)
      const d = 110 + Math.random()*150
      const emoji = Math.random() < 0.35 ? pickOne(fruits) : pickOne(theme.sparkle)
      flyEmoji(emoji, x, y, Math.cos(a)*d, Math.sin(a)*d, 44 + Math.random()*30, 1.1)
    }
  }, 130)
}

function stopSpinEffects(){
  wheelContainer.classList.remove("spinning")
  clearInterval(sparkleTimer)
  pointer.classList.remove("flick-f","flick-b")
}


/* ===================================================== */
/* 📍 ARROW FLAPS every time a slice goes past it        */
/* (flaps the other way when the wheel goes backwards)   */
/* ===================================================== */

let lastPointerSlice = -1

function pointerCheck(angle, dir){
  const underPointer = ((270 - angle) % 360 + 360) % 360
  const s = Math.floor(underPointer / sliceAngle)
  if(s !== lastPointerSlice){
    lastPointerSlice = s
    const cls = dir >= 0 ? "flick-f" : "flick-b"
    pointer.classList.remove("flick-f","flick-b")
    void pointer.offsetWidth
    pointer.classList.add(cls)
  }
}


/* ===================================================== */
/* 🎢 SPIN PATH — one smooth forward spin              */
/* ===================================================== */

const ease = {
  outCubic: t => 1 - Math.pow(1 - t, 3),
  outQuart: t => 1 - Math.pow(1 - t, 4),
  outQuint: t => 1 - Math.pow(1 - t, 5),
  inOutSine: t => -(Math.cos(Math.PI * t) - 1) / 2,
  inOutQuad: t => t < 0.5 ? 2*t*t : 1 - Math.pow(-2*t + 2, 2) / 2
}

function buildSpinPath(target){
  /* one smooth spin forward that slows down onto the tile */
  return [{ to: target, dur: 4300 + Math.random()*700, ease: ease.outQuart, pause: 0 }]
}

function runSpinPath(path, onDone){

  let step = 0
  let from = currentRotation
  let start = null
  let waitUntil = 0
  let lastAngle = currentRotation

  function frame(now){

    if(waitUntil && now < waitUntil){ requestAnimationFrame(frame); return }
    if(waitUntil){ waitUntil = 0; start = now }
    if(start === null) start = now

    const seg = path[step]
    const p = Math.min((now - start) / seg.dur, 1)
    const angle = from + (seg.to - from) * seg.ease(p)

    canvas.style.transform = `rotate(${angle}deg)`
    pointerCheck(angle, angle - lastAngle)
    lastAngle = angle

    if(p >= 1){
      from = seg.to
      step++
      if(step >= path.length){ currentRotation = seg.to; onDone(); return }
      waitUntil = now + seg.pause
    }
    requestAnimationFrame(frame)
  }

  requestAnimationFrame(frame)
}


/* ===================================================== */
/* BIG RESULT POPUP (2 seconds, or 4 for a point) */
/* ===================================================== */

const POPUP_TIME = 2000        // normal result
const GOAL_POPUP_TIME = 4000   // landed on the point emoji

function showBigFruit(fruit, onClose){

const isGoal = fruit === pointFruit

let big=document.createElement("div")

big.className="big-fruit" + (isGoal ? " goal" : "")
big.innerHTML=
`<div class="big-emoji">${fruit}</div>` +
`<div class="big-text">${isGoal ? "🎉 YAY! +1 POINT!" : "Oops! Next team!"}</div>`

wheelContainer.appendChild(big)

let twinkle = null
if(isGoal){
  twinkle = setInterval(()=>{
    const r = big.getBoundingClientRect()
    for(let i=0;i<4;i++){
      const side = Math.floor(Math.random()*4)
      let x,y
      if(side===0){ x=r.left+Math.random()*r.width; y=r.top }
      else if(side===1){ x=r.right; y=r.top+Math.random()*r.height }
      else if(side===2){ x=r.left+Math.random()*r.width; y=r.bottom }
      else { x=r.left; y=r.top+Math.random()*r.height }
      flyEmoji(pickOne(theme.sparkle), x, y, (Math.random()-0.5)*80, (Math.random()-0.5)*80, 26+Math.random()*18, 0.9)
    }
  }, 130)
}

setTimeout(()=>{
big.classList.add("closing")
if(twinkle) clearInterval(twinkle)
setTimeout(()=>{ big.remove(); if(onClose) onClose() }, 250)
}, isGoal ? GOAL_POPUP_TIME : POPUP_TIME)

}


/* ===================================================== */
/* CONFETTI (theme colours + theme emojis) */
/* ===================================================== */

function confettiExplosion(count = 140){

for(let i=0;i<count;i++){

let piece=document.createElement("div")

piece.className="confetti"

piece.style.left=Math.random()*window.innerWidth+"px"
piece.style.top=(Math.random()*window.innerHeight*0.7 - 40)+"px"

if(i % 5 === 0){
  piece.classList.add("emoji")
  piece.textContent = pickOne(theme.confettiEmoji)
  piece.style.fontSize = (24 + Math.random()*18) + "px"
}else{
  piece.style.backgroundColor = pickOne(theme.confetti)
  if(Math.random() < 0.5) piece.style.borderRadius = "50%"
}

piece.style.animationDuration = (1.2 + Math.random()*1) + "s"

document.body.appendChild(piece)

setTimeout(()=>piece.remove(),3000)

}

}

/* 🎉 3-second celebration when the wheel lands on the goal */
function celebrate(){

  const c = wheelCenter()
  const burst = ()=>{
    for(let i=0;i<20;i++){
      const a = (i/20)*Math.PI*2 + Math.random()*0.3
      const d = c.r + 60 + Math.random()*160
      flyEmoji(pickOne(theme.confettiEmoji), c.x, c.y, Math.cos(a)*d, Math.sin(a)*d, 32 + Math.random()*22, 1.2)
    }
  }

  confettiExplosion(110)
  burst()
  let n = 0
  const timer = setInterval(()=>{
    n++
    confettiExplosion(80)
    if(n % 2 === 0) burst()
    if(n >= 6) clearInterval(timer)   // about 3 seconds
  }, 450)
}



/* ===================================================== */
/* WINNER */
/* ===================================================== */

function showWinner(team){

const popup=document.createElement("div")
popup.className="winner-popup"

popup.innerHTML=
`<div class="winner-emoji">${team==="dog" ? "🐶" : "🐯"}</div>` +
`<div class="winner-text">${team==="dog" ? "DOG TEAM WINS!" : "TIGER TEAM WINS!"}</div>` +
`<div class="winner-goal">${pointFruit} ${pointFruit} ${pointFruit}</div>`

popup.classList.add(team)

document.body.appendChild(popup)

let duration=20000
let end=Date.now()+duration

let interval=setInterval(()=>{

confettiExplosion()

if(Date.now()>end){
clearInterval(interval)
}

},600)

gameFinished=true

}



/* ===================================================== */
/* CHECK WINNER */
/* ===================================================== */

function checkWinner(){

if(dogScore>=3){
showWinner("dog")
}

if(tigerScore>=3){
showWinner("tiger")
}

}



/* ===================================================== */
/* SPIN WHEEL */
/* ===================================================== */

function setChoosersLocked(lock){
  themeSelector.disabled = lock
  goalSelector.disabled = lock
}

spinBtn.onclick=function(){

if(spinning || gameFinished) return

spinning=true
setChoosersLocked(true)

spinBtn.disabled=true
spinBtn.classList.remove("active")
spinBtn.classList.add("muted")

/* press-down bounce on the hub */
spinBtn.classList.remove("pressed")
void spinBtn.offsetWidth
spinBtn.classList.add("pressed")

highlightSlice = -1

const fruit = chooseFruit()
const isGoal = fruit === pointFruit

let sliceIndexes = []

fruits.forEach((f,i)=>{
if(f === fruit) sliceIndexes.push(i)
})

let sliceIndex = sliceIndexes[Math.floor(Math.random()*sliceIndexes.length)]

let sliceCenter=sliceIndex*sliceAngle+sliceAngle/2

/* land somewhere inside the tile, not always the middle */
let wobble=(Math.random()-0.5)*sliceAngle*0.6

let targetMod=270-sliceCenter+wobble

/* at least 4 full turns forward from where the wheel is now */
let minEnd=currentRotation+360*(4+Math.floor(Math.random()*3))
let target=Math.ceil((minEnd-targetMod)/360)*360+targetMod

canvas.style.transition="none"
lastPointerSlice=-1
startSpinEffects()

runSpinPath(buildSpinPath(target), ()=>{

stopSpinEffects()

/* 1) show the landed tile: 4 seconds for a point, 2 seconds otherwise */
highlightSlice = sliceIndex
landTime = performance.now()
drawWheel()
wheelContainer.classList.remove("landed")
void wheelContainer.offsetWidth
wheelContainer.classList.add("landed")

if(isGoal) celebrate()

setTimeout(()=>{

/* 2) the result popup */
if(isGoal){
  if(currentTeam==="dog"){
    dogScore++
    updateScore("dog")
  }else{
    tigerScore++
    updateScore("tiger")
  }
}

showBigFruit(fruit, ()=>{

/* 3) after the popup: winner or next team + next word */
checkWinner()

currentTeam=currentTeam==="dog"?"tiger":"dog"
updateTeamHighlight()

spinning=false
setChoosersLocked(false)

if(!gameFinished){

currentIndex++
if(currentIndex>=words.length) currentIndex=0

loadWord()

spinBtn.disabled=true
spinBtn.classList.remove("active")
spinBtn.classList.add("muted")

}

})

}, isGoal ? 4000 : 2000)

})

}



/* ===================================================== */
/* UPDATE SCORE */
/* ===================================================== */

function updateScore(team){

let teamBox=team==="dog"?dogBox:tigerBox

let apples=teamBox.querySelectorAll(".apple")

let score=team==="dog"?dogScore:tigerScore

apples.forEach((apple,i)=>{

if(i<score){

apple.classList.remove("muted")

apple.classList.add("apple-highlight")

setTimeout(()=>{
apple.classList.remove("apple-highlight")
},900)

}

})

}



/* ===================================================== */
/* TEAM TURN HIGHLIGHT */
/* ===================================================== */

function updateTeamHighlight(){

dogBox.classList.remove("active")
tigerBox.classList.remove("active")

if(currentTeam==="dog"){
dogBox.classList.add("active")
}else{
tigerBox.classList.add("active")
}

}


/* ===================================================== */
/* 🚀 START */
/* ===================================================== */

applyTheme("fruit")
