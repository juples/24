"use strict";

/* =====================================================================
   CONTENT: edit anything in this block.
   ===================================================================== */
const CONFIG = {
  name: "Helen",

  // She needs to find `need` words from each list. `gif` is a path without extension:
  // a .gif with that name is used if present, otherwise the .jpg.
  anagrams: [
    {
      word: "SNOOPY",
      gif: "assets/gifs/snoopy",
      words: ["SPOON", "SNOOP", "PONY", "NOSY", "SOON", "OOPS", "POSY", "SON", "SOY", "SPY"],
    },
    {
      word: "BEETLE",
      gif: "assets/gifs/beetle",
      words: ["BEET", "BELT", "BEE", "BET", "EEL", "LET", "TEE", "LEE"],
    },
    {
      word: "READING",
      gif: "assets/gifs/reading",
      words: [
        "GARDEN", "DANGER", "DARING", "REGAIN", "GRAIN", "RIDGE", "RANGE", "ANGER",
        "GRAND", "GRADE", "DRAIN", "REIGN", "DINER", "READ", "RAIN",
      ],
    },
  ],
  anagramNeed: 5,

  scattergories: {
    seconds: 30,
    letters: ["B", "C", "M", "S"],
    minScore: 4,
    passStamp: "INVESTIGATION PASSED",
    failLine: "Insufficient evidence, Detective. Headquarters requests another interrogation.",
    categories: [
      { key: "food", label: "A food" },
      { key: "animal", label: "An animal" },
      { key: "place", label: "A city or country" },
      { key: "bedroom", label: "Something in a bedroom" },
      { key: "show", label: "A movie or TV show" },
      { key: "name", label: "A name" },
    ],
    // Add more accepted answers here. Matching ignores case, punctuation,
    // leading articles, singular/plural, and small typos.
    answers: {
      B: {
        food: ["Banana", "bread", "bacon", "burger", "bagel", "burrito", "broccoli", "beans", "beef", "brownie", "biscuit", "blueberry", "butter", "blackberry", "beef jerky", "baguette", "baked potato", "banana bread", "barbecue", "bisque", "blt", "boba", "bologna", "bratwurst", "brie", "brioche", "brisket", "brussels sprouts", "buffalo wings", "bun", "butter chicken"],
        animal: ["Bear", "beagle", "bat", "butterfly", "bee", "buffalo", "bison", "bird", "baboon", "beetle", "bunny", "badger", "beaver", "bobcat", "bulldog", "barracuda", "basset hound", "blue jay", "blue whale", "boar", "border collie", "boxer", "bull", "bullfrog", "bumblebee", "buzzard"],
        place: ["Boston", "Berlin", "Baltimore", "Barcelona", "Bangkok", "Brazil", "Belgium", "Bahamas", "Bulgaria", "Bolivia", "Budapest", "Beijing", "Brooklyn", "Birmingham", "Buffalo", "Baghdad", "Bahrain", "Bangladesh", "Barbados", "Belarus", "Belfast", "Belize", "Benin", "Bermuda", "Bhutan", "Bogota", "Bosnia", "Botswana", "Brisbane", "Bristol", "Brussels", "Bucharest", "Buenos Aires"],
        bedroom: ["Bed", "blanket", "bookshelf", "book", "bureau", "blinds", "basket", "box", "bolster", "bedframe", "bedsheet", "backpack", "bedside table", "bathrobe", "bedspread", "bin", "body pillow", "bookcase", "box spring", "brush", "bulletin board", "bunk bed"],
        show: ["Barbie", "Breaking Bad", "Batman", "Black Mirror", "Bridgerton", "Brooklyn Nine-Nine", "Brooklyn 99", "Better Call Saul", "Beauty and the Beast", "Beetlejuice", "Bluey", "Black Panther", "Brave", "Bob's Burgers", "Babe", "Bambi", "Big Hero 6", "The Big Bang Theory", "Big Little Lies", "Blade Runner", "Bones", "Boy Meets World", "The Boys", "The Breakfast Club", "Buffy"],
        name: ["Ben", "Benjamin", "Bella", "Brittany", "Brian", "Brandon", "Brooke", "Blake", "Beth", "Barbara", "Bobby", "Bob", "Betty", "Bailey", "Bridget", "Beau", "Beatrice", "Becky", "Bianca", "Bill", "Billy", "Blair", "Bonnie", "Brad", "Bradley", "Brady", "Brenda", "Brianna", "Bruce", "Bruno", "Bryan", "Bryce"],
      },
      C: {
        food: ["Coffee", "cake", "chicken", "cheese", "chocolate", "cookie", "cereal", "carrot", "cucumber", "corn", "cauliflower", "croissant", "crackers", "chips", "cherry", "cheesecake", "candy", "cupcake", "cabbage", "cannoli", "cantaloupe", "caramel", "cashew", "casserole", "celery", "cheddar", "chili", "chowder", "cinnamon roll", "cobbler", "coconut", "cola", "coleslaw", "cornbread", "crab", "cream", "crepe", "curry", "custard"],
        animal: ["Cat", "cow", "cheetah", "crocodile", "camel", "chicken", "crab", "crow", "chimpanzee", "cobra", "cougar", "chameleon", "caterpillar", "coyote", "capybara", "canary", "cardinal", "catfish", "centipede", "chinchilla", "chipmunk", "clownfish", "cockatoo", "cockroach", "corgi", "crane", "crayfish", "cricket"],
        place: ["Charlotte", "Chicago", "Canada", "China", "Colombia", "Cuba", "Chile", "Copenhagen", "Cairo", "Cleveland", "Cincinnati", "Charleston", "Cambridge", "Chapel Hill", "Cary", "Cambodia", "Cameroon", "Canberra", "Cape Town", "Caracas", "Casablanca", "Chad", "Chennai", "Cologne", "Colombo", "Columbus", "Congo", "Costa Rica", "Croatia", "Cyprus", "Czech Republic"],
        bedroom: ["Chair", "closet", "clothes", "curtains", "carpet", "comforter", "candle", "clock", "charger", "cushion", "cabinet", "computer", "coat", "chest", "comb", "coat rack", "coaster", "coverlet", "crib"],
        show: ["Cars", "Cinderella", "Coco", "Community", "Criminal Minds", "Coraline", "Clueless", "Cast Away", "Creed", "Chernobyl", "Chicago Fire", "Captain America", "Catfish", "Casablanca", "Charlie and the Chocolate Factory", "Cheers", "The Chronicles of Narnia", "The Conjuring", "The Crown", "CSI", "Curb Your Enthusiasm", "Crazy Rich Asians"],
        name: ["Charlie", "Charlotte", "Chris", "Christopher", "Christina", "Caroline", "Catherine", "Claire", "Chloe", "Cameron", "Connor", "Caleb", "Carlos", "Cecilia", "Carla", "Caitlin", "Camila", "Carl", "Carmen", "Carol", "Carrie", "Casey", "Cassandra", "Chad", "Charles", "Chase", "Chelsea", "Christian", "Cindy", "Clara", "Cole", "Colin", "Cora", "Courtney", "Crystal", "Cynthia"],
      },
      M: {
        food: ["Mango", "muffin", "mozzarella", "macaroni", "meatball", "mushroom", "milk", "melon", "mustard", "mayonnaise", "mashed potatoes", "meatloaf", "marshmallow", "mac and cheese", "macaroni and cheese", "m&ms", "mms", "maple syrup", "marinara", "marmalade", "meat pie", "meringue", "milkshake", "minestrone", "mint", "miso", "mocha", "mousse", "mussels", "mutton"],
        animal: ["Monkey", "mouse", "mice", "moose", "meerkat", "moth", "mosquito", "mule", "macaw", "manatee", "marmot", "mongoose", "mole", "mallard", "manta ray", "magpie", "mandrill", "mare", "marlin", "mastiff", "millipede", "mink", "mockingbird", "mountain goat", "mountain lion", "mustang"],
        place: ["Miami", "Madrid", "Mexico", "Montreal", "Manchester", "Munich", "Morocco", "Moscow", "Melbourne", "Milan", "Memphis", "Milwaukee", "Madagascar", "Malaysia", "Mongolia", "Monaco", "Mali", "Malta", "Manila", "Marseille", "Mauritius", "Moldova", "Mombasa", "Montenegro", "Monterrey", "Montevideo", "Mozambique", "Myanmar", "Minneapolis"],
        bedroom: ["Mattress", "mirror", "makeup", "magazine", "monitor", "mat", "mouse", "mug", "mobile phone", "medicine", "mattress topper", "memory foam pillow", "makeup bag", "mattress pad", "mini fridge", "mosquito net", "music box"],
        show: ["Moana", "Mean Girls", "Mulan", "Modern Family", "Madagascar", "Matilda", "Monsters Inc", "Minecraft Movie", "Mission Impossible", "Money Heist", "Mad Men", "Merlin", "Mamma Mia", "The Matrix", "The Mandalorian", "Maleficent", "Mary Poppins", "Men in Black", "Minions", "Mrs Doubtfire", "The Mummy", "Monk", "Monsters University"],
        name: ["Mary", "Maria", "Michael", "Matthew", "Matt", "Michelle", "Madison", "Marcus", "Mark", "Megan", "Mia", "Maya", "Molly", "Max", "Melissa", "Maggie", "Marco", "Margaret", "Margot", "Marissa", "Martin", "Mason", "Mateo", "Melanie", "Mercedes", "Miguel", "Miles", "Miranda", "Monica", "Morgan"],
      },
      S: {
        food: ["Sandwich", "soup", "salad", "spaghetti", "steak", "sushi", "salmon", "strawberry", "sausage", "spinach", "shrimp", "sugar", "salsa", "sweet potato", "sorbet", "scone", "sourdough", "salami", "salt", "samosa", "sauce", "seafood", "slider", "smoothie", "soda", "souffle", "sour cream", "squash", "stew", "stir fry", "stuffing", "sundae", "syrup"],
        animal: ["Snake", "shark", "sheep", "seal", "squirrel", "spider", "swan", "snail", "sloth", "skunk", "salmon", "seahorse", "sparrow", "scorpion", "salamander", "sea lion", "sea turtle", "seagull", "serval", "slug", "snow leopard", "spaniel", "starfish", "stingray", "stork", "swordfish"],
        place: ["Spain", "Sweden", "Switzerland", "Seattle", "San Francisco", "San Diego", "Sacramento", "Seoul", "Singapore", "Sydney", "Scotland", "Serbia", "Slovakia", "Slovenia", "Salem", "Savannah", "Stockholm", "San Antonio", "San Jose", "Santa Fe", "Santiago", "Sao Paulo", "Sarajevo", "Seville", "Shanghai", "South Africa", "South Korea", "St Louis", "Saint Louis", "Syracuse", "Sofia"],
        bedroom: ["Sheets", "socks", "shoes", "shelf", "stuffed animal", "suitcase", "slippers", "sweater", "shirt", "stool", "speaker", "smartphone", "storage box", "side table", "scarf", "screen", "shade", "shoe rack", "shorts", "sleeping bag", "smoke alarm", "stereo", "sweatshirt"],
        show: ["Shrek", "Star Wars", "Stranger Things", "Seinfeld", "SpongeBob", "Sherlock", "Scooby-Doo", "Spider-Man", "Superman", "Succession", "Sex and the City", "Supernatural", "Scream", "Snow White", "Severance", "The Simpsons", "Schitt's Creek", "Scrubs", "Silicon Valley", "The Sopranos", "The Sound of Music", "Spirited Away", "Squid Game", "Suits", "Superstore"],
        name: ["Sally", "Sallie", "Sarah", "Sam", "Samuel", "Samantha", "Sophia", "Sofia", "Steven", "Steve", "Stephanie", "Sebastian", "Sabrina", "Sean", "Susan", "Sergio", "Sadie", "Sandra", "Santiago", "Savannah", "Scarlett", "Scott", "Serena", "Seth", "Shannon", "Sharon", "Shawn", "Sheila", "Shelby", "Simon", "Stella", "Stephen", "Sydney", "Sylvia"],
      },
    },
  },

  french: {
    title: "Le dossier secret de Snoopy",
    passage: [
      "Snoopy semble être un petit chien innocent et adorable. Cependant, certaines personnes se posent des questions sur sa carrière militaire et ses combats aériens pendant la Première Guerre mondiale.",
      "Certains experts en droit pensent qu'après une enquête plus approfondie, Snoopy pourrait être jugé pour crimes de guerre.",
      "Grâce à sa popularité, à ses danses, à ses longues siestes et à son apparence adorable, Snoopy a jusqu'à présent échappé à la justice internationale.",
    ],
    // The first option of each question is the correct one (they get shuffled on screen).
    questions: [
      {
        q: "Pendant quelle guerre Snoopy a-t-il participé à des combats aériens ?",
        options: ["La Première Guerre mondiale", "La Seconde Guerre mondiale", "La guerre froide", "La Révolution française"],
      },
      {
        q: "Pourquoi certains experts pensent-ils que Snoopy pourrait être jugé ?",
        options: [
          "Parce qu'il pourrait avoir commis des crimes de guerre.",
          "Parce qu'il dort trop.",
          "Parce qu'il a volé un anniversaire.",
          "Parce qu'il refuse de travailler.",
        ],
      },
      {
        q: "Comment Snoopy a-t-il échappé à la justice internationale ?",
        options: [
          "Grâce à sa popularité et à son apparence adorable.",
          "En quittant le pays.",
          "En devenant avocat.",
          "En changeant son identité.",
        ],
      },
    ],
    stamp: "DOSSIER CLASSÉ",
    closing: "Malheureusement, nous n'avons pas suffisamment de preuves pour arrêter Snoopy. Il reste sous surveillance.",
    closingEn: "(Unfortunately, we do not have sufficient evidence to arrest Snoopy. He remains under surveillance.)",
  },

  emoji: [
    { clue: "👓⚡🪄🦉🏰", answer: "Harry Potter", alts: [], contains: ["harry potter"], hint: "The boy who lived." },
    { clue: "🟢💡🍸💰🚗", answer: "The Great Gatsby", alts: ["Gatsby"], hint: "The American dream." },
    { clue: "🧑‍🔬⚡🧟‍♂️🪦", answer: "Frankenstein", alts: [], hint: "Who is the real monster?" },
    { clue: "🪓💰⚖️😰🇷🇺", answer: "Crime and Punishment", alts: [], hint: "Guilt is its own prison." },
    { clue: "4️⃣👬🏙️💔🩹", answer: "A Little Life", alts: [], hint: "Four friends in New York City." },
  ],

  crossword: {
    rows: 12,
    cols: 10,
    entries: [
      { number: 1, answer: "RUNNING", row: 0, col: 0, direction: "down",
        clue: "Makes my calves hurt." },
      { number: 2, answer: "NCSTATE", row: 0, col: 3, direction: "down",
        clue: "Alma mater." },
      { number: 3, answer: "CHUD", row: 1, col: 3, direction: "across",
        clue: "I'm a ____, I'm a ____." },
      { number: 4, answer: "MATH", row: 1, col: 8, direction: "down",
        clue: "The subject where finding X is perfectly normal." },
      { number: 5, answer: "RALEIGH", row: 4, col: 2, direction: "across",
        clue: "Wake County seat." },
      { number: 6, answer: "COFFEE", row: 5, col: 9, direction: "down",
        clue: "The victim's morning ritual." },
      { number: 7, answer: "GREENSBORO", row: 6, col: 0, direction: "across",
        clue: "The best city in the world." },
      { number: 8, answer: "BEAGLE", row: 6, col: 6, direction: "down",
        clue: "What breed is Sallie?" },
      { number: 9, answer: "SEPHORA", row: 8, col: 0, direction: "across",
        clue: "Where a quick shopping trip becomes an expensive one." },
      { number: 10, answer: "YANKEES", row: 11, col: 2, direction: "across",
        clue: "A derogatory term Southerners use for Northerners." },
    ],
  },

  witness: {
    intro:
      "Detective, four individuals were spotted near the scene of the birthday theft. We need to reconstruct their whereabouts and determine who witnessed the crime. Use the following statements to uncover the truth.",
    suspects: ["Penelope", "Sallie", "Snoopy", "Tangelo"],
    fields: [
      { key: "location", label: "Location", options: ["Library", "Kitchen", "Garden", "Bedroom"] },
      { key: "object", label: "Object", options: ["Book", "Coffee", "Flowers", "Blanket"] },
      { key: "time", label: "Arrival time", options: ["8 AM", "9 AM", "10 AM", "11 AM"] },
    ],
    blank: "Select",
    statements: [
      "Penelope was in the library.",
      "The person in the library arrived at 9 AM.",
      "Sallie was carrying flowers.",
      "The person carrying flowers was in the garden.",
      "The garden visitor arrived at 11 AM.",
      "Tangelo arrived earlier than Penelope.",
      "The person in the bedroom was carrying a blanket.",
      "Snoopy was carrying coffee.",
      "The witness was in the kitchen at 10 AM.",
    ],
    solution: {
      Penelope: { location: "Library", object: "Book", time: "9 AM" },
      Sallie: { location: "Garden", object: "Flowers", time: "11 AM" },
      Snoopy: { location: "Kitchen", object: "Coffee", time: "10 AM" },
      Tangelo: { location: "Bedroom", object: "Blanket", time: "8 AM" },
    },
    witness: "Snoopy",
    witnessPrompt: "Who witnessed the birthday theft?",
    submit: "Submit Investigation",
    hintButton: "Need a hint?",
    hints: [
      "Penelope arrived at 9 AM. Tangelo arrived before Penelope, so when must Tangelo have arrived?",
      "Sallie was carrying flowers, which means she was in the garden at 11 AM.",
      "Snoopy was carrying coffee, so he could not have been in the bedroom.",
      "Snoopy was in the kitchen at 10 AM.",
    ],
    retry: "The statements don't support this reconstruction.",
    stamp: "WITNESS IDENTIFIED",
    lines: [
      "Excellent work, Detective! We've successfully reconstructed everyone's whereabouts.",
      "Snoopy has agreed to cooperate with our investigation.",
      "According to his testimony, the birthday thief was a male individual acting suspiciously romantic. He appeared to be planning something.",
      "Interesting... Very interesting.",
    ],
  },

  memories: {
    riddle: "The more we make of these, the richer we become, yet none can be bought. What are they?",
    answers: ["memories", "memory", "memorys"],
    hint: "We've been making them together since 2024.",
    // Listed oldest to newest; the game shuffles them.
    photos: [
      { src: "assets/photos/2024-03.jpg", date: "March 2024", caption: "walmart vibes" },
      { src: "assets/photos/2024-05.jpg", date: "May 2024", caption: "burger KING!" },
      { src: "assets/photos/2025-03.jpg", date: "March 2025", caption: "hiking LARP" },
      { src: "assets/photos/2025-06.jpg", date: "June 2025", caption: "fish out of water" },
      { src: "assets/photos/2026-06.jpg", date: "June 2026", caption: "its a me, mario!" },
    ],
  },

  fridge: {
    riddle: "I have a light but fear the sun. Open my door when hunger comes.",
    answers: ["fridge", "refrigerator", "refridgerator", "fridge door", "the fridge"],
    hint: "Cold on the inside. Snacks on the inside.",
    instruction: "Go to the fridge. Somewhere in there is a note with a code. Enter it below.",
    code: "12122002",
  },

  // Background music. Starts on her first tap (phones block autoplay) and loops.
  music: {
    src: "assets/music.mp3",
    volume: 0.35,
  },

  /* ---------- The mystery that ties every case together ---------- */
  // Lines can be plain strings or { text, cls } where cls is "headline" or "big".
  story: {
    agency: "Department of Birthday Investigations",
    caseNumber: "Case No. 1212",

    intro: {
      lines: [
        { text: "URGENT: A BIRTHDAY HAS GONE MISSING!", cls: "headline" },
        "Oh no! Something is missing...",
        "Our records indicate that today is supposed to be someone's birthday. However, sometime during the night, a mysterious individual stole it!",
        "We don't know whose birthday it is, who stole it, or why anyone would commit such a ridiculous crime.",
        "That's where you come in, Detective.",
        "We've recovered several pieces of evidence, but each one is locked behind a challenge. You'll need to solve them, reconstruct the victim's identity, and determine who is responsible for this heinous birthday-related crime.",
        "The Department of Birthday Investigations is counting on you.",
      ],
      button: "Accept the Case",
    },

    victim: {
      photo: "assets/victim.jpg",
      placeholder: "assets/placeholders/victim.svg",
      // Which part of the photo stays in the square crop (CSS object-position).
      photoPosition: "50% 50%",
      label: "VICTIM: UNKNOWN",
      identifiedLabel: "VICTIM: IDENTIFIED",
      // Optional: piece indexes in the order they're revealed (reading order, top-left first).
      // Leave empty to reveal the edges first and the center last.
      revealOrder: [],
    },

    // Dispatch shown after solving case 1, 2, 3... (the last case triggers the breakthrough instead).
    updates: [
      "Excellent work, Detective. We've recovered our first piece of evidence. Unfortunately, we still have absolutely no idea who we're looking for.",
      "Interesting... The victim appears to have excellent taste. This could narrow down our investigation considerably.",
      "Forensics found Snoopy fur and croissant crumbs at the scene. The plot thickens...",
      "The pieces are starting to come together. Does this person look familiar to you?",
      "According to our findings, the victim enjoys books, coffee, and several other highly suspicious activities.",
      "A witness has come forward. The thief was a man, acting suspiciously romantic. We're writing that down.",
      "Wait a minute... I think we know who this is!",
    ],

    breakthrough: {
      stamp: "IDENTIFIED",
      lines: [
        { text: "DETECTIVE! WE'VE MADE A BREAKTHROUGH!", cls: "headline" },
        "After extensive investigation, we have finally identified the victim.",
        { text: "It's YOU!", cls: "big" },
        "Someone has stolen YOUR birthday!",
        "This is an outrageous crime. We must find the individual responsible and bring them to justice.",
      ],
      button: "Find the suspect",
    },

    suspectFile: {
      fields: [
        ["Motive", "Excessive affection for the victim."],
        ["Known associates", "Several questionable automobiles."],
        ["Criminal history", "Being annoying."],
        ["Threat level", "Mostly harmless."],
        ["Last known location", "Somewhere near the victim."],
        ["Known weakness", "The victim's smile."],
      ],
      lines: [
        "After reviewing all the evidence, there is only one person ridiculous enough to steal your birthday.",
        "One person who would go through all this trouble...",
        "One person who is absolutely obsessed with you...",
        "Detective, I think we've found our suspect.",
      ],
      button: "Reveal the Suspect",
    },

    suspect: {
      photo: "assets/suspect.jpg",
      placeholder: "assets/placeholders/suspect.svg",
      photoPosition: "40% 15%",
      name: "JULIAN",
      placard: ["SUSPECT: JULIAN", "CHARGE: GRAND THEFT BIRTHDAY", "STATUS: EXTREMELY GUILTY"],
    },

    arrest: {
      lines: [
        "The evidence is overwhelming. The suspect has been found guilty of stealing your birthday.",
        "Detective, would you like to take him into custody?",
      ],
      button: "Arrest Julian",
      siren: true,
      stamp: "ARRESTED",
      verdict: "GUILTY",
      sentence: [
        "A lifetime of loving the victim.",
        "Providing unlimited Burger King and coffee.",
        "Mandatory birthday celebrations.",
        "No possibility of parole.",
      ],
      nextButton: "Hear his confession",
    },

    confession: {
      lines: [
        "Okay, okay. I confess.",
        "I stole your birthday. Now here is your prize! I hope you have an awesome birthday! I love you!!",
      ],
      signoff: ["Julian"],
      button: "Close the case",
    },

    final: {
      stamp: "CASE CLOSED",
      lines: [
        "Birthday successfully recovered.",
        "Victim: Happy (hopefully).",
        "Suspect: In custody.",
        "Justice: Served.",
      ],
      celebration: "Happy Birthday!",
    },
  },
};

/* =====================================================================
   Engine
   ===================================================================== */
const CHAPTERS = [
  { id: "anagram", title: "The Anagram Lab", evidence: "🐶", label: "Scrambled words", run: runAnagram },
  { id: "scatter", title: "The Interrogation", evidence: "⏱️", label: "Alibi check", run: runScatter },
  { id: "french", title: "Le Dossier Français", evidence: "🇫🇷", label: "Foreign dossier", run: runFrench },
  { id: "emoji", title: "The Library Files", evidence: "📚", label: "Coded books", run: runEmoji },
  { id: "crossword", title: "The Crossword Clues", evidence: "✏️", label: "Crossword", run: runCrossword },
  { id: "witness", title: "Witness Investigation", evidence: "👁️", label: "Witness", run: runWitness },
  { id: "memories", title: "The Memory Vault", evidence: "📸", label: "Our memories", run: runMemories },
  { id: "fridge", title: "The Evidence Locker", evidence: "🔐", label: "The locker", run: runFridge },
];

const $app = document.getElementById("app");
const STORE_KEY = "helen-case-file-v1";
let state = loadState();

// Story stages after the cases, in order.
const STAGES = ["cases", "identified", "suspect", "arrested", "confession", "final"];

function freshState() {
  return { started: false, solved: [], lastPinned: null, stage: "cases" };
}
function loadState() {
  try {
    return { ...freshState(), ...(JSON.parse(localStorage.getItem(STORE_KEY)) || {}) };
  } catch {
    return freshState();
  }
}
function advance(stage) {
  if (STAGES.indexOf(stage) > STAGES.indexOf(state.stage)) state.stage = stage;
  save();
}
function save() {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(state));
  } catch {}
}

/* ---------- helpers ---------- */
const shuffle = (arr) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

function norm(s) {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9 ]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/^(the|a|an) /, "");
}

function lev(a, b) {
  const dp = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let prev = dp[0];
    dp[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const tmp = dp[j];
      dp[j] = Math.min(dp[j] + 1, dp[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = tmp;
    }
  }
  return dp[b.length];
}

function matches(input, answers, contains = []) {
  const n = norm(input);
  if (!n) return false;
  if (contains.some((c) => n.includes(norm(c)))) return true;
  return answers.some((a) => {
    const t = norm(a);
    const tolerance = t.length >= 7 ? 2 : t.length >= 4 ? 1 : 0;
    return lev(n, t) <= tolerance;
  });
}

function shake(el) {
  el.classList.remove("shake");
  void el.offsetWidth;
  el.classList.add("shake");
}

function screen(html) {
  document.body.classList.remove("warm");
  $app.innerHTML = `<div class="screen">${html}</div>`;
  window.scrollTo(0, 0);
  return $app.firstElementChild;
}

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

function imgTag(src, placeholder, attrs = "") {
  return `<img src="${src}" ${attrs} alt="" onerror="this.onerror=null;this.src='${placeholder}'">`;
}

// Types lines one at a time with dramatic pauses. Tapping the screen finishes instantly.
function playScript(container, lines, { mode = "type", speed = 26 } = {}) {
  const items = lines.map((l) => (typeof l === "string" ? { text: l } : l));
  const els = items.map((it) => {
    const p = document.createElement("p");
    p.className = `line ${it.cls || ""}`;
    container.appendChild(p);
    return p;
  });
  let skipped = false;
  const finishAll = () => {
    skipped = true;
    items.forEach((it, i) => {
      els[i].textContent = it.text;
      els[i].classList.add("shown");
      els[i].classList.remove("typing");
    });
  };
  const host = container.closest(".screen") || document.body;
  const onTap = (e) => {
    if (!e.target.closest("button")) finishAll();
  };
  host.addEventListener("pointerdown", onTap);

  return (async () => {
    for (let i = 0; i < items.length && !skipped; i++) {
      const { text, pause } = items[i];
      const p = els[i];
      p.classList.add("shown");
      if (mode === "fade") {
        p.textContent = text;
        p.classList.add("fade");
        await wait(pause ?? 1300);
        continue;
      }
      p.classList.add("typing");
      for (let k = 1; k <= text.length && !skipped; k++) {
        p.textContent = text.slice(0, k);
        if (k % 3 === 0) Sound.type();
        await wait(speed);
      }
      p.classList.remove("typing");
      if (!skipped) await wait(pause ?? (text.endsWith("...") ? 1200 : text.endsWith("!") ? 750 : 500));
    }
    finishAll();
    host.removeEventListener("pointerdown", onTap);
  })();
}

function reveal(el) {
  el.hidden = false;
  el.classList.add("pop-in");
  setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "nearest" }), 50);
}

function chapterHead(ch, sub) {
  const n = CHAPTERS.indexOf(ch) + 1;
  return `<p class="eyebrow">Case #${n}${sub ? ` &middot; ${sub}` : ""}</p><h2>${ch.title}</h2>`;
}

function setFeedback(el, text, kind) {
  el.textContent = text;
  el.classList.remove("good", "bad");
  if (kind) el.classList.add(kind);
}

function confetti(count = 90) {
  const colors = ["#b3261e", "#dcbc84", "#f4ecd8", "#2e7d4f", "#ffcf4a", "#ff7a6e"];
  const wrap = document.createElement("div");
  wrap.className = "confetti";
  for (let i = 0; i < count; i++) {
    const p = document.createElement("i");
    p.style.left = Math.random() * 100 + "vw";
    p.style.background = pick(colors);
    p.style.animationDuration = 2.2 + Math.random() * 1.8 + "s";
    p.style.animationDelay = Math.random() * 0.6 + "s";
    p.style.setProperty("--x", Math.random() * 200 - 100 + "px");
    p.style.setProperty("--spin", Math.random() * 1080 - 540 + "deg");
    wrap.appendChild(p);
  }
  document.body.appendChild(wrap);
  setTimeout(() => wrap.remove(), 5000);
}

/* ---------- sound ---------- */
const Sound = {
  muted: localStorage.getItem("helen-muted") === "1",
  ctx: null,
  ac() {
    if (this.muted) return null;
    try {
      this.ctx = this.ctx || new (window.AudioContext || window.webkitAudioContext)();
      if (this.ctx.state === "suspended") this.ctx.resume();
      return this.ctx;
    } catch {
      return null;
    }
  },
  tone(freq, dur, type = "sine", vol = 0.15, when = 0) {
    if (!this.ac()) return;
    try {
      const t = this.ctx.currentTime + when;
      const o = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      o.type = type;
      o.frequency.value = freq;
      g.gain.setValueAtTime(vol, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + dur);
      o.connect(g).connect(this.ctx.destination);
      o.start(t);
      o.stop(t + dur);
    } catch {}
  },
  good() { this.tone(660, 0.12); this.tone(880, 0.2, "sine", 0.15, 0.1); },
  bad() { this.tone(140, 0.25, "square", 0.07); },
  tick() { this.tone(1000, 0.05, "square", 0.05); },
  key() { this.tone(520, 0.05, "triangle", 0.08); },
  win() { [523, 659, 784, 1046].forEach((f, i) => this.tone(f, 0.28, "triangle", 0.15, i * 0.12)); },
  pin() { this.tone(300, 0.08, "square", 0.08); this.tone(180, 0.12, "sine", 0.12, 0.05); },
  type() { this.tone(1800, 0.015, "square", 0.015); },
  thud() { this.tone(90, 0.35, "sine", 0.3); this.tone(60, 0.4, "triangle", 0.2, 0.02); },
  clank() { this.tone(220, 0.25, "square", 0.08); this.tone(330, 0.3, "square", 0.05, 0.05); this.tone(110, 0.4, "sine", 0.15); },
  swoosh() { this.tone(900, 0.2, "sine", 0.05); this.tone(500, 0.25, "sine", 0.05, 0.08); },
  siren(dur = 2.4) {
    const ctx = this.ac();
    if (!ctx) return;
    try {
      const t = ctx.currentTime;
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = "sawtooth";
      for (let s = 0; s < dur; s += 0.6) {
        o.frequency.setValueAtTime(650, t + s);
        o.frequency.linearRampToValueAtTime(980, t + s + 0.3);
        o.frequency.linearRampToValueAtTime(650, t + s + 0.6);
      }
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.05, t + 0.1);
      g.gain.setValueAtTime(0.05, t + dur - 0.2);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g).connect(ctx.destination);
      o.start(t);
      o.stop(t + dur);
    } catch {}
  },
};

// Routed through Web Audio because iOS ignores <audio>.volume.
const Music = {
  el: null,
  gain: null,
  start() {
    const M = CONFIG.music;
    if (!M || !M.src || Sound.muted) return;
    try {
      if (navigator.audioSession) navigator.audioSession.type = "playback";
      if (!this.el) {
        this.el = new Audio(M.src);
        this.el.loop = true;
        this.el.preload = "auto";
        Sound.ctx = Sound.ctx || new (window.AudioContext || window.webkitAudioContext)();
        try {
          const src = Sound.ctx.createMediaElementSource(this.el);
          this.gain = Sound.ctx.createGain();
          this.gain.gain.value = M.volume;
          src.connect(this.gain).connect(Sound.ctx.destination);
        } catch {
          this.el.volume = M.volume;
        }
      }
      if (Sound.ctx.state === "suspended") Sound.ctx.resume();
      this.el.play().catch(() => {});
    } catch {}
  },
  stop() {
    if (this.el) this.el.pause();
  },
  // Temporarily lower the music (e.g. under the siren), then restore after `ms`.
  duck(level, ms) {
    if (!this.gain || !Sound.ctx) return;
    const g = this.gain.gain;
    const t = Sound.ctx.currentTime;
    g.cancelScheduledValues(t);
    g.setTargetAtTime(CONFIG.music.volume * level, t, 0.2);
    if (ms) setTimeout(() => this.duck(1), ms);
  },
};

function buzz() {
  if (navigator.vibrate) navigator.vibrate(120);
  Sound.bad();
}

function setupChrome() {
  const btn = document.getElementById("mute");
  const draw = () => (btn.textContent = Sound.muted ? "🔇" : "🔊");
  draw();
  btn.addEventListener("click", () => {
    Sound.muted = !Sound.muted;
    localStorage.setItem("helen-muted", Sound.muted ? "1" : "0");
    draw();
    if (Sound.muted) Music.stop();
    else Music.start();
    Sound.key();
  });
  document.addEventListener("pointerdown", () => Music.start(), { once: true });
}

function complete(id) {
  if (!state.solved.includes(id)) state.solved.push(id);
  state.lastPinned = id;
  save();
  showBoard();
}

/* =====================================================================
   Intro
   ===================================================================== */
function showIntro() {
  const S = CONFIG.story;
  const el = screen(`
    <div class="card paper intro">
      <div class="stamp">TOP SECRET</div>
      <p class="eyebrow dark">${esc(S.agency)}<br>${esc(S.caseNumber)}</p>
      <h1>The Case of the Missing Birthday</h1>
      <div class="script" id="script"></div>
      <p class="small center tip">Tap to skip ahead. Sound on for the full experience 🔊</p>
    </div>
    <button class="btn primary block" id="accept" hidden>${esc(S.intro.button)}</button>`);
  const accept = el.querySelector("#accept");
  playScript(el.querySelector("#script"), S.intro.lines).then(() => reveal(accept));
  accept.addEventListener("click", () => {
    state.started = true;
    save();
    Sound.good();
    showBoard();
  });
}

/* =====================================================================
   Evidence board
   ===================================================================== */
const VICTIM_POS = [50, 17];
const VICTIM_ANCHOR = [50, 33];
const BOARD_POS = [[21, 45], [79, 47], [21, 62], [79, 64], [21, 79], [18, 94], [79, 81], [50, 92]];
const BOARD_ROT = [-6, 4, 3, -5, 5, -4, -3, 2];

// Splits the victim photo into one piece per case: rows of roughly equal pieces.
function pieceLayout(n) {
  const rows = Math.max(1, Math.round(Math.sqrt(n)));
  const counts = Array(rows).fill(Math.floor(n / rows));
  let extra = n % rows;
  const mid = (rows - 1) / 2;
  const byMiddle = [...counts.keys()].sort((a, b) => Math.abs(a - mid) - Math.abs(b - mid));
  for (const r of byMiddle) {
    if (!extra) break;
    counts[r]++;
    extra--;
  }
  const pieces = [];
  counts.forEach((cnt, r) => {
    for (let i = 0; i < cnt; i++) pieces.push({ x: (i * 100) / cnt, y: (r * 100) / rows, w: 100 / cnt, h: 100 / rows });
  });
  return pieces;
}

function pieceOrder(pieces) {
  const custom = CONFIG.story.victim.revealOrder;
  if (Array.isArray(custom) && custom.length === pieces.length) return custom;
  const dist = (p) => Math.hypot(p.x + p.w / 2 - 50, p.y + p.h / 2 - 42);
  return [...pieces.keys()].sort((a, b) => dist(pieces[b]) - dist(pieces[a]) || a - b);
}

function victimPhoto(count, { animateLast = false, finalFall = false, identified = false } = {}) {
  const V = CONFIG.story.victim;
  const pieces = pieceLayout(CHAPTERS.length);
  const order = pieceOrder(pieces);
  const shown = new Set(order.slice(0, count));
  const newest = animateLast && count > 0 ? order[count - 1] : -1;
  const parts = pieces
    .map((p, i) => {
      const rect = `left:${p.x}%;top:${p.y}%;width:${p.w}%;height:${p.h}%`;
      if (!shown.has(i)) return `<div class="vp-hidden" style="${rect}">?</div>`;
      const clip = `clip-path:inset(${p.y}% ${100 - p.x - p.w}% ${100 - p.y - p.h}% ${p.x}%)`;
      const origin = `transform-origin:${p.x + p.w / 2}% ${p.y + p.h / 2}%`;
      const anim = i === newest ? (finalFall ? "fall" : "fly") : "";
      return imgTag(V.photo, V.placeholder, `class="vp ${anim}" style="${clip};${origin};object-position:${V.photoPosition || "50% 50%"}"`);
    })
    .join("");
  const seams = pieces.map((p) => `<i style="left:${p.x}%;top:${p.y}%;width:${p.w}%;height:${p.h}%"></i>`).join("");
  return `
    <div class="victim ${identified ? "identified" : ""}" style="left:${VICTIM_POS[0]}%;top:${VICTIM_POS[1]}%">
      <span class="tack"></span>
      <div class="vphoto">${parts}<div class="seams">${seams}</div>
        <div class="id-stamp">${esc(CONFIG.story.breakthrough.stamp)}</div>
      </div>
      <span class="v-label">${esc(identified ? V.identifiedLabel : V.label)}</span>
    </div>`;
}

function showBoard() {
  const S = CONFIG.story;
  const N = CHAPTERS.length;
  const solved = state.solved;
  const count = solved.length;
  const fresh = state.lastPinned;
  const allDone = count === N;
  const identifyingNow = allDone && state.stage === "cases";
  const identified = allDone && !identifyingNow;

  const items = CHAPTERS.map((c, i) => {
    const [x, y] = BOARD_POS[i];
    const style = `left:${x}%;top:${y}%;--r:${BOARD_ROT[i]}deg`;
    if (!solved.includes(c.id)) {
      return `<div class="folder" style="${style}">CASE #${i + 1}<br><b>CLASSIFIED</b></div>`;
    }
    const isNew = fresh === c.id;
    return `<div class="pin-item ${isNew ? "drop" : ""}" style="${style}"><span class="tack"></span>
      <span class="ev-emoji">${c.evidence}</span><span class="ev-label">${c.label}</span></div>`;
  }).join("");

  const lines = CHAPTERS.map((c, i) => {
    if (!solved.includes(c.id)) return "";
    const [x, y] = BOARD_POS[i];
    return `<line x1="${x}" y1="${y - 6}" x2="${VICTIM_ANCHOR[0]}" y2="${VICTIM_ANCHOR[1]}" vector-effect="non-scaling-stroke"/>`;
  }).join("");

  const next = CHAPTERS.find((c) => !solved.includes(c.id));
  const heading = identified ? "Victim identified" : count ? "The evidence is piling up" : "Your cases await, Detective";
  const el = screen(`
    <p class="eyebrow">${esc(S.agency)}</p>
    <h2>${heading}</h2>
    <div class="board">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none">${lines}</svg>
      ${victimPhoto(count, { animateLast: !!fresh, finalFall: identifyingNow, identified })}
      ${items}
    </div>
    <p class="progress-text">${count} of ${N} pieces of evidence recovered</p>
    <div class="card paper dispatch" id="dispatch">
      <p class="eyebrow dark">📟 Dispatch from HQ</p>
      <div class="script" id="dmsg"></div>
    </div>
    <button class="btn primary block" id="next" hidden></button>`);

  const dmsg = el.querySelector("#dmsg");
  const btn = el.querySelector("#next");
  const victim = el.querySelector(".victim");
  const updateFor = (k) => S.updates[Math.min(k, S.updates.length) - 1];

  if (allDone) {
    btn.textContent = S.breakthrough.button;
    btn.onclick = () => {
      Sound.key();
      advance("suspect");
      showSuspectFile();
    };
  } else {
    btn.textContent = `Open case #${CHAPTERS.indexOf(next) + 1}: ${next.title}`;
    btn.onclick = () => {
      Sound.key();
      next.run(next);
    };
  }

  state.lastPinned = null;
  if (identifyingNow) advance("identified");
  save();

  if (identifyingNow) {
    setTimeout(() => Sound.pin(), 350);
    setTimeout(() => Sound.swoosh(), 700);
    setTimeout(() => {
      victim.classList.add("identified");
      victim.querySelector(".v-label").textContent = S.victim.identifiedLabel;
      el.querySelector("h2").textContent = "Victim identified";
      Sound.thud();
      if (navigator.vibrate) navigator.vibrate([80, 60, 160]);
    }, 2300);
    setTimeout(async () => {
      el.querySelector("#dispatch").scrollIntoView({ behavior: "smooth", block: "start" });
      await wait(500);
      await playScript(dmsg, S.breakthrough.lines);
      confetti(60);
      reveal(btn);
    }, 3200);
  } else if (fresh) {
    setTimeout(() => Sound.pin(), 350);
    setTimeout(() => Sound.swoosh(), 700);
    setTimeout(async () => {
      el.querySelector("#dispatch").scrollIntoView({ behavior: "smooth", block: "center" });
      await wait(400);
      await playScript(dmsg, [updateFor(count)]);
      reveal(btn);
    }, 1700);
  } else {
    const text = identified
      ? S.breakthrough.lines
      : count
        ? [updateFor(count)]
        : ["No evidence recovered yet. Solve the first case to begin the investigation."];
    text.forEach((l) => {
      const it = typeof l === "string" ? { text: l } : l;
      dmsg.insertAdjacentHTML("beforeend", `<p class="line shown ${it.cls || ""}">${esc(it.text)}</p>`);
    });
    btn.hidden = false;
  }
}

/* =====================================================================
   The suspect
   ===================================================================== */
function mugshotHtml() {
  const s = CONFIG.story.suspect;
  return `
    <div class="mugshot">
      <div class="mug-photo">
        <div class="height-chart">${["6'6", "6'0", "5'6", "5'0", "4'6"].map((h) => `<span>${h}</span>`).join("")}</div>
        ${imgTag(s.photo, s.placeholder, `style="object-position:${s.photoPosition || "50% 50%"}"`)}
      </div>
      <div class="placard">${s.placard.map((l) => `<div>${esc(l)}</div>`).join("")}</div>
    </div>`;
}

function showSuspectFile() {
  const S = CONFIG.story;
  const F = S.suspectFile;
  const el = screen(`
    <p class="eyebrow">${esc(S.agency)}</p>
    <h2>Suspect File</h2>
    <div class="card paper suspect-file">
      <div class="stamp">CONFIDENTIAL</div>
      <p class="eyebrow dark">Subject: UNKNOWN</p>
      <dl class="fields">
        ${F.fields.map(([k, v], i) => `<div class="field" style="animation-delay:${0.3 + i * 0.35}s"><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}
      </dl>
    </div>
    <div class="card paper" id="leadCard" hidden><div class="script" id="lead"></div></div>
    <button class="btn primary block" id="revealBtn" hidden>${esc(F.button)}</button>
    <div id="mug"></div>
    <div class="card paper" id="arrestCard" hidden><div class="script" id="arrestLines"></div></div>
    <button class="btn primary block siren-btn" id="arrestBtn" hidden>🚨 ${esc(S.arrest.button)}</button>`);

  const leadCard = el.querySelector("#leadCard");
  setTimeout(async () => {
    reveal(leadCard);
    await playScript(el.querySelector("#lead"), F.lines);
    reveal(el.querySelector("#revealBtn"));
  }, 600 + F.fields.length * 350);

  el.querySelector("#revealBtn").addEventListener("click", async (e) => {
    e.currentTarget.hidden = true;
    const mug = el.querySelector("#mug");
    mug.innerHTML = mugshotHtml();
    Sound.thud();
    if (navigator.vibrate) navigator.vibrate(150);
    setTimeout(() => mug.scrollIntoView({ behavior: "smooth", block: "center" }), 50);
    await wait(1800);
    const arrestCard = el.querySelector("#arrestCard");
    reveal(arrestCard);
    await playScript(el.querySelector("#arrestLines"), S.arrest.lines);
    reveal(el.querySelector("#arrestBtn"));
  });

  el.querySelector("#arrestBtn").addEventListener("click", () => {
    advance("arrested");
    showArrest(true);
  });
}

function showArrest(animate) {
  const S = CONFIG.story;
  const A = S.arrest;
  const el = screen(`
    <p class="eyebrow">${esc(S.agency)}</p>
    <h2>The Arrest</h2>
    <div class="cell ${animate ? "" : "in barred stamped"}" id="cell">
      <div class="cell-mug">${imgTag(S.suspect.photo, S.suspect.placeholder, `style="object-position:${S.suspect.photoPosition || "50% 50%"}"`)}<div class="cell-plate">${esc(S.suspect.name)}</div></div>
      <div class="bars"></div>
      <div class="arrest-stamp">${esc(A.stamp)}</div>
    </div>
    <div class="card paper sentence" id="sentence" ${animate ? "hidden" : ""}>
      <div class="stamp">COURT RECORD</div>
      <p class="verdict">VERDICT: <b>${esc(A.verdict)}</b></p>
      <p class="eyebrow dark">Sentence</p>
      <ul>${A.sentence.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
    </div>
    <div id="after" ${animate ? "hidden" : ""}>
      <button class="btn primary block" id="confess">${esc(A.nextButton)}</button>
      <div class="links"><button class="btn link light-link" id="replay">↺ Replay the arrest</button></div>
    </div>
    <div class="flash" id="flash"></div>`);

  el.querySelector("#confess").addEventListener("click", () => {
    advance("confession");
    showConfession();
  });
  el.querySelector("#replay").addEventListener("click", () => showArrest(true));
  if (!animate) return;

  const cell = el.querySelector("#cell");
  const flash = el.querySelector("#flash");
  setTimeout(() => {
    cell.classList.add("in");
    Sound.swoosh();
  }, 300);
  setTimeout(() => {
    cell.classList.add("barred");
    Sound.clank();
    if (navigator.vibrate) navigator.vibrate(100);
  }, 1300);
  setTimeout(() => {
    if (A.siren) Sound.siren(2.4);
    Music.duck(0.25, 2600);
    flash.classList.add("on");
    if (navigator.vibrate) navigator.vibrate([200, 100, 200, 100, 200]);
  }, 1900);
  setTimeout(() => {
    cell.classList.add("stamped");
    Sound.thud();
  }, 3700);
  setTimeout(() => {
    confetti(120);
    Sound.win();
  }, 4000);
  setTimeout(() => {
    flash.classList.remove("on");
    reveal(el.querySelector("#sentence"));
    el.querySelector("#after").hidden = false;
  }, 4600);
}

function showConfession() {
  const S = CONFIG.story;
  const C = S.confession;
  const el = screen(`
    <p class="eyebrow">Evidence: signed statement of the accused</p>
    <h2>The Confession</h2>
    <div class="letter">
      <div class="script" id="letter"></div>
    </div>
    <div id="after" hidden>
      <button class="btn primary block" id="close">${esc(C.button)}</button>
      <div class="links"><button class="btn link light-link" id="replay">↺ Replay the arrest</button></div>
    </div>`);
  const lines = [...C.lines.map((t) => ({ text: t })), ...C.signoff.map((t) => ({ text: t, cls: "sign", pause: 700 }))];
  playScript(el.querySelector("#letter"), lines, { mode: "fade" }).then(() => reveal(el.querySelector("#after")));
  el.querySelector("#close").addEventListener("click", () => {
    advance("final");
    showFinal();
  });
  el.querySelector("#replay").addEventListener("click", () => showArrest(true));
}

function showFinal() {
  const F = CONFIG.story.final;
  const el = screen(`
    <div class="final">
      <div class="final-stamp">${esc(F.stamp)}</div>
      <div class="case-summary">${F.lines.map((l, i) => `<p style="animation-delay:${1 + i * 0.5}s">${esc(l)}</p>`).join("")}</div>
      <h1 class="hb">${esc(F.celebration)}</h1>
      <div class="links"><button class="btn link" id="replay">↺ Replay the arrest</button></div>
    </div>`);
  requestAnimationFrame(() => document.body.classList.add("warm"));
  Sound.win();
  setTimeout(() => confetti(150), 600);
  setTimeout(() => confetti(100), 2600);
  el.querySelector("#replay").addEventListener("click", () => showArrest(true));
}

function resume() {
  switch (state.stage) {
    case "final": return showFinal();
    case "confession": return showConfession();
    case "arrested": return showArrest(false);
    case "suspect": return showSuspectFile();
    default: return showBoard();
  }
}

/* =====================================================================
   Case 1: Anagram Lab
   ===================================================================== */
function runAnagram(ch) {
  let round = 0;
  playRound();

  function playRound() {
    const r = CONFIG.anagrams[round];
    const valid = [...new Set([r.word, ...r.words].map((w) => w.toUpperCase()))];
    const need = Math.min(CONFIG.anagramNeed, valid.length);
    const found = [];
    let hintWord = null;
    let hintShown = 0;
    let letters = shuffle(r.word.split(""));
    let guess = [];

    const el = screen(`
      ${chapterHead(ch, `Round ${round + 1} of ${CONFIG.anagrams.length}`)}
      <div class="card paper" id="card">
        <p class="small">Find any <b>${need}</b> words hidden in these letters. <span id="count">(0 / ${need})</span></p>
        <div class="slots" id="slots"></div>
        <div class="guess" id="guess"></div>
        <div class="tiles" id="tiles"></div>
        <div class="row">
          <button class="btn ghost" id="shuffle">Shuffle</button>
          <button class="btn ghost" id="clear">Clear</button>
          <button class="btn primary" id="submit">Enter</button>
        </div>
        <p class="feedback" id="fb"></p>
        <div class="links"><button class="btn link" id="hint">Need a hint?</button></div>
      </div>`);
    const $ = (s) => el.querySelector(s);
    const fb = $("#fb");

    function drawSlots() {
      $("#slots").innerHTML = Array.from({ length: need }, (_, k) => {
        const w = found[k];
        if (w) return `<div class="slot found">${w.split("").map((c) => `<span>${c}</span>`).join("")}</div>`;
        if (k === found.length && hintWord) {
          const cells = hintWord
            .split("")
            .map((c, i) => (i < hintShown ? `<span class="hinted">${c}</span>` : `<span></span>`))
            .join("");
          return `<div class="slot">${cells}</div>`;
        }
        return `<div class="slot empty"><span></span></div>`;
      }).join("");
      $("#count").textContent = `(${found.length} / ${need})`;
    }
    function drawTiles() {
      $("#tiles").innerHTML = letters
        .map((l, i) => `<button class="tile" data-i="${i}" ${guess.includes(i) ? "disabled" : ""}>${l}</button>`)
        .join("");
      $("#guess").innerHTML = guess.length
        ? guess.map((i) => letters[i]).join("")
        : `<span class="placeholder">tap letters below</span>`;
    }
    drawSlots();
    drawTiles();

    $("#tiles").addEventListener("click", (e) => {
      const t = e.target.closest(".tile");
      if (!t || t.disabled) return;
      guess.push(Number(t.dataset.i));
      Sound.key();
      drawTiles();
    });
    $("#guess").addEventListener("click", () => {
      guess.pop();
      drawTiles();
    });
    $("#clear").addEventListener("click", () => {
      guess = [];
      drawTiles();
    });
    $("#shuffle").addEventListener("click", () => {
      letters = shuffle(letters);
      guess = [];
      drawTiles();
    });
    $("#hint").addEventListener("click", () => {
      if (!hintWord) {
        const unfound = valid.filter((w) => !found.includes(w)).sort((a, b) => a.length - b.length);
        if (!unfound.length) return;
        hintWord = pick(unfound.filter((w) => w.length === unfound[0].length));
        hintShown = 1;
      } else {
        hintShown = Math.min(hintShown + 1, hintWord.length - 1);
      }
      drawSlots();
    });
    $("#submit").addEventListener("click", () => {
      const word = guess.map((i) => letters[i]).join("");
      guess = [];
      drawTiles();
      if (word.length < 3) {
        setFeedback(fb, "Too short, detective.", "bad");
        shake($("#guess"));
        buzz();
      } else if (found.includes(word)) {
        setFeedback(fb, `${word} is already in the file.`, "bad");
        Sound.bad();
      } else if (valid.includes(word)) {
        found.push(word);
        if (word === hintWord) hintWord = null;
        drawSlots();
        Sound.good();
        setFeedback(fb, `Logged: ${word}`, "good");
        if (found.length === need) setTimeout(roundComplete, 700);
      } else {
        setFeedback(fb, pick(["Not in the case file.", "Nice try, not on the list.", "No match. Keep digging."]), "bad");
        shake($("#guess"));
        buzz();
      }
    });

    function roundComplete() {
      const last = round === CONFIG.anagrams.length - 1;
      $("#card").innerHTML = `
        <div class="stamp">SOLVED</div>
        <p class="eyebrow dark">${need} words found</p>
        <div class="reveal-word">${r.word
          .split("")
          .map((l, i) => `<span style="animation-delay:${i * 0.08}s">${l}</span>`)
          .join("")}</div>
        ${r.gif ? `<img class="round-gif" src="${r.gif}.gif" alt="" onerror="this.onerror=null;this.src='${r.gif}.jpg'">` : ""}
        <p class="center"><b>${found.join(" &middot; ")}</b></p>
        ${(() => {
          const rest = valid.filter((w) => !found.includes(w));
          return rest.length ? `<p class="center small">Other suspects: ${rest.join(", ")}</p>` : "";
        })()}
        <button class="btn primary block" id="go">${last ? "Close the case" : "Next round"}</button>`;
      Sound.win();
      confetti(50);
      $("#go").addEventListener("click", () => {
        if (last) complete(ch.id);
        else {
          round++;
          playRound();
        }
      });
    }
  }
}

/* =====================================================================
   Case 2: Scattergories
   ===================================================================== */
function scatterForms(s) {
  const n = norm(s);
  if (!n) return [];
  const parts = n.split(" ");
  const last = parts[parts.length - 1];
  const forms = new Set([last]);
  if (last.length > 2) {
    if (last.endsWith("ies") && last.length > 4) {
      forms.add(last.slice(0, -3) + "y");
      forms.add(last.slice(0, -1));
    }
    else if (/(ses|xes|zes|ches|shes)$/.test(last) && last.length > 4) forms.add(last.slice(0, -2));
    else if (last.endsWith("es") && last.length > 4) {
      forms.add(last.slice(0, -2));
      forms.add(last.slice(0, -1));
    } else if (last.endsWith("s") && !last.endsWith("ss") && last.length > 3) forms.add(last.slice(0, -1));
    else if (last.endsWith("y") && !/[aeiou]y$/.test(last)) forms.add(last.slice(0, -1) + "ies");
    else if (/(s|x|z|ch|sh)$/.test(last)) forms.add(last + "es");
    else forms.add(last + "s");
  }
  return [...forms].map((f) => [...parts.slice(0, -1), f].join(" "));
}

function scatterAccepts(input, list, letter) {
  const forms = scatterForms(input).filter((f) => f[0] === letter.toLowerCase());
  return forms.some((f) => matches(f, list));
}

function runScatter(ch) {
  const cfg = CONFIG.scattergories;
  const el = screen(`
    ${chapterHead(ch)}
    <div class="card paper">
      <div class="stamp">TIMED</div>
      <p>Every good alibi needs details.</p>
      <p>You'll get <b>one letter</b> and <b>${cfg.categories.length} categories</b>. Name something for each one that starts with that letter before the clock runs out. <b>${cfg.minScore}</b> accepted answers close the case.</p>
      <div class="big-letter" style="font-size:64px">${cfg.seconds}s</div>
      <button class="btn primary block" id="spin">Spin the letter</button>
    </div>`);
  el.querySelector("#spin").addEventListener("click", () => spin());

  function spin(exclude) {
    const pool = cfg.letters.filter((l) => l !== exclude);
    const letter = pick(pool);
    const el = screen(`
      ${chapterHead(ch)}
      <div class="card paper center">
        <p class="eyebrow dark">Your letter is...</p>
        <div class="big-letter spinning" id="L">?</div>
      </div>`);
    const L = el.querySelector("#L");
    let n = 0;
    const timer = setInterval(() => {
      L.textContent = pick(cfg.letters);
      Sound.tick();
      if (++n > 16) {
        clearInterval(timer);
        L.textContent = letter;
        L.classList.remove("spinning");
        Sound.good();
        setTimeout(() => play(letter), 900);
      }
    }, 80);
  }

  function play(letter) {
    const cats = cfg.categories;
    const el = screen(`
      ${chapterHead(ch)}
      <div class="timer-bar" id="tb">
        <span class="t-letter">${letter}</span>
        <div class="t-track"><div class="t-fill" id="tf"></div></div>
        <span class="t-num" id="tn">${cfg.seconds}</span>
      </div>
      <div class="card paper">
        ${cats
          .map(
            (c, i) => `<label class="cat"><span>${esc(c.label)}</span>
            <input class="text" data-i="${i}" autocomplete="off" autocapitalize="words" spellcheck="false"
              enterkeyhint="${i < cats.length - 1 ? "next" : "done"}" placeholder="${letter}..."></label>`
          )
          .join("")}
        <button class="btn primary block" id="done">I'm done</button>
      </div>`);
    const inputs = [...el.querySelectorAll("input")];
    inputs.forEach((inp, i) =>
      inp.addEventListener("keydown", (e) => {
        if (e.key !== "Enter") return;
        e.preventDefault();
        if (inputs[i + 1]) inputs[i + 1].focus();
        else inp.blur();
      })
    );
    inputs[0].focus();

    const end = Date.now() + cfg.seconds * 1000;
    let lastSec = cfg.seconds;
    let over = false;
    const tb = el.querySelector("#tb");
    const timer = setInterval(() => {
      const ms = Math.max(0, end - Date.now());
      const sec = Math.ceil(ms / 1000);
      el.querySelector("#tf").style.width = (ms / (cfg.seconds * 1000)) * 100 + "%";
      if (sec !== lastSec) {
        lastSec = sec;
        el.querySelector("#tn").textContent = sec;
        if (sec <= 10 && sec > 0) {
          tb.classList.add("urgent");
          Sound.tick();
        }
      }
      if (ms <= 0) finish(true);
    }, 100);

    el.querySelector("#done").addEventListener("click", () => finish(false));

    function finish(timeUp) {
      if (over) return;
      over = true;
      clearInterval(timer);
      const answers = inputs.map((i) => i.value.trim());
      inputs.forEach((i) => {
        i.disabled = true;
        i.blur();
      });
      if (timeUp) {
        buzz();
        el.querySelector("#tn").textContent = "0";
        tb.querySelector(".t-letter").textContent = "⏰";
        setTimeout(() => review(letter, answers, true), 1100);
      } else {
        review(letter, answers, false);
      }
    }
  }

  function review(letter, answers, timeUp) {
    const cats = cfg.categories;
    const rows = answers.map((a, i) => {
      const list = cfg.answers[letter][cats[i].key];
      return { a, accepted: scatterAccepts(a, list, letter), example: list[0] };
    });
    const score = rows.filter((r) => r.accepted).length;
    const passed = score >= cfg.minScore;
    const rating =
      score === cats.length ? "Sherlock-level detective" :
      score >= cfg.minScore ? "Seasoned inspector" :
      score >= 2 ? "Promising rookie" : "Suspiciously innocent";

    const el = screen(`
      ${chapterHead(ch, "Review")}
      <div class="card paper">
        ${passed
          ? `<div class="center"><div class="stamp big" style="font-size:20px;letter-spacing:0.06em;max-width:100%;white-space:normal;line-height:1.3">${esc(cfg.passStamp)}</div><p class="small">Letter ${letter}</p></div>`
          : `<div class="center"><div class="stamp big">LETTER ${letter}</div></div><p>${esc(cfg.failLine)}</p>`}
        <div id="rows">${rows
          .map((r, i) => {
            const why = r.accepted ? "" : `${r.a ? "Not accepted" : "No answer"}. Try: ${r.example}`;
            return `<div class="rev-row"><div><span class="cat-name">${esc(cats[i].label)}</span>
              <span class="ans">${r.a ? esc(r.a) : "&mdash;"}</span>${why ? `<span class="why">${esc(why)}</span>` : ""}</div>
              <span class="judge ${r.accepted ? "yes" : "no"}">${r.accepted ? "✓" : "✗"}</span></div>`;
          })
          .join("")}</div>
        <div class="score">${score} / ${cats.length}<br><span class="small">${rating}</span></div>
        <button class="btn primary block" id="file">${passed ? "File the report" : "Try another letter"}</button>
      </div>`);

    if (passed) Sound.win();
    else if (!timeUp) buzz();

    el.querySelector("#file").addEventListener("click", () => {
      if (passed) complete(ch.id);
      else {
        Sound.key();
        spin(letter);
      }
    });
  }
}

/* =====================================================================
   Case 3: French reading
   ===================================================================== */
function runFrench(ch) {
  const cfg = CONFIG.french;
  let q = 0;
  const el = screen(`
    ${chapterHead(ch)}
    <div class="card paper">
      <div class="stamp">CONFIDENTIEL</div>
      <p class="eyebrow dark">Document intercepté</p>
      <h3>${esc(cfg.title)}</h3>
      ${cfg.passage.map((p) => `<p class="passage">${esc(p)}</p>`).join("")}
    </div>
    <div class="card paper" id="qcard"></div>`);
  const qcard = el.querySelector("#qcard");

  function drawQ() {
    const Q = cfg.questions[q];
    const opts = shuffle(Q.options.map((o, i) => ({ o, ok: i === 0 })));
    qcard.innerHTML = `
      <p class="eyebrow dark">Question ${q + 1} / ${cfg.questions.length}</p>
      <h3>${esc(Q.q)}</h3>
      <div class="options">${opts.map((x) => `<button class="opt" data-ok="${x.ok ? 1 : 0}">${esc(x.o)}</button>`).join("")}</div>
      <p class="feedback" id="fb"></p>`;
  }
  drawQ();

  qcard.addEventListener("click", (e) => {
    const b = e.target.closest(".opt");
    if (!b || b.disabled) return;
    const fb = qcard.querySelector("#fb");
    if (b.dataset.ok === "1") {
      b.classList.add("right");
      qcard.querySelectorAll(".opt").forEach((o) => (o.disabled = true));
      setFeedback(fb, pick(["Exactement !", "Parfait !", "Très bien !"]), "good");
      Sound.good();
      setTimeout(() => {
        q++;
        if (q < cfg.questions.length) drawQ();
        else done();
      }, 900);
    } else {
      b.classList.add("wrong");
      b.disabled = true;
      shake(b);
      buzz();
      setFeedback(fb, pick(["Non, non, non...", "Pas du tout !", "Essaie encore."]), "bad");
    }
  });

  function done() {
    qcard.innerHTML = `
      <div class="stamp">${esc(cfg.stamp)}</div>
      <h3>${esc(cfg.stamp)}</h3>
      <p>${esc(cfg.closing)}</p>
      <p class="small">${esc(cfg.closingEn)}</p>
      <button class="btn primary block" id="go">Close the case</button>`;
    Sound.win();
    confetti(50);
    qcard.querySelector("#go").addEventListener("click", () => complete(ch.id));
  }
}

/* =====================================================================
   Case 4: Literary emoji decoder
   ===================================================================== */
function runEmoji(ch) {
  const books = CONFIG.emoji;
  const solved = new Set();
  const tries = books.map(() => 0);

  const el = screen(`
    ${chapterHead(ch)}
    <p class="light">Five books have been encoded by a suspicious librarian. Decode each title.</p>
    ${books
      .map(
        (b, i) => `
      <div class="card paper emoji-card" data-i="${i}">
        <span class="num">Book ${i + 1} of ${books.length}</span>
        <div class="emoji-clue">${b.clue}</div>
        <div class="body">
          <form class="answer-row">
            <input class="text" placeholder="Book title" autocomplete="off" autocapitalize="words" spellcheck="false" enterkeyhint="go">
            <button class="btn primary">Check</button>
          </form>
          <p class="feedback"></p>
          <div class="links">
            <button type="button" class="btn link hint">Hint</button>
            <button type="button" class="btn link reveal" hidden>Reveal</button>
          </div>
          <p class="hint-text" hidden>${esc(b.hint)}</p>
        </div>
      </div>`
      )
      .join("")}
    <p class="progress-text" id="prog">0 of ${books.length} decoded</p>
    <button class="btn primary block" id="go" hidden>Close the case</button>`);

  el.querySelectorAll(".emoji-card").forEach((card) => {
    const i = Number(card.dataset.i);
    const b = books[i];
    const fb = card.querySelector(".feedback");
    card.querySelector("form").addEventListener("submit", (e) => {
      e.preventDefault();
      const input = card.querySelector("input");
      if (matches(input.value, [b.answer, ...(b.alts || [])], b.contains || [])) {
        markSolved(card, i);
      } else {
        tries[i]++;
        shake(card.querySelector("form"));
        buzz();
        setFeedback(fb, pick(["Not that one.", "Wrong shelf, detective.", "Close the book on that guess."]), "bad");
        if (tries[i] >= 3) card.querySelector(".reveal").hidden = false;
      }
    });
    card.querySelector(".hint").addEventListener("click", () => {
      card.querySelector(".hint-text").hidden = false;
      card.querySelector(".hint").hidden = true;
    });
    card.querySelector(".reveal").addEventListener("click", () => markSolved(card, i));
  });

  function markSolved(card, i) {
    if (solved.has(i)) return;
    solved.add(i);
    document.activeElement && document.activeElement.blur();
    card.classList.add("solved");
    card.querySelector(".body").innerHTML = `<div class="solved-title">${esc(books[i].answer)}</div>`;
    card.insertAdjacentHTML("afterbegin", `<div class="stamp solved-stamp">SOLVED</div>`);
    Sound.good();
    el.querySelector("#prog").textContent = `${solved.size} of ${books.length} decoded`;
    if (solved.size === books.length) {
      Sound.win();
      confetti(60);
      const go = el.querySelector("#go");
      go.hidden = false;
      go.addEventListener("click", () => complete(ch.id));
      setTimeout(() => go.scrollIntoView({ behavior: "smooth", block: "center" }), 400);
    } else {
      const nextCard = [...el.querySelectorAll(".emoji-card")].find((c) => !solved.has(Number(c.dataset.i)));
      if (nextCard) setTimeout(() => nextCard.scrollIntoView({ behavior: "smooth", block: "center" }), 500);
    }
  }
}

/* =====================================================================
   Case 5: Crossword
   ===================================================================== */
function runCrossword(ch) {
  const cw = CONFIG.crossword;
  const R = cw.rows;
  const C = cw.cols;
  const entries = cw.entries.map((e) => {
    const answer = e.answer.toUpperCase();
    const cells = answer
      .split("")
      .map((_, i) => [e.row + (e.direction === "down" ? i : 0), e.col + (e.direction === "across" ? i : 0)]);
    return { ...e, answer, cells };
  });
  const clueOrder = [
    ...entries.filter((e) => e.direction === "across").sort((a, b) => a.number - b.number),
    ...entries.filter((e) => e.direction === "down").sort((a, b) => a.number - b.number),
  ];

  const sol = Array.from({ length: R }, () => Array(C).fill(null));
  const fill = Array.from({ length: R }, () => Array(C).fill(""));
  const revealed = new Set();
  const nums = {};
  const at = {};
  entries.forEach((e) => {
    nums[`${e.row},${e.col}`] = e.number;
    e.cells.forEach(([r, c], i) => {
      sol[r][c] = e.answer[i];
      (at[`${r},${c}`] = at[`${r},${c}`] || {})[e.direction] = e;
    });
  });

  let cur = clueOrder[0];
  let pos = 0;
  let checked = false;
  let solved = false;

  const cellsHtml = [];
  for (let r = 0; r < R; r++) {
    for (let c = 0; c < C; c++) {
      if (!sol[r][c]) cellsHtml.push(`<div class="cw-cell block"></div>`);
      else {
        const n = nums[`${r},${c}`];
        cellsHtml.push(
          `<div class="cw-cell" data-r="${r}" data-c="${c}">${n ? `<span class="cw-num">${n}</span>` : ""}<span class="cw-letter"></span></div>`
        );
      }
    }
  }
  const clueList = (dir) =>
    clueOrder
      .filter((e) => e.direction === dir)
      .map((e) => `<button class="clue-item" data-n="${e.number}" data-d="${e.direction}"><b>${e.number}</b> ${esc(e.clue)}</button>`)
      .join("");

  const el = screen(`
    ${chapterHead(ch)}
    <p class="light small">Tap a square to type. Tap it again to switch between across and down.</p>
    <div class="clue-bar">
      <button id="prev" aria-label="Previous clue">&lsaquo;</button>
      <div class="clue-text" id="clueText"></div>
      <button id="next" aria-label="Next clue">&rsaquo;</button>
    </div>
    <div class="cw-wrap">
      <div class="cw-grid" id="grid" style="grid-template-columns:repeat(${C},1fr)">${cellsHtml.join("")}</div>
      <input id="kb" class="cw-input" autocomplete="off" autocapitalize="characters" autocorrect="off" spellcheck="false" aria-label="Crossword input">
    </div>
    <div class="row" id="tools">
      <button class="btn ghost light" id="check">Check</button>
      <button class="btn ghost light" id="reveal">Reveal letter</button>
    </div>
    <p class="feedback light" id="fb"></p>
    <button class="btn primary block" id="go" hidden>Close the case</button>
    <div class="card paper clues">
      <h3>Across</h3>${clueList("across")}
      <h3>Down</h3>${clueList("down")}
    </div>`);
  const grid = el.querySelector("#grid");
  const kb = el.querySelector("#kb");
  const fb = el.querySelector("#fb");
  const cellEl = (r, c) => grid.querySelector(`[data-r="${r}"][data-c="${c}"]`);

  function draw() {
    const inWord = new Set(cur.cells.map(([r, c]) => `${r},${c}`));
    const [cr, cc] = cur.cells[pos];
    grid.querySelectorAll(".cw-cell:not(.block)").forEach((d) => {
      const r = Number(d.dataset.r);
      const c = Number(d.dataset.c);
      const key = `${r},${c}`;
      d.querySelector(".cw-letter").textContent = fill[r][c];
      d.classList.toggle("hl", !solved && inWord.has(key));
      d.classList.toggle("cur", !solved && r === cr && c === cc);
      d.classList.toggle("bad", checked && !!fill[r][c] && fill[r][c] !== sol[r][c]);
      d.classList.toggle("rev", revealed.has(key));
      d.classList.toggle("win", solved);
    });
    el.querySelector("#clueText").innerHTML =
      `<b>${cur.number} ${cur.direction === "across" ? "Across" : "Down"}</b> ${esc(cur.clue)}`;
    el.querySelectorAll(".clue-item").forEach((b) => {
      const e = entries.find((x) => x.number === Number(b.dataset.n) && x.direction === b.dataset.d);
      b.classList.toggle("on", e === cur);
      b.classList.toggle("done", e.cells.every(([r, c]) => fill[r][c]));
    });
    const cell = cellEl(cr, cc);
    kb.style.top = cell.offsetTop + "px";
    kb.style.left = cell.offsetLeft + "px";
  }

  function focusKb() {
    if (solved) return;
    kb.value = " ";
    kb.focus({ preventScroll: true });
    try { kb.setSelectionRange(1, 1); } catch {}
  }

  function select(entry, p) {
    cur = entry;
    pos = p;
    checked = false;
    draw();
  }

  function firstEmpty(entry) {
    const i = entry.cells.findIndex(([r, c]) => !fill[r][c]);
    return i < 0 ? 0 : i;
  }

  grid.addEventListener("click", (e) => {
    const d = e.target.closest(".cw-cell:not(.block)");
    if (!d || solved) return;
    const r = Number(d.dataset.r);
    const c = Number(d.dataset.c);
    const here = at[`${r},${c}`];
    const [cr, cc] = cur.cells[pos];
    let entry;
    if (r === cr && c === cc && here.across && here.down) {
      entry = cur.direction === "across" ? here.down : here.across;
    } else {
      entry = here[cur.direction] || here.across || here.down;
    }
    select(entry, entry.cells.findIndex(([er, ec]) => er === r && ec === c));
    focusKb();
  });

  function step(delta) {
    const i = (clueOrder.indexOf(cur) + delta + clueOrder.length) % clueOrder.length;
    select(clueOrder[i], firstEmpty(clueOrder[i]));
    focusKb();
  }
  el.querySelector("#prev").addEventListener("click", () => step(-1));
  el.querySelector("#next").addEventListener("click", () => step(1));
  el.querySelectorAll(".clue-item").forEach((b) =>
    b.addEventListener("click", () => {
      const e = entries.find((x) => x.number === Number(b.dataset.n) && x.direction === b.dataset.d);
      select(e, firstEmpty(e));
      grid.scrollIntoView({ behavior: "smooth", block: "center" });
      focusKb();
    })
  );

  function typeLetter(L) {
    const [r, c] = cur.cells[pos];
    fill[r][c] = L;
    revealed.delete(`${r},${c}`);
    checked = false;
    Sound.key();
    if (pos < cur.cells.length - 1) pos++;
    draw();
    checkWin();
  }

  function backspace() {
    const [r, c] = cur.cells[pos];
    if (fill[r][c]) fill[r][c] = "";
    else if (pos > 0) {
      pos--;
      const [pr, pc] = cur.cells[pos];
      fill[pr][pc] = "";
    }
    checked = false;
    draw();
  }

  kb.addEventListener("input", () => {
    if (solved) return;
    const v = kb.value;
    if (v.length === 0) backspace();
    else {
      const letters = v.replace(/[^a-z]/gi, "");
      if (letters) typeLetter(letters.slice(-1).toUpperCase());
    }
    kb.value = " ";
    try { kb.setSelectionRange(1, 1); } catch {}
  });
  kb.addEventListener("keydown", (e) => {
    const moves = { ArrowRight: [0, 1], ArrowLeft: [0, -1], ArrowDown: [1, 0], ArrowUp: [-1, 0] };
    if (moves[e.key]) {
      e.preventDefault();
      const [dr, dc] = moves[e.key];
      let [r, c] = cur.cells[pos];
      do { r += dr; c += dc; } while (r >= 0 && r < R && c >= 0 && c < C && !sol[r][c]);
      if (r < 0 || r >= R || c < 0 || c >= C) return;
      const here = at[`${r},${c}`];
      const entry = here[dr ? "down" : "across"] || here.across || here.down;
      select(entry, entry.cells.findIndex(([er, ec]) => er === r && ec === c));
    } else if (e.key === "Enter") {
      e.preventDefault();
      step(1);
    }
  });

  el.querySelector("#check").addEventListener("click", () => {
    checked = true;
    draw();
    let wrong = 0;
    let empty = 0;
    for (let r = 0; r < R; r++)
      for (let c = 0; c < C; c++) {
        if (!sol[r][c]) continue;
        if (!fill[r][c]) empty++;
        else if (fill[r][c] !== sol[r][c]) wrong++;
      }
    if (wrong) {
      buzz();
      setFeedback(fb, `${wrong} letter${wrong > 1 ? "s" : ""} crossed out. Suspicious.`, "bad");
    } else {
      Sound.good();
      setFeedback(fb, empty ? `Everything so far checks out. ${empty} squares to go.` : "", "good");
    }
  });

  el.querySelector("#reveal").addEventListener("click", () => {
    const [r, c] = cur.cells[pos];
    fill[r][c] = sol[r][c];
    revealed.add(`${r},${c}`);
    if (pos < cur.cells.length - 1) pos++;
    Sound.key();
    draw();
    checkWin();
  });

  function checkWin() {
    for (let r = 0; r < R; r++)
      for (let c = 0; c < C; c++) if (sol[r][c] && fill[r][c] !== sol[r][c]) return;
    solved = true;
    kb.blur();
    draw();
    Sound.win();
    confetti(80);
    el.querySelector("#tools").hidden = true;
    setFeedback(fb, "Crossword solved!", "good");
    const go = el.querySelector("#go");
    go.hidden = false;
    go.addEventListener("click", () => complete(ch.id));
    setTimeout(() => go.scrollIntoView({ behavior: "smooth", block: "center" }), 300);
  }

  draw();
}

/* =====================================================================
   Shared riddle step
   ===================================================================== */
function riddleStep(ch, r, onSolve) {
  const el = screen(`
    ${chapterHead(ch)}
    <div class="card paper">
      <div class="stamp">RIDDLE</div>
      <p class="eyebrow dark">An anonymous note reads:</p>
      <blockquote class="riddle">${esc(r.riddle)}</blockquote>
      <form class="answer-row" id="f">
        <input class="text" id="a" placeholder="Your answer" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="go">
        <button class="btn primary">Solve</button>
      </form>
      <p class="feedback" id="fb"></p>
      <div class="links"><button class="btn link" id="hint">Need a hint?</button></div>
      <p class="hint-text" id="ht" hidden>${esc(r.hint)}</p>
    </div>`);
  const fb = el.querySelector("#fb");
  el.querySelector("#f").addEventListener("submit", (e) => {
    e.preventDefault();
    const input = el.querySelector("#a");
    if (matches(input.value, r.answers)) {
      input.disabled = true;
      input.blur();
      setFeedback(fb, "Correct.", "good");
      Sound.good();
      setTimeout(onSolve, 900);
    } else {
      shake(el.querySelector("#f"));
      buzz();
      setFeedback(fb, pick(["The suspect is lying.", "Not quite, detective.", "That's not it. Think harder."]), "bad");
    }
  });
  el.querySelector("#hint").addEventListener("click", () => {
    el.querySelector("#ht").hidden = false;
    el.querySelector("#hint").hidden = true;
  });
}

/* =====================================================================
   Case 6: Witness investigation
   ===================================================================== */
function runWitness(ch) {
  const cfg = CONFIG.witness;
  const picks = Object.fromEntries(
    cfg.suspects.map((name) => [name, Object.fromEntries(cfg.fields.map((f) => [f.key, ""]))])
  );
  let witness = "";
  let hintsShown = 0;
  let locked = false;

  const fieldSelect = (name, field) => `
    <label class="wit-field">${esc(field.label)}
      <select class="text wit-select" data-who="${esc(name)}" data-field="${esc(field.key)}">
        <option value="">${esc(cfg.blank)}</option>
        ${field.options.map((o) => `<option value="${esc(o)}">${esc(o)}</option>`).join("")}
      </select>
    </label>`;

  const el = screen(`
    ${chapterHead(ch)}
    <div class="card paper">
      <p>${esc(cfg.intro)}</p>
    </div>
    <div class="card paper wit-doc">
      <div class="stamp">EVIDENCE</div>
      <p class="eyebrow dark">Evidence document</p>
      <ol class="wit-statements">
        ${cfg.statements.map((s) => `<li>${esc(s)}</li>`).join("")}
      </ol>
    </div>
    <div id="cards">
      ${cfg.suspects
        .map(
          (name) => `
        <div class="card paper wit-card">
          <h3>${esc(name)}</h3>
          ${cfg.fields.map((f) => fieldSelect(name, f)).join("")}
        </div>`
        )
        .join("")}
    </div>
    <div class="card paper">
      <h3>${esc(cfg.witnessPrompt)}</h3>
      <div class="options" id="who" role="group" aria-label="${esc(cfg.witnessPrompt)}">
        ${cfg.suspects
          .map((name) => `<button type="button" class="opt wit-who" data-who="${esc(name)}" aria-pressed="false">${esc(name)}</button>`)
          .join("")}
      </div>
      <div id="hintbox"></div>
      <div class="links"><button type="button" class="btn link" id="hint">${esc(cfg.hintButton)}</button></div>
      <p class="feedback" id="fb"></p>
    </div>
    <button type="button" class="btn primary block" id="submit">${esc(cfg.submit)}</button>
    <div id="outro" hidden>
      <div class="card paper">
        <div class="script" id="script"></div>
      </div>
    </div>`);

  const fb = el.querySelector("#fb");

  function refreshTaken() {
    const used = Object.fromEntries(cfg.fields.map((f) => [f.key, {}]));
    for (const name of cfg.suspects) {
      for (const field of cfg.fields) {
        const value = picks[name][field.key];
        if (value) used[field.key][value] = name;
      }
    }
    el.querySelectorAll(".wit-select").forEach((sel) => {
      const who = sel.dataset.who;
      const key = sel.dataset.field;
      [...sel.options].forEach((opt) => {
        if (!opt.value) {
          opt.disabled = false;
          opt.hidden = false;
          return;
        }
        const owner = used[key][opt.value];
        const taken = !!(owner && owner !== who);
        opt.disabled = taken;
        opt.hidden = taken;
      });
    });
  }

  function clearMarks() {
    el.querySelectorAll(".wit-select, .wit-who").forEach((node) => node.classList.remove("right", "wrong"));
    setFeedback(fb, "");
  }

  el.querySelector("#cards").addEventListener("change", (e) => {
    const sel = e.target.closest(".wit-select");
    if (!sel || locked) return;
    picks[sel.dataset.who][sel.dataset.field] = sel.value;
    clearMarks();
    refreshTaken();
    Sound.key();
  });

  el.querySelector("#who").addEventListener("click", (e) => {
    const btn = e.target.closest(".wit-who");
    if (!btn || locked) return;
    witness = btn.dataset.who;
    el.querySelectorAll(".wit-who").forEach((node) => {
      const on = node === btn;
      node.classList.toggle("picked", on);
      node.setAttribute("aria-pressed", on ? "true" : "false");
    });
    clearMarks();
    Sound.key();
  });

  el.querySelector("#hint").addEventListener("click", () => {
    if (locked || hintsShown >= cfg.hints.length) return;
    const note = document.createElement("p");
    note.className = "hint-text";
    note.textContent = cfg.hints[hintsShown];
    el.querySelector("#hintbox").appendChild(note);
    hintsShown++;
    Sound.key();
    if (hintsShown >= cfg.hints.length) el.querySelector("#hint").disabled = true;
  });

  el.querySelector("#submit").addEventListener("click", () => {
    if (locked) return;
    let allRight = true;
    el.querySelectorAll(".wit-select").forEach((sel) => {
      const ok = picks[sel.dataset.who][sel.dataset.field] === cfg.solution[sel.dataset.who][sel.dataset.field];
      sel.classList.toggle("right", ok);
      sel.classList.toggle("wrong", !ok);
      if (!ok) allRight = false;
    });
    el.querySelectorAll(".wit-who").forEach((btn) => {
      const chosen = btn.dataset.who === witness;
      btn.classList.toggle("right", chosen && witness === cfg.witness);
      btn.classList.toggle("wrong", chosen && witness !== cfg.witness);
    });
    if (!witness || witness !== cfg.witness) allRight = false;

    if (!allRight) {
      buzz();
      shake(el.querySelector("#submit"));
      setFeedback(fb, cfg.retry, "bad");
      return;
    }

    locked = true;
    el.querySelectorAll(".wit-select, .wit-who, #hint, #submit").forEach((node) => {
      node.disabled = true;
    });
    setFeedback(fb, "");
    const outro = el.querySelector("#outro");
    reveal(outro);
    playScript(el.querySelector("#script"), cfg.lines).then(async () => {
      const script = el.querySelector("#script");
      script.insertAdjacentHTML("afterend", `<div class="stamp big wit-stamp">${esc(cfg.stamp)}</div>`);
      Sound.win();
      confetti(40);
      script.parentElement.scrollIntoView({ behavior: "smooth", block: "center" });
      await wait(2000);
      complete(ch.id);
    });
  });
}

/* =====================================================================
   Case 7: Memories (riddle, sort, gallery)
   ===================================================================== */
function runMemories(ch) {
  const photos = CONFIG.memories.photos;
  riddleStep(ch, CONFIG.memories, showSort);

  function showSort() {
    const n = photos.length;
    let order;
    do order = shuffle([...Array(n).keys()]);
    while (n > 1 && order.every((v, i) => v === i));
    let sel = null;
    let marks = false;
    let done = false;
    const rots = [-3, 2, -2, 3, -1, 2, -3, 1];

    const el = screen(`
      ${chapterHead(ch, "Evidence recovered")}
      <div class="card paper">
        <h3>Our memories</h3>
        <p class="small">Put them in order: <b>1 = oldest</b>, <b>${n} = newest</b>. Tap two photos to swap them.</p>
      </div>
      <div class="sort-grid" id="grid"></div>
      <p class="feedback light" id="fb"></p>
      <button class="btn primary block" id="check">Check the order</button>`);
    const grid = el.querySelector("#grid");
    const fb = el.querySelector("#fb");

    function draw() {
      grid.innerHTML = order
        .map((pi, pos) => {
          const p = photos[pi];
          const ok = marks && pi === pos;
          const cap = done ? `<b>${esc(p.date)}</b>${p.caption ? `<br>${esc(p.caption)}` : ""}` : "&nbsp;";
          return `<button class="polaroid ${sel === pos ? "sel" : ""} ${ok ? "ok" : ""} ${done ? "flip" : ""}"
            data-pos="${pos}" style="--r:${rots[pos % rots.length]}deg;${done ? `animation-delay:${pos * 0.15}s` : ""}">
            <span class="pos">${pos + 1}</span><img src="${p.src}" alt=""><span class="cap">${cap}</span></button>`;
        })
        .join("");
    }
    draw();

    grid.addEventListener("click", (e) => {
      const b = e.target.closest(".polaroid");
      if (!b || done) return;
      const pos = Number(b.dataset.pos);
      if (sel === null) sel = pos;
      else if (sel === pos) sel = null;
      else {
        [order[sel], order[pos]] = [order[pos], order[sel]];
        sel = null;
        marks = false;
        setFeedback(fb, "");
      }
      Sound.key();
      draw();
    });

    const check = el.querySelector("#check");
    check.addEventListener("click", () => {
      if (done) return showGallery();
      const right = order.filter((pi, pos) => pi === pos).length;
      if (right === n) {
        done = true;
        sel = null;
        draw();
        Sound.win();
        confetti(70);
        setFeedback(fb, "Every memory in its place.", "good");
        check.textContent = "Walk through our story";
      } else {
        marks = true;
        sel = null;
        draw();
        buzz();
        setFeedback(fb, `${right} of ${n} in the right spot.`, "bad");
      }
    });
  }

  function showGallery() {
    const el = screen(`
      ${chapterHead(ch, "Our story")}
      <p class="light small">Swipe through &rarr;</p>
      <div class="gallery" id="g">
        ${photos
          .map(
            (p) => `<figure class="slide"><div class="polaroid"><img src="${p.src}" alt="">
              <span class="cap"><b>${esc(p.date)}</b>${p.caption ? `<br>${esc(p.caption)}` : ""}</span></div></figure>`
          )
          .join("")}
      </div>
      <div class="dots" id="dots">${photos.map((_, i) => `<i class="${i === 0 ? "on" : ""}"></i>`).join("")}</div>
      <button class="btn primary block" id="go">Close the case</button>`);
    const g = el.querySelector("#g");
    const dots = [...el.querySelectorAll("#dots i")];
    g.addEventListener("scroll", () => {
      const slides = [...g.children];
      const mid = g.scrollLeft + g.clientWidth / 2;
      let best = 0;
      slides.forEach((s, i) => {
        if (Math.abs(s.offsetLeft + s.offsetWidth / 2 - mid) < Math.abs(slides[best].offsetLeft + slides[best].offsetWidth / 2 - mid)) best = i;
      });
      dots.forEach((d, i) => d.classList.toggle("on", i === best));
    });
    el.querySelector("#go").addEventListener("click", () => complete(ch.id));
  }
}

/* =====================================================================
   Case 8: Fridge riddle and code
   ===================================================================== */
function runFridge(ch) {
  const cfg = CONFIG.fridge;
  riddleStep(ch, cfg, showKeypad);

  function showKeypad() {
    const code = String(cfg.code);
    let entry = "";
    let locked = false;
    const el = screen(`
      ${chapterHead(ch)}
      <div class="card paper">
        <div class="stamp" id="st">LOCKED</div>
        <h3>🔐 Evidence locker</h3>
        <p>${esc(cfg.instruction)}</p>
        <div class="code-display" id="cd"></div>
        <div class="keypad" id="kp">
          ${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => `<button class="key" data-k="${n}">${n}</button>`).join("")}
          <button class="key alt" data-k="clear">C</button>
          <button class="key" data-k="0">0</button>
          <button class="key alt" data-k="back">⌫</button>
        </div>
        <p class="feedback" id="fb"></p>
      </div>`);
    const cd = el.querySelector("#cd");
    const fb = el.querySelector("#fb");

    function draw() {
      cd.innerHTML = code
        .split("")
        .map((_, i) => `<span class="${i < entry.length ? "filled" : ""}">${entry[i] || ""}</span>`)
        .join("");
    }
    draw();

    el.querySelector("#kp").addEventListener("click", (e) => {
      const b = e.target.closest(".key");
      if (!b || locked) return;
      const k = b.dataset.k;
      if (k === "clear") entry = "";
      else if (k === "back") entry = entry.slice(0, -1);
      else if (entry.length < code.length) entry += k;
      Sound.key();
      setFeedback(fb, "");
      draw();
      if (entry.length === code.length) {
        locked = true;
        setTimeout(checkCode, 250);
      }
    });

    function checkCode() {
      if (entry === code) {
        cd.classList.add("granted");
        el.querySelector("#st").textContent = "UNLOCKED";
        setFeedback(fb, "Access granted.", "good");
        Sound.win();
        confetti(60);
        setTimeout(() => complete(ch.id), 1800);
      } else {
        shake(cd);
        buzz();
        setFeedback(fb, "Access denied.", "bad");
        setTimeout(() => {
          entry = "";
          locked = false;
          draw();
        }, 600);
      }
    }
  }
}

/* =====================================================================
   Boot
   ===================================================================== */
function boot() {
  setupChrome();
  const params = new URLSearchParams(location.search);
  if (params.has("reset")) {
    state = freshState();
    save();
    history.replaceState(null, "", location.pathname);
  }
  if (params.has("chapter")) {
    // ?chapter=0 intro, 1..N a case, N+1 the victim-identified moment
    const N = CHAPTERS.length;
    const n = Math.max(0, Math.min(N + 1, parseInt(params.get("chapter"), 10) || 0));
    state = { ...freshState(), started: n > 0, solved: CHAPTERS.slice(0, Math.max(0, n - 1)).map((c) => c.id) };
    if (n === N + 1) state.lastPinned = CHAPTERS[N - 1].id;
    save();
    history.replaceState(null, "", location.pathname);
    if (n === 0) return showIntro();
    if (n <= N) return CHAPTERS[n - 1].run(CHAPTERS[n - 1]);
    return showBoard();
  }
  if (params.has("scene")) {
    // ?scene=suspect | arrested | confession | final
    const scene = params.get("scene");
    state = { ...freshState(), started: true, solved: CHAPTERS.map((c) => c.id), stage: STAGES.includes(scene) ? scene : "identified" };
    save();
    history.replaceState(null, "", location.pathname);
    return scene === "arrested" ? showArrest(true) : resume();
  }
  if (!state.started) return showIntro();
  resume();
}

boot();
