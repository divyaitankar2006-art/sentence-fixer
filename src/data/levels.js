export const ENCOURAGING_MESSAGES = [
  'AMAZING! You fixed all the mistakes!',
  'Super Detective! Every clue solved!',
  'Brilliant Work! You caught every mistake!',
  'You Solved It! Not a single mistake left!',
  'Sentence Master! Perfect fix!'
];

export const TRY_AGAIN_MESSAGES = [
  'Almost there!',
  'Try again!',
  "Let's solve this mystery!",
  'So close! Look closely!',
  'Good try, detective!'
];

export const WORLDS = [
  {
    id: 1,
    slug: 'village',
    name: 'WORLD 1 – Beginner Detectives',
    shortName: 'Beginner Village',
    tagline: 'Sunny 3D cartoon village with capital letters & basic punctuation!',
    levelRange: [1, 5],
    accentColor: '#FF8C42',
    secondaryColor: '#FFD166',
    bgGradient: 'linear-gradient(180deg, #B8E8FF 0%, #FFF3C4 62%, #D9F99D 100%)',
    badgeEmoji: '🏡'
  },
  {
    id: 2,
    slug: 'forest',
    name: 'WORLD 2 – Sentence Explorers',
    shortName: 'Adventure Forest',
    tagline: 'Magical 3D forest with glowing mushrooms, scrambles & grammar clues!',
    levelRange: [6, 10],
    accentColor: '#10B981',
    secondaryColor: '#34D399',
    bgGradient: 'linear-gradient(180deg, #B9FBC0 0%, #98F5E1 52%, #6EE7B7 100%)',
    badgeEmoji: '🌲'
  },
  {
    id: 3,
    slug: 'city',
    name: 'WORLD 3 – Grammar Masters',
    shortName: 'Fantasy City',
    tagline: 'Vibrant 3D fantasy city with floating books, apostrophes & commas!',
    levelRange: [11, 15],
    accentColor: '#6C4EFF',
    secondaryColor: '#38BDF8',
    bgGradient: 'linear-gradient(180deg, #E0E7FF 0%, #EDE9FE 55%, #DBEAFE 100%)',
    badgeEmoji: '🏙️'
  },
  {
    id: 4,
    slug: 'castle',
    name: 'WORLD 4 – Ultimate Detectives',
    shortName: 'Detective Castle',
    tagline: 'Grand 3D castle with treasure chests, golden stars & final challenges!',
    levelRange: [16, 20],
    accentColor: '#F59E0B',
    secondaryColor: '#FF5E7E',
    bgGradient: 'linear-gradient(180deg, #241759 0%, #43329E 55%, #6C4EFF 100%)',
    badgeEmoji: '🏰',
    isDark: true
  }
];

function cap(id, wordIndex, wrongChar, correctChar, options, hintLabel) {
  return { id, kind: 'capLetter', wordIndex, wrongChar, correctChar, options, hintLabel };
}

function wordFix(id, wordIndex, wrongText, fixedText, options, hintLabel) {
  return { id, kind: 'wordFix', wordIndex, wrongText, fixedText, options, hintLabel };
}

function endP(correctPunctuation, hintLabel) {
  return { id: 'end-punct', kind: 'endPunctuation', correctPunctuation, options: ['.', '?', '!'], hintLabel };
}

function esc(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function chkStartCap(firstWord) {
  return {
    id: `start-${firstWord}`,
    hintLabel: `capital letter at the start ("${firstWord}")`,
    test: (s) => new RegExp(`^${esc(firstWord)}(?=\\b|\\s|,)`).test(s)
  };
}

function chkTok(id, token, hintLabel) {
  return {
    id,
    hintLabel,
    test: (s) => new RegExp(`(?:^|\\s)${esc(token)}(?=$|\\s|[.?!,])`).test(s)
  };
}

function chkEnd(mark) {
  const names = {
    '.': 'missing full stop (.) at the end',
    '?': 'missing question mark (?) at the end',
    '!': 'missing exclamation mark (!) at the end'
  };
  return {
    id: `end-${mark}`,
    hintLabel: names[mark] || `ending punctuation (${mark})`,
    test: (s) => s.endsWith(mark)
  };
}

function ddQ(id, broken, correctPunctuation, hint) {
  return {
    id,
    type: 'dragDrop',
    broken,
    correctPunctuation,
    options: ['.', '?', '!', ','],
    fixedSentence: `${broken}${correctPunctuation}`,
    hint
  };
}

function mcQ(id, broken, correctPunctuation, hint) {
  return {
    id,
    type: 'multipleChoice',
    broken,
    correctPunctuation,
    options: ['.', '?', '!'],
    fixedSentence: `${broken}${correctPunctuation}`,
    hint
  };
}

function scrambleQ(id, jumbledWords, answerSentence, hint) {
  return {
    id,
    type: 'scramble',
    jumbledWords,
    fixedSentence: answerSentence,
    hint
  };
}

export const LEVELS = [
  // =========================================================
  // WORLD 1 – BEGINNER DETECTIVES (LEVELS 1–5)
  // =========================================================
  {
    id: 1,
    worldId: 1,
    name: 'Capital Letter Challenge',
    subtitle: 'Fix starting capitals, "I", and missing full stops!',
    gameplayType: 'clickSelect',
    gameplayLabel: 'Click & Select',
    iconEmoji: '🔤',
    themeColor: '#FF8C42',
    accentColor: '#FFD166',
    mascotIntro: 'Welcome to Level 1! Spot EVERY mistake—fix the starting capital letter AND the ending full stop!',
    questions: [
      {
        id: 'l1q1',
        type: 'clickSelect',
        broken: 'i love playing football',
        fixedSentence: 'I love playing football.',
        hint: 'Make "i" capital I and tap the end box for a full stop (.)!',
        mistakes: [cap('m1', 0, 'i', 'I', ['I', 'L', 'P', 'F'], 'capital "I" at the start'), endP('.', 'full stop (.) at the end')]
      },
      {
        id: 'l1q2',
        type: 'clickSelect',
        broken: 'my puppy has a red ball',
        fixedSentence: 'My puppy has a red ball.',
        hint: 'Fix "m" to capital M and add a full stop (.)!',
        mistakes: [cap('m1', 0, 'm', 'M', ['M', 'P', 'R', 'B'], 'capital "M" at the start'), endP('.', 'full stop (.) at the end')]
      },
      {
        id: 'l1q3',
        type: 'clickSelect',
        broken: 'the yellow bus goes fast',
        fixedSentence: 'The yellow bus goes fast.',
        hint: 'Start with capital T and finish with a full stop (.)!',
        mistakes: [cap('m1', 0, 't', 'T', ['T', 'Y', 'B', 'G'], 'capital "T" at the start'), endP('.', 'full stop (.) at the end')]
      },
      {
        id: 'l1q4',
        type: 'clickSelect',
        broken: 'birds sing in the morning',
        fixedSentence: 'Birds sing in the morning.',
        hint: 'Capital B for Birds plus a full stop (.) at the end!',
        mistakes: [cap('m1', 0, 'b', 'B', ['B', 'S', 'M', 'I'], 'capital "B" at the start'), endP('.', 'full stop (.) at the end')]
      },
      {
        id: 'l1q5',
        type: 'clickSelect',
        broken: 'our garden has pink roses',
        fixedSentence: 'Our garden has pink roses.',
        hint: 'Tap "o" to make capital O and add the full stop (.)!',
        mistakes: [cap('m1', 0, 'o', 'O', ['O', 'G', 'P', 'R'], 'capital "O" at the start'), endP('.', 'full stop (.) at the end')]
      },
      {
        id: 'l1q6',
        type: 'clickSelect',
        broken: 'Yesterday, i painted a rainbow.',
        fixedSentence: 'Yesterday, I painted a rainbow.',
        hint: 'The standalone word "i" is ALWAYS a capital I!',
        mistakes: [cap('m1', 1, 'i', 'I', ['I', 'Y', 'P', 'R'], 'capital letter for "I"')]
      },
      {
        id: 'l1q7',
        type: 'clickSelect',
        broken: 'cats like chasing yarn',
        fixedSentence: 'Cats like chasing yarn.',
        hint: 'Fix capital C at the start and add a full stop (.)!',
        mistakes: [cap('m1', 0, 'c', 'C', ['C', 'L', 'Y', 'A'], 'capital "C" at the start'), endP('.', 'full stop (.) at the end')]
      },
      {
        id: 'l1q8',
        type: 'clickSelect',
        broken: 'sunny days make me smile',
        fixedSentence: 'Sunny days make me smile.',
        hint: 'Capital S for Sunny and a full stop (.) at the end!',
        mistakes: [cap('m1', 0, 's', 'S', ['S', 'D', 'M', 'E'], 'capital "S" at the start'), endP('.', 'full stop (.) at the end')]
      }
    ]
  },
  {
    id: 2,
    worldId: 1,
    name: 'Full Stop Adventure',
    subtitle: 'Drag the round full stop (.) to finish every village story!',
    gameplayType: 'dragDrop',
    gameplayLabel: 'Drag & Drop',
    iconEmoji: '🛑',
    themeColor: '#2EC4B6',
    accentColor: '#80ED99',
    mascotIntro: 'Drag the full stop (.) into the glowing box at the end of each telling sentence!',
    questions: [
      ddQ('l2q1', 'She is my best friend', '.', 'This calm telling sentence ends with a full stop (.).'),
      ddQ('l2q2', 'The orange cat naps in the sun', '.', 'Telling what the cat does needs a full stop (.).'),
      ddQ('l2q3', 'We water the daisies every day', '.', 'Finish this daily habit with a full stop (.).'),
      ddQ('l2q4', 'A blue butterfly landed on my hat', '.', 'End this cute story sentence with (.).'),
      ddQ('l2q5', 'The village bell rings at noon', '.', 'Not a question or shout—use a full stop (.).'),
      ddQ('l2q6', 'My little brother rides a blue bike', '.', 'This tells us a fact—drop the full stop (.).'),
      ddQ('l2q7', 'Warm muffins cool on the kitchen shelf', '.', 'A calm description ends with (.).'),
      ddQ('l2q8', 'Our friendly postman waves every morning', '.', 'Give this village sentence a neat full stop (.).')
    ]
  },
  {
    id: 3,
    worldId: 1,
    name: 'Question Mark Mystery',
    subtitle: 'Spot the asking sentences and pick the right punctuation!',
    gameplayType: 'multipleChoice',
    gameplayLabel: 'Choose Mark',
    iconEmoji: '❓',
    themeColor: '#7B61FF',
    accentColor: '#38BDF8',
    mascotIntro: 'Look for asking words like Where, Who, Why, Can, and Do—pick the right mark!',
    questions: [
      mcQ('l3q1', 'Where do you live', '?', '"Where" asks a question—choose (?)!'),
      mcQ('l3q2', 'Can penguins swim under the ice', '?', 'It is asking if penguins can swim—use (?).'),
      mcQ('l3q3', 'The library opens at nine o’clock', '.', 'Careful! This tells a fact, so use a full stop (.).'),
      mcQ('l3q4', 'Why is the sky blue in the daytime', '?', '"Why" starts a curiosity question—pick (?).'),
      mcQ('l3q5', 'Do you want to ride bikes with me', '?', 'Asking yes or no needs a question mark (?).'),
      mcQ('l3q6', 'Who left muddy footprints on the porch', '?', '"Who" is a detective question word—use (?)!'),
      mcQ('l3q7', 'When does the puppet show begin', '?', '"When" asks for a time—pick (?).'),
      mcQ('l3q8', 'Which puppy has the floppy ears', '?', '"Which" asks you to choose—use (?).')
    ]
  },
  {
    id: 4,
    worldId: 1,
    name: 'Exclamation Mark Island',
    subtitle: 'Catch big feelings, warnings & cheers with (!), (?), or (.)!',
    gameplayType: 'multipleChoice',
    gameplayLabel: 'Choose Mark',
    iconEmoji: '🏝️',
    themeColor: '#FF5E7E',
    accentColor: '#FFD166',
    mascotIntro: 'Welcome to Exclamation Mark Island! Spot excited cheers and urgent warnings (!)!',
    questions: [
      mcQ('l4q1', 'Watch out for that giant puddle', '!', 'Urgent warnings use an exclamation mark (!)!'),
      mcQ('l4q2', 'Hooray, our kite is flying so high', '!', '"Hooray" is bursting with excitement—pick (!).'),
      mcQ('l4q3', 'What a colorful seashells collection', '!', '"What a..." shows big amazement—use (!)!'),
      mcQ('l4q4', 'Did you hear the ocean waves', '?', 'Wait—this asks a question! Pick (?).'),
      mcQ('l4q5', 'Look at those sparkling fireworks', '!', 'Fireworks bring wonder—choose (!).'),
      mcQ('l4q6', 'Yay, we built the tallest sandcastle', '!', '"Yay" shows big celebration—use (!)!'),
      mcQ('l4q7', 'Pelicans glide smoothly over the bay', '.', 'This one calmly tells what pelicans do—use (.).'),
      mcQ('l4q8', 'Stop, the ice cream truck is here', '!', 'Excited shouting uses an exclamation mark (!)!')
    ]
  },
  {
    id: 5,
    worldId: 1,
    isBoss: true,
    name: 'Basic Punctuation Challenge',
    subtitle: 'WORLD 1 BOSS: Combine capitals & . ? ! to clear Beginner Village!',
    gameplayType: 'mixed',
    gameplayLabel: 'Boss Challenge',
    iconEmoji: '👑',
    themeColor: '#F59E0B',
    accentColor: '#FF6B6B',
    mascotIntro: 'World 1 Boss! Use all your Village skills across 8 mixed detective puzzles!',
    questions: [
      {
        id: 'l5q1',
        type: 'clickSelect',
        broken: 'every house has a bright door',
        fixedSentence: 'Every house has a bright door.',
        hint: 'Fix capital E at the start AND the full stop (.) at the end!',
        mistakes: [cap('m1', 0, 'e', 'E', ['E', 'H', 'B', 'D'], 'capital "E" at the start'), endP('.', 'full stop (.) at the end')]
      },
      mcQ('l5q2', 'Who painted the golden mailbox', '?', '"Who" asks a village mystery question!'),
      ddQ('l5q3', 'Bakers wake up before sunrise', '.', 'Drag the full stop (.) for this calm fact.'),
      {
        id: 'l5q4',
        type: 'clickSelect',
        broken: 'Today max and i walked home.',
        fixedSentence: 'Today Max and I walked home.',
        hint: 'Two capital mistakes here: "max" AND "i"!',
        mistakes: [
          cap('m1', 1, 'm', 'M', ['M', 'T', 'H', 'W'], 'capital "M" for the name "Max"'),
          cap('m2', 3, 'i', 'I', ['I', 'M', 'A', 'T'], 'capital letter for "I"')
        ]
      },
      mcQ('l5q5', 'Wow, that rainbow has seven bright colors', '!', '"Wow" shows excitement—pick (!)!'),
      ddQ('l5q6', 'Are the baby ducks swimming in the pond', '?', 'It asks "Are the baby ducks...?"—drag (?)!'),
      {
        id: 'l5q7',
        type: 'rewrite',
        broken: 'the puppy chased a yellow leaf',
        displayAnswer: 'The puppy chased a yellow leaf.',
        hint: 'Fix both mistakes: capital "T" and a full stop (.)!',
        checks: [chkStartCap('The'), chkEnd('.')]
      },
      {
        id: 'l5q8',
        type: 'rewrite',
        broken: 'where is my red umbrella',
        displayAnswer: 'Where is my red umbrella?',
        hint: 'Capital "W" for Where and a question mark (?) at the end!',
        checks: [chkStartCap('Where'), chkEnd('?')]
      }
    ]
  },

  // =========================================================
  // WORLD 2 – SENTENCE EXPLORERS (LEVELS 6–10)
  // =========================================================
  {
    id: 6,
    worldId: 2,
    name: 'Proper Noun Detective',
    subtitle: 'Spot lowercase names of people, cities, countries & days!',
    gameplayType: 'clickSelect',
    gameplayLabel: 'Click & Select',
    iconEmoji: '🪪',
    themeColor: '#10B981',
    accentColor: '#FDE047',
    mascotIntro: 'Proper nouns—people, cities, countries, and days—ALWAYS start with a capital letter! Spot every mistake!',
    questions: [
      {
        id: 'l6q1',
        type: 'clickSelect',
        broken: 'We saw sam at the park.',
        fixedSentence: 'We saw Sam at the park.',
        hint: 'Sam is a friend’s name—give it a capital S!',
        mistakes: [cap('m1', 2, 's', 'S', ['S', 'W', 'P', 'A'], 'capital letter for "Sam"')]
      },
      {
        id: 'l6q2',
        type: 'clickSelect',
        broken: 'On monday, we hiked the forest trail.',
        fixedSentence: 'On Monday, we hiked the forest trail.',
        hint: 'Days of the week like Monday start with a capital letter!',
        mistakes: [cap('m1', 1, 'm', 'M', ['M', 'O', 'W', 'F'], 'capital letter for "Monday"')]
      },
      {
        id: 'l6q3',
        type: 'clickSelect',
        broken: 'my camp is near london woods',
        fixedSentence: 'My camp is near London woods.',
        hint: 'Three mistakes: "My", city "London", and the full stop (.)!',
        mistakes: [
          cap('m1', 0, 'm', 'M', ['M', 'C', 'W', 'N'], 'capital "M" at the start'),
          cap('m2', 4, 'l', 'L', ['L', 'C', 'W', 'M'], 'capital "L" for city "London"'),
          endP('.', 'full stop (.) at the end')
        ]
      },
      {
        id: 'l6q4',
        type: 'clickSelect',
        broken: 'My cousin lives in india.',
        fixedSentence: 'My cousin lives in India.',
        hint: 'Country names like India always start with a capital letter!',
        mistakes: [cap('m1', 4, 'i', 'I', ['I', 'M', 'C', 'L'], 'capital letter for country "India"')]
      },
      {
        id: 'l6q5',
        type: 'clickSelect',
        broken: 'We spotted an owl on friday night.',
        fixedSentence: 'We spotted an owl on Friday night.',
        hint: 'Spot the day of the week near the end!',
        mistakes: [cap('m1', 5, 'f', 'F', ['F', 'O', 'N', 'W'], 'capital letter for "Friday"')]
      },
      {
        id: 'l6q6',
        type: 'clickSelect',
        broken: 'leo and i followed the fireflies',
        fixedSentence: 'Leo and I followed the fireflies.',
        hint: 'Three mistakes: "Leo", "I", and the full stop (.)!',
        mistakes: [
          cap('m1', 0, 'l', 'L', ['L', 'F', 'A', 'E'], 'capital "L" for "Leo"'),
          cap('m2', 2, 'i', 'I', ['I', 'L', 'F', 'A'], 'capital letter for "I"'),
          endP('.', 'full stop (.) at the end')
        ]
      },
      {
        id: 'l6q7',
        type: 'clickSelect',
        broken: 'In july, mia visited tokyo.',
        fixedSentence: 'In July, Mia visited Tokyo.',
        hint: 'Three proper nouns here: month "July", name "Mia", and city "Tokyo"!',
        mistakes: [
          cap('m1', 1, 'j', 'J', ['J', 'I', 'V', 'M'], 'capital letter for month "July"'),
          cap('m2', 2, 'm', 'M', ['M', 'J', 'T', 'I'], 'capital letter for name "Mia"'),
          cap('m3', 4, 't', 'T', ['T', 'M', 'J', 'V'], 'capital letter for city "Tokyo"')
        ]
      },
      {
        id: 'l6q8',
        type: 'clickSelect',
        broken: 'my friend lives in nagpur',
        fixedSentence: 'My friend lives in Nagpur.',
        hint: 'Three mistakes: "My", city "Nagpur", and the full stop (.)!',
        mistakes: [
          cap('m1', 0, 'm', 'M', ['M', 'F', 'L', 'N'], 'capital "M" at the start'),
          cap('m2', 4, 'n', 'N', ['N', 'M', 'I', 'F'], 'capital "N" for city "Nagpur"'),
          endP('.', 'full stop (.) at the end')
        ]
      }
    ]
  },
  {
    id: 7,
    worldId: 2,
    name: 'Missing Punctuation',
    subtitle: 'Drag the exact . ? or ! gem onto each enchanted forest trail!',
    gameplayType: 'dragDrop',
    gameplayLabel: 'Drag & Drop',
    iconEmoji: '✨',
    themeColor: '#059669',
    accentColor: '#38BDF8',
    mascotIntro: 'Read the forest clue carefully—drag ., ?, or ! to the glowing stone!',
    questions: [
      ddQ('l7q1', 'Can you see the glowing fireflies', '?', 'It asks "Can you see...?"—drag (?).'),
      ddQ('l7q2', 'The green frog jumps on a lily pad', '.', 'A calm telling sentence ends with (.).'),
      ddQ('l7q3', 'Whoa, that waterfall is sparkling', '!', '"Whoa" shows big amazement—drag (!)!'),
      ddQ('l7q4', 'Where did the clever fox hide the map', '?', '"Where" starts a mystery question—pick (?).'),
      ddQ('l7q5', 'Owls wake up when the moon shines', '.', 'Just a peaceful forest fact—use (.).'),
      ddQ('l7q6', 'Hooray, the secret bridge just appeared', '!', '"Hooray" is full of joy—drag (!)!'),
      ddQ('l7q7', 'How many acorns did the squirrel collect', '?', '"How many..." asks a question—use (?).'),
      ddQ('l7q8', 'Soft moss covers the ancient forest path', '.', 'A quiet forest description takes (.).')
    ]
  },
  {
    id: 8,
    worldId: 2,
    name: 'Sentence Scramble',
    subtitle: 'Arrange the jumbled words in the right order to build a sentence!',
    gameplayType: 'scramble',
    gameplayLabel: 'Arrange Words',
    iconEmoji: '🧩',
    themeColor: '#0D9488',
    accentColor: '#FFD166',
    mascotIntro: 'Tap the jumbled word tiles in the right order to rebuild each forest sentence!',
    questions: [
      scrambleQ('l8q1', ['dog', 'The', 'runs', 'fast.'], 'The dog runs fast.', 'Start with the capital word "The" and end with "fast."!'),
      scrambleQ('l8q2', ['owl', 'The', 'sleeps', 'all', 'day.'], 'The owl sleeps all day.', 'Who sleeps? "The owl sleeps..."'),
      scrambleQ('l8q3', ['you', 'Are', 'ready', 'explore?', 'to'], 'Are you ready to explore?', 'Questions starting with "Are" come first!'),
      scrambleQ('l8q4', ['is', 'glowing!', 'That', 'mushroom'], 'That mushroom is glowing!', 'Start with "That" and end with "glowing!"'),
      scrambleQ('l8q5', ['love', 'I', 'forest', 'walks.'], 'I love forest walks.', 'Start with "I" and end with "walks."'),
      scrambleQ('l8q6', ['Where', 'fox', 'did', 'the', 'hide?'], 'Where did the fox hide?', 'Question word "Where" goes first!'),
      scrambleQ('l8q7', ['tall', 'grow', 'trees', 'Green', 'here.'], 'Green trees grow tall here.', 'Start with capital "Green"!'),
      scrambleQ('l8q8', ['found', 'a', 'shiny', 'We', 'clue!'], 'We found a shiny clue!', 'Start with "We" and finish with "clue!"')
    ]
  },
  {
    id: 9,
    worldId: 2,
    name: 'Grammar Detective',
    subtitle: 'Fix is/are, was/were, a/an & verb mistakes—plus capitals & endings!',
    gameplayType: 'clickSelect',
    gameplayLabel: 'Grammar Fix',
    iconEmoji: '🔎',
    themeColor: '#16A34A',
    accentColor: '#FACC15',
    mascotIntro: 'Watch for grammar clues like is/are, a/an, and plural verbs—and don’t miss any capitals or endings!',
    questions: [
      {
        id: 'l9q1',
        type: 'clickSelect',
        broken: 'She are reading a book.',
        fixedSentence: 'She is reading a book.',
        hint: 'We say "She is", not "She are"!',
        mistakes: [wordFix('m1', 1, 'are', 'is', ['is', 'are', 'am', 'were'], 'verb grammar ("She is")')]
      },
      {
        id: 'l9q2',
        type: 'clickSelect',
        broken: 'I saw a owl in the tree.',
        fixedSentence: 'I saw an owl in the tree.',
        hint: '"owl" starts with a vowel sound—use "an" instead of "a"!',
        mistakes: [wordFix('m1', 2, 'a', 'an', ['an', 'a', 'the', 'one'], 'article grammar ("an owl")')]
      },
      {
        id: 'l9q3',
        type: 'clickSelect',
        broken: 'the frogs jumps in the pond',
        fixedSentence: 'The frogs jump in the pond.',
        hint: 'Three mistakes: capital "T", "frogs jump" (plural!), and a full stop (.)!',
        mistakes: [
          cap('m1', 0, 't', 'T', ['T', 'F', 'P', 'J'], 'capital "T" at the start'),
          wordFix('m2', 2, 'jumps', 'jump', ['jump', 'jumps', 'jumpeds', 'jumping'], 'verb grammar ("frogs jump")'),
          endP('.', 'full stop (.) at the end')
        ]
      },
      {
        id: 'l9q4',
        type: 'clickSelect',
        broken: 'We was happy to find the trail.',
        fixedSentence: 'We were happy to find the trail.',
        hint: 'With "We", we use "were", not "was"!',
        mistakes: [wordFix('m1', 1, 'was', 'were', ['were', 'was', 'is', 'am'], 'verb grammar ("We were")')]
      },
      {
        id: 'l9q5',
        type: 'clickSelect',
        broken: 'he have a bright flashlight',
        fixedSentence: 'He has a bright flashlight.',
        hint: 'Three mistakes: capital "H", "He has", and a full stop (.)!',
        mistakes: [
          cap('m1', 0, 'h', 'H', ['H', 'B', 'F', 'A'], 'capital "H" at the start'),
          wordFix('m2', 1, 'have', 'has', ['has', 'have', 'are', 'had'], 'verb grammar ("He has")'),
          endP('.', 'full stop (.) at the end')
        ]
      },
      {
        id: 'l9q6',
        type: 'clickSelect',
        broken: 'Mia ate a apple for lunch.',
        fixedSentence: 'Mia ate an apple for lunch.',
        hint: '"apple" starts with a vowel sound—pick "an"!',
        mistakes: [wordFix('m1', 2, 'a', 'an', ['an', 'a', 'two', 'some'], 'article grammar ("an apple")')]
      },
      {
        id: 'l9q7',
        type: 'clickSelect',
        broken: 'They is climbing the tall hill.',
        fixedSentence: 'They are climbing the tall hill.',
        hint: 'With "They", use "are", not "is"!',
        mistakes: [wordFix('m1', 1, 'is', 'are', ['are', 'is', 'am', 'was'], 'verb grammar ("They are")')]
      },
      {
        id: 'l9q8',
        type: 'clickSelect',
        broken: 'there are two mouse in the barn',
        fixedSentence: 'There are two mice in the barn.',
        hint: 'Three mistakes: capital "T", plural "mice" (not "mouse"), and a full stop (.)!',
        mistakes: [
          cap('m1', 0, 't', 'T', ['T', 'B', 'M', 'A'], 'capital "T" at the start'),
          wordFix('m2', 3, 'mouse', 'mice', ['mice', 'mouse', 'mouses', 'mice’s'], 'plural grammar ("two mice")'),
          endP('.', 'full stop (.) at the end')
        ]
      }
    ]
  },
  {
    id: 10,
    worldId: 2,
    isBoss: true,
    name: 'Multiple Mistake Challenge',
    subtitle: 'WORLD 2 BOSS: Every clue hides 2–4 mistakes—catch them ALL!',
    gameplayType: 'mixed',
    gameplayLabel: 'Boss Challenge',
    iconEmoji: '🦊',
    themeColor: '#047857',
    accentColor: '#FFD166',
    mascotIntro: 'World 2 Boss! Check every sentence carefully for multiple mistakes before moving on!',
    questions: [
      {
        id: 'l10q1',
        type: 'clickSelect',
        broken: 'my friend zara found a secret map',
        fixedSentence: 'My friend Zara found a secret map.',
        hint: 'Three mistakes: "My", name "Zara", and the full stop (.)!',
        mistakes: [
          cap('m1', 0, 'm', 'M', ['M', 'F', 'S', 'A'], 'capital "M" at the start'),
          cap('m2', 2, 'z', 'Z', ['Z', 'M', 'F', 'S'], 'capital "Z" for "Zara"'),
          endP('.', 'full stop (.) at the end')
        ]
      },
      {
        id: 'l10q2',
        type: 'rewrite',
        broken: 'can the little bear climb that tree',
        displayAnswer: 'Can the little bear climb that tree?',
        hint: 'Two mistakes: capital "C" and a question mark (?)!',
        checks: [chkStartCap('Can'), chkEnd('?')]
      },
      {
        id: 'l10q3',
        type: 'clickSelect',
        broken: 'last sunday, leo saw a eagle',
        fixedSentence: 'Last Sunday, Leo saw an eagle.',
        hint: 'Five mistakes: "Last", "Sunday,", "Leo", "an eagle", and the full stop (.)!',
        mistakes: [
          cap('m1', 0, 'l', 'L', ['L', 'S', 'E', 'A'], 'capital "L" at the start'),
          cap('m2', 1, 's', 'S', ['S', 'L', 'E', 'R'], 'capital "S" for "Sunday"'),
          cap('m3', 2, 'l', 'L', ['L', 'S', 'A', 'E'], 'capital "L" for "Leo"'),
          wordFix('m4', 4, 'a', 'an', ['an', 'a', 'the', 'one'], 'grammar ("an eagle")'),
          endP('.', 'full stop (.) at the end')
        ]
      },
      scrambleQ('l10q4', ['river', 'shimmered', 'The', 'brightly.'], 'The river shimmered brightly.', 'Start with capital "The" and end with "brightly."!'),
      {
        id: 'l10q5',
        type: 'rewrite',
        broken: 'look a golden key is in the nest',
        displayAnswer: 'Look, a golden key is in the nest!',
        hint: 'Three mistakes: capital "L", comma after "Look,", and (!) at the end!',
        checks: [chkStartCap('Look'), chkTok('comma-look', 'Look,', 'comma after "Look" ("Look,")'), chkEnd('!')]
      },
      ddQ('l10q6', 'Why did the lanterns float into the sky', '?', '"Why" asks a mystery question—drag (?).'),
      {
        id: 'l10q7',
        type: 'rewrite',
        broken: 'did sam visit paris on tuesday',
        displayAnswer: 'Did Sam visit Paris on Tuesday?',
        hint: 'Five mistakes: "Did", "Sam", "Paris", "Tuesday", and (?)!',
        checks: [
          chkStartCap('Did'),
          chkTok('cap-sam', 'Sam', 'capital "S" for "Sam"'),
          chkTok('cap-paris', 'Paris', 'capital "P" for city "Paris"'),
          chkTok('cap-tue', 'Tuesday', 'capital "T" for "Tuesday"'),
          chkEnd('?')
        ]
      },
      {
        id: 'l10q8',
        type: 'rewrite',
        broken: 'maya and i are ready for adventure',
        displayAnswer: 'Maya and I are ready for adventure.',
        hint: 'Three mistakes: "Maya", "I", and a full stop (.) at the end!',
        checks: [chkStartCap('Maya'), chkTok('cap-i', 'I', 'capital letter for "I"'), chkEnd('.')]
      }
    ]
  },

  // =========================================================
  // WORLD 3 – GRAMMAR MASTERS (LEVELS 11–15)
  // =========================================================
  {
    id: 11,
    worldId: 3,
    name: 'Apostrophe Adventure',
    subtitle: 'Fix contractions (don’t, can’t, it’s) & possessives (Sam’s)!',
    gameplayType: 'clickSelect',
    gameplayLabel: 'Click & Select',
    iconEmoji: '✍️',
    themeColor: '#6C4EFF',
    accentColor: '#FFD166',
    mascotIntro: 'Welcome to the 3D Fantasy City! Spot missing apostrophes AND any missing capitals or endings!',
    questions: [
      {
        id: 'l11q1',
        type: 'clickSelect',
        broken: 'we cant find the silver key',
        fixedSentence: "We can't find the silver key.",
        hint: 'Three mistakes: capital "W", apostrophe in "can\'t", and full stop (.)!',
        mistakes: [
          cap('m1', 0, 'w', 'W', ['W', 'C', 'S', 'K'], 'capital "W" at the start'),
          wordFix('m2', 1, 'cant', "can't", ["can't", 'cant', "ca'nt", "cant'"], "apostrophe in \"can't\""),
          endP('.', 'full stop (.) at the end')
        ]
      },
      {
        id: 'l11q2',
        type: 'clickSelect',
        broken: 'That is sams floating book.',
        fixedSentence: "That is Sam's floating book.",
        hint: 'The book belongs to Sam—add capital S and an apostrophe: "Sam\'s"!',
        mistakes: [
          wordFix('m1', 2, 'sams', "Sam's", ["Sam's", 'Sams', "sams'", "Sam's."], "capital & apostrophe in \"Sam's\"")
        ]
      },
      {
        id: 'l11q3',
        type: 'clickSelect',
        broken: 'i dont know the secret code',
        fixedSentence: "I don't know the secret code.",
        hint: 'Three mistakes: capital "I", apostrophe in "don\'t", and full stop (.)!',
        mistakes: [
          cap('m1', 0, 'i', 'I', ['I', 'D', 'K', 'C'], 'capital "I" at the start'),
          wordFix('m2', 1, 'dont', "don't", ["don't", 'dont', "do'nt", "dont'"], "apostrophe in \"don't\""),
          endP('.', 'full stop (.) at the end')
        ]
      },
      {
        id: 'l11q4',
        type: 'clickSelect',
        broken: 'Its raining outside right now.',
        fixedSentence: "It's raining outside right now.",
        hint: '"It is raining" shortens to "It\'s" with an apostrophe!',
        mistakes: [
          wordFix('m1', 0, 'Its', "It's", ["It's", 'Its', "Its'", "I'ts"], "apostrophe in \"It's\"")
        ]
      },
      {
        id: 'l11q5',
        type: 'clickSelect',
        broken: 'im excited to visit the library',
        fixedSentence: "I'm excited to visit the library.",
        hint: 'Two mistakes: "I\'m" (capital I + apostrophe) and the full stop (.)!',
        mistakes: [
          wordFix('m1', 0, 'im', "I'm", ["I'm", "i'm", 'Im', "Im'"], "capital & apostrophe in \"I'm\""),
          endP('.', 'full stop (.) at the end')
        ]
      },
      {
        id: 'l11q6',
        type: 'clickSelect',
        broken: 'My friend nora doesnt have a clue.',
        fixedSentence: "My friend Nora doesn't have a clue.",
        hint: 'Two mistakes: capital "N" for Nora and apostrophe in "doesn\'t"!',
        mistakes: [
          cap('m1', 2, 'n', 'N', ['N', 'M', 'F', 'C'], 'capital "N" for "Nora"'),
          wordFix('m2', 3, 'doesnt', "doesn't", ["doesn't", 'doesnt', "does'nt", 'dont'], "apostrophe in \"doesn't\"")
        ]
      },
      {
        id: 'l11q7',
        type: 'clickSelect',
        broken: 'Mias backpack is full of stars.',
        fixedSentence: "Mia's backpack is full of stars.",
        hint: 'The backpack belongs to Mia—use "Mia\'s"!',
        mistakes: [
          wordFix('m1', 0, 'Mias', "Mia's", ["Mia's", 'Mias', "Mi'as", "Mias'"], "apostrophe in \"Mia's\"")
        ]
      },
      {
        id: 'l11q8',
        type: 'clickSelect',
        broken: 'they didnt open the puzzle box',
        fixedSentence: "They didn't open the puzzle box.",
        hint: 'Three mistakes: capital "T", apostrophe in "didn\'t", and full stop (.)!',
        mistakes: [
          cap('m1', 0, 't', 'T', ['T', 'D', 'O', 'P'], 'capital "T" at the start'),
          wordFix('m2', 1, 'didnt', "didn't", ["didn't", 'didnt', "did'nt", "didn'ts"], "apostrophe in \"didn't\""),
          endP('.', 'full stop (.) at the end')
        ]
      }
    ]
  },
  {
    id: 12,
    worldId: 3,
    name: 'Comma Challenge',
    subtitle: 'Place commas after greetings, list items & introductory words!',
    gameplayType: 'clickSelect',
    gameplayLabel: 'Comma Fix',
    iconEmoji: '📝',
    themeColor: '#0284C7',
    accentColor: '#FFD166',
    mascotIntro: 'Commas help sentences breathe! Fix EVERY missing comma, capital letter, and ending mark!',
    questions: [
      {
        id: 'l12q1',
        type: 'clickSelect',
        broken: 'Yes I love reading mystery stories.',
        fixedSentence: 'Yes, I love reading mystery stories.',
        hint: 'Put a comma right after "Yes" -> "Yes,"!',
        mistakes: [wordFix('m1', 0, 'Yes', 'Yes,', ['Yes,', 'Yes', 'Yes.', 'Yes!'], 'comma after "Yes"')]
      },
      {
        id: 'l12q2',
        type: 'clickSelect',
        broken: 'wait i dropped my notebook',
        fixedSentence: 'Wait, I dropped my notebook.',
        hint: 'Four mistakes: "Wait," (capital + comma), capital "I", and full stop (.)!',
        mistakes: [
          wordFix('m1', 0, 'wait', 'Wait,', ['Wait,', 'Wait', 'wait,', 'Wait.'], 'capital & comma in "Wait,"'),
          cap('m2', 1, 'i', 'I', ['I', 'W', 'D', 'N'], 'capital letter for "I"'),
          endP('.', 'full stop (.) at the end')
        ]
      },
      {
        id: 'l12q3',
        type: 'clickSelect',
        broken: 'We bought apples bananas and pears.',
        fixedSentence: 'We bought apples, bananas, and pears.',
        hint: 'Separate list items with commas: "apples," and "bananas,"!',
        mistakes: [
          wordFix('m1', 2, 'apples', 'apples,', ['apples,', 'apples', 'apples.', 'Apples,'], 'comma after "apples"'),
          wordFix('m2', 3, 'bananas', 'bananas,', ['bananas,', 'bananas', 'bananas.', 'Bananas,'], 'comma after "bananas"')
        ]
      },
      {
        id: 'l12q4',
        type: 'clickSelect',
        broken: 'Well let us check the next clue.',
        fixedSentence: 'Well, let us check the next clue.',
        hint: 'Add a comma after the opening word "Well"!',
        mistakes: [wordFix('m1', 0, 'Well', 'Well,', ['Well,', 'Well', 'Well.', 'Well?'], 'comma after "Well"')]
      },
      {
        id: 'l12q5',
        type: 'clickSelect',
        broken: 'on monday we visited the planetarium',
        fixedSentence: 'On Monday, we visited the planetarium.',
        hint: 'Four mistakes: "On", "Monday," (capital + comma), and full stop (.)!',
        mistakes: [
          cap('m1', 0, 'o', 'O', ['O', 'M', 'W', 'P'], 'capital "O" at the start'),
          wordFix('m2', 1, 'monday', 'Monday,', ['Monday,', 'Monday', 'monday,', 'Monday.'], 'capital & comma in "Monday,"'),
          endP('.', 'full stop (.) at the end')
        ]
      },
      {
        id: 'l12q6',
        type: 'clickSelect',
        broken: 'No I have not seen that key.',
        fixedSentence: 'No, I have not seen that key.',
        hint: 'Add a comma right after "No"!',
        mistakes: [wordFix('m1', 0, 'No', 'No,', ['No,', 'No', 'No.', 'No!'], 'comma after "No"')]
      },
      {
        id: 'l12q7',
        type: 'clickSelect',
        broken: 'I packed pens pencils and paper.',
        fixedSentence: 'I packed pens, pencils, and paper.',
        hint: 'Put commas after "pens," and "pencils," in the list!',
        mistakes: [
          wordFix('m1', 2, 'pens', 'pens,', ['pens,', 'pens', 'pens.', 'Pens,'], 'comma after "pens"'),
          wordFix('m2', 3, 'pencils', 'pencils,', ['pencils,', 'pencils', 'pencils.', 'Pencils,'], 'comma after "pencils"')
        ]
      },
      {
        id: 'l12q8',
        type: 'clickSelect',
        broken: 'hello detective pip',
        fixedSentence: 'Hello, Detective Pip!',
        hint: 'Four mistakes: "Hello,", capital "Detective", capital "Pip", and (!) at the end!',
        mistakes: [
          wordFix('m1', 0, 'hello', 'Hello,', ['Hello,', 'Hello', 'hello,', 'Hello.'], 'capital & comma in "Hello,"'),
          cap('m2', 1, 'd', 'D', ['D', 'H', 'P', 'A'], 'capital "D" for "Detective"'),
          cap('m3', 2, 'p', 'P', ['P', 'D', 'H', 'E'], 'capital "P" for "Pip"'),
          endP('!', 'exclamation mark (!) at the end')
        ]
      }
    ]
  },
  {
    id: 13,
    worldId: 3,
    name: 'Sentence Builder',
    subtitle: 'Build longer Fantasy City sentences from jumbled word tiles!',
    gameplayType: 'scramble',
    gameplayLabel: 'Sentence Builder',
    iconEmoji: '🧱',
    themeColor: '#7C3AED',
    accentColor: '#38BDF8',
    mascotIntro: 'Tap the jumbled words in order to construct clear, proper Fantasy City sentences!',
    questions: [
      scrambleQ('l13q1', ['books', 'Floating', 'above', 'glide', 'us.'], 'Floating books glide above us.', 'Capital "Floating" goes first, "us." goes last!'),
      scrambleQ('l13q2', ['Sam', 'and', 'I', 'books.', 'read'], 'Sam and I read books.', '"Sam and I" is the subject!'),
      scrambleQ('l13q3', ['library', 'does', 'open?', 'When', 'the'], 'When does the library open?', 'Question word "When" starts the sentence!'),
      scrambleQ('l13q4', ['Yes,', 'solved', 'puzzle!', 'the', 'we'], 'Yes, we solved the puzzle!', 'Introductory "Yes," comes first!'),
      scrambleQ('l13q5', ['lights', 'Purple', 'city', 'shine', 'tonight.'], 'Purple city lights shine tonight.', 'Start with "Purple city lights..."!'),
      scrambleQ('l13q6', ['Mia', 'to', 'went', 'London', 'today.'], 'Mia went to London today.', 'Who went? "Mia went to..."'),
      scrambleQ('l13q7', ['are', 'those', 'glowing?', 'cubes', 'Why'], 'Why are those cubes glowing?', 'Start with "Why are..."!'),
      scrambleQ('l13q8', ['magic', 'What', 'a', 'city!', 'wonderful'], 'What a wonderful magic city!', 'Exclamation starts with "What a..."!')
    ]
  },
  {
    id: 14,
    worldId: 3,
    name: 'Mixed Grammar Mystery',
    subtitle: 'Switch between all detective tools across 8 Fantasy City clues!',
    gameplayType: 'mixed',
    gameplayLabel: 'Mixed Mystery',
    iconEmoji: '🔮',
    themeColor: '#8B5CF6',
    accentColor: '#FF85A1',
    mascotIntro: 'Mixed Grammar Mystery! Use every skill—click, drag, choose, scramble, and rewrite!',
    questions: [
      {
        id: 'l14q1',
        type: 'clickSelect',
        broken: 'she doesnt like loud thunder',
        fixedSentence: "She doesn't like loud thunder.",
        hint: 'Three mistakes: capital "S", apostrophe in "doesn\'t", and full stop (.)!',
        mistakes: [
          cap('m1', 0, 's', 'S', ['S', 'D', 'L', 'T'], 'capital "S" at the start'),
          wordFix('m2', 1, 'doesnt', "doesn't", ["doesn't", 'doesnt', "does'nt", 'dont'], "apostrophe in \"doesn't\""),
          endP('.', 'full stop (.) at the end')
        ]
      },
      mcQ('l14q2', 'Amazing, the books are floating in the air', '!', '"Amazing" shows big surprise—pick (!)!'),
      ddQ('l14q3', 'Which staircase leads to the sky library', '?', '"Which staircase..." asks a question—drag (?).'),
      scrambleQ('l14q4', ['blue', 'sky', 'sparkles', 'The', 'brightly.'], 'The blue sky sparkles brightly.', 'Start with capital "The"!'),
      {
        id: 'l14q5',
        type: 'rewrite',
        broken: 'did sam find the purple crystal',
        displayAnswer: 'Did Sam find the purple crystal?',
        hint: 'Three mistakes: "Did", name "Sam", and (?)!',
        checks: [chkStartCap('Did'), chkTok('cap-sam', 'Sam', 'capital "S" for "Sam"'), chkEnd('?')]
      },
      {
        id: 'l14q6',
        type: 'clickSelect',
        broken: 'we saw a elephant and a giraffe',
        fixedSentence: 'We saw an elephant and a giraffe.',
        hint: 'Three mistakes: capital "W", grammar "an elephant", and a full stop (.)!',
        mistakes: [
          cap('m1', 0, 'w', 'W', ['W', 'E', 'G', 'S'], 'capital "W" at the start'),
          wordFix('m2', 2, 'a', 'an', ['an', 'a', 'the', 'one'], 'article grammar ("an elephant")'),
          endP('.', 'full stop (.) at the end')
        ]
      },
      {
        id: 'l14q7',
        type: 'rewrite',
        broken: 'wow that magic trick was amazing',
        displayAnswer: 'Wow, that magic trick was amazing!',
        hint: 'Three mistakes: "Wow", comma after "Wow,", and (!)!',
        checks: [chkStartCap('Wow'), chkTok('c-wow', 'Wow,', 'comma after "Wow" ("Wow,")'), chkEnd('!')]
      },
      {
        id: 'l14q8',
        type: 'rewrite',
        broken: 'leo and i love starry nights',
        displayAnswer: 'Leo and I love starry nights.',
        hint: 'Three mistakes: "Leo", "I", and full stop (.)!',
        checks: [chkStartCap('Leo'), chkTok('cap-i', 'I', 'capital letter for "I"'), chkEnd('.')]
      }
    ]
  },
  {
    id: 15,
    worldId: 3,
    isBoss: true,
    name: 'Advanced Sentence Correction',
    subtitle: 'WORLD 3 BOSS: Rewrite all 8 multi-error sentences flawlessly!',
    gameplayType: 'rewrite',
    gameplayLabel: 'Boss Rewrite',
    iconEmoji: '🪄',
    themeColor: '#5B4BFF',
    accentColor: '#FFD166',
    mascotIntro: 'World 3 Boss! Rewrite every scroll cleanly—catch capitals, commas, apostrophes, grammar, and punctuation!',
    questions: [
      {
        id: 'l15q1',
        type: 'rewrite',
        broken: 'what a beautiful flower',
        displayAnswer: 'What a beautiful flower!',
        hint: 'Two mistakes: capital "W" and exclamation mark (!)!',
        checks: [chkStartCap('What'), chkEnd('!')]
      },
      {
        id: 'l15q2',
        type: 'rewrite',
        broken: 'do you like chocolate ice cream',
        displayAnswer: 'Do you like chocolate ice cream?',
        hint: 'Two mistakes: capital "D" and question mark (?)!',
        checks: [chkStartCap('Do'), chkEnd('?')]
      },
      {
        id: 'l15q3',
        type: 'rewrite',
        broken: 'on sunday mia baked berry tarts',
        displayAnswer: 'On Sunday, Mia baked berry tarts.',
        hint: 'Five mistakes: "On", "Sunday,", comma after Sunday, "Mia", and (.)!',
        checks: [
          chkStartCap('On'),
          chkTok('c-sun', 'Sunday,', 'capital "S" and comma in "Sunday,"'),
          chkTok('c-mia', 'Mia', 'capital "M" for "Mia"'),
          chkEnd('.')
        ]
      },
      {
        id: 'l15q4',
        type: 'rewrite',
        broken: 'i dont see a apple in the basket',
        displayAnswer: "I don't see an apple in the basket.",
        hint: 'Four mistakes: "I", apostrophe in "don\'t", grammar "an apple", and (.)!',
        checks: [
          chkStartCap('I'),
          chkTok('ap-dont', "don't", 'apostrophe in "don\'t"'),
          chkTok('gr-an', 'an', 'grammar ("an apple")'),
          chkEnd('.')
        ]
      },
      {
        id: 'l15q5',
        type: 'rewrite',
        broken: 'she are reading a book about india',
        displayAnswer: 'She is reading a book about India.',
        hint: 'Four mistakes: "She", grammar "is", country "India", and (.)!',
        checks: [
          chkStartCap('She'),
          chkTok('gr-is', 'is', 'verb grammar ("She is")'),
          chkTok('c-ind', 'India', 'capital "I" for country "India"'),
          chkEnd('.')
        ]
      },
      {
        id: 'l15q6',
        type: 'rewrite',
        broken: 'where is detective pip hiding',
        displayAnswer: 'Where is Detective Pip hiding?',
        hint: 'Four mistakes: "Where", "Detective", "Pip", and (?)!',
        checks: [
          chkStartCap('Where'),
          chkTok('c-det', 'Detective', 'capital "D" for "Detective"'),
          chkTok('c-pip', 'Pip', 'capital "P" for "Pip"'),
          chkEnd('?')
        ]
      },
      {
        id: 'l15q7',
        type: 'rewrite',
        broken: 'yes i can solve this riddle',
        displayAnswer: 'Yes, I can solve this riddle.',
        hint: 'Four mistakes: "Yes", comma after "Yes,", capital "I", and (.)!',
        checks: [
          chkStartCap('Yes'),
          chkTok('c-yes', 'Yes,', 'comma after "Yes" ("Yes,")'),
          chkTok('c-i', 'I', 'capital letter for "I"'),
          chkEnd('.')
        ]
      },
      {
        id: 'l15q8',
        type: 'rewrite',
        broken: 'toms puppy cant reach the shelf',
        displayAnswer: "Tom's puppy can't reach the shelf.",
        hint: 'Four mistakes: "Tom\'s" (capital + apostrophe), "can\'t", and (.)!',
        checks: [
          chkStartCap("Tom's"),
          chkTok('ap-toms', "Tom's", 'apostrophe in "Tom\'s"'),
          chkTok('ap-cant', "can't", 'apostrophe in "can\'t"'),
          chkEnd('.')
        ]
      }
    ]
  },

  // =========================================================
  // WORLD 4 – ULTIMATE DETECTIVES (LEVELS 16–20)
  // =========================================================
  {
    id: 16,
    worldId: 4,
    name: 'Tricky Capitalisation',
    subtitle: 'Catch capitals in titles, countries, holidays, languages & "I"!',
    gameplayType: 'clickSelect',
    gameplayLabel: 'Click & Select',
    iconEmoji: '👑',
    themeColor: '#6C4EFF',
    accentColor: '#FFD166',
    mascotIntro: 'Welcome to Detective Castle! Look sharp for tricky proper nouns—holidays, titles, countries, and languages!',
    questions: [
      {
        id: 'l16q1',
        type: 'clickSelect',
        broken: 'Queen ruby wore a starry crown.',
        fixedSentence: 'Queen Ruby wore a starry crown.',
        hint: 'Ruby is the Queen’s name—give it a capital R!',
        mistakes: [cap('m1', 1, 'r', 'R', ['R', 'Q', 'S', 'C'], 'capital letter for "Ruby"')]
      },
      {
        id: 'l16q2',
        type: 'clickSelect',
        broken: 'our parade marched through paris today',
        fixedSentence: 'Our parade marched through Paris today.',
        hint: 'Three mistakes: "Our", city "Paris", and full stop (.)!',
        mistakes: [
          cap('m1', 0, 'o', 'O', ['O', 'M', 'T', 'C'], 'capital "O" at the start'),
          cap('m2', 4, 'p', 'P', ['P', 'O', 'M', 'T'], 'capital "P" for city "Paris"'),
          endP('.', 'full stop (.) at the end')
        ]
      },
      {
        id: 'l16q3',
        type: 'clickSelect',
        broken: 'Next tuesday, dr. lee visits japan.',
        fixedSentence: 'Next Tuesday, Dr. Lee visits Japan.',
        hint: 'Four capitals here: "Tuesday", title "Dr.", name "Lee", and country "Japan"!',
        mistakes: [
          cap('m1', 1, 't', 'T', ['T', 'N', 'V', 'J'], 'capital "T" for "Tuesday"'),
          cap('m2', 2, 'd', 'D', ['D', 'L', 'T', 'J'], 'capital "D" for title "Dr."'),
          cap('m3', 3, 'l', 'L', ['L', 'D', 'V', 'J'], 'capital "L" for "Lee"'),
          cap('m4', 5, 'j', 'J', ['J', 'L', 'T', 'D'], 'capital "J" for country "Japan"')
        ]
      },
      {
        id: 'l16q4',
        type: 'clickSelect',
        broken: 'We celebrate diwali in october.',
        fixedSentence: 'We celebrate Diwali in October.',
        hint: 'Both the festival "Diwali" and month "October" need capitals!',
        mistakes: [
          cap('m1', 2, 'd', 'D', ['D', 'W', 'C', 'O'], 'capital "D" for festival "Diwali"'),
          cap('m2', 4, 'o', 'O', ['O', 'D', 'W', 'I'], 'capital "O" for month "October"')
        ]
      },
      {
        id: 'l16q5',
        type: 'clickSelect',
        broken: 'the knight and i speak english',
        fixedSentence: 'The knight and I speak English.',
        hint: 'Four mistakes: "The", "I", language "English", and full stop (.)!',
        mistakes: [
          cap('m1', 0, 't', 'T', ['T', 'K', 'S', 'E'], 'capital "T" at the start'),
          cap('m2', 3, 'i', 'I', ['I', 'T', 'K', 'E'], 'capital letter for "I"'),
          cap('m3', 5, 'e', 'E', ['E', 'I', 'T', 'S'], 'capital "E" for language "English"'),
          endP('.', 'full stop (.) at the end')
        ]
      },
      {
        id: 'l16q6',
        type: 'clickSelect',
        broken: 'during winter, snowflakes dance outside',
        fixedSentence: 'During winter, snowflakes dance outside.',
        hint: 'Two mistakes: "During" at the start and full stop (.) at the end!',
        mistakes: [cap('m1', 0, 'd', 'D', ['D', 'W', 'S', 'O'], 'capital "D" at the start'), endP('.', 'full stop (.) at the end')]
      },
      {
        id: 'l16q7',
        type: 'clickSelect',
        broken: 'uncle ben sailed across the pacific.',
        fixedSentence: 'Uncle Ben sailed across the Pacific.',
        hint: 'Three capitals: "Uncle", "Ben", and ocean name "Pacific"!',
        mistakes: [
          cap('m1', 0, 'u', 'U', ['U', 'B', 'P', 'S'], 'capital "U" at the start'),
          cap('m2', 1, 'b', 'B', ['B', 'U', 'P', 'A'], 'capital "B" for "Ben"'),
          cap('m3', 5, 'p', 'P', ['P', 'U', 'B', 'S'], 'capital "P" for "Pacific"')
        ]
      },
      {
        id: 'l16q8',
        type: 'clickSelect',
        broken: 'We saw mount everest in nepal.',
        fixedSentence: 'We saw Mount Everest in Nepal.',
        hint: 'Three capitals for places: "Mount", "Everest", and country "Nepal"!',
        mistakes: [
          cap('m1', 2, 'm', 'M', ['M', 'E', 'N', 'W'], 'capital "M" for "Mount"'),
          cap('m2', 3, 'e', 'E', ['E', 'M', 'N', 'I'], 'capital "E" for "Everest"'),
          cap('m3', 5, 'n', 'N', ['N', 'M', 'E', 'W'], 'capital "N" for country "Nepal"')
        ]
      }
    ]
  },
  {
    id: 17,
    worldId: 4,
    name: 'Punctuation Puzzle',
    subtitle: 'Crack tricky royal castle clues by dragging the right mark!',
    gameplayType: 'dragDrop',
    gameplayLabel: 'Drag & Drop',
    iconEmoji: '💎',
    themeColor: '#EC4899',
    accentColor: '#FFD166',
    mascotIntro: 'Every treasure chest needs the exact right punctuation gem (. ? or !) to unlock!',
    questions: [
      ddQ('l17q1', 'What a dazzling diamond necklace that is', '!', '"What a dazzling..." shows big wonder—drag (!)!'),
      ddQ('l17q2', 'The silver telescope points at Mars', '.', 'A cool castle astronomy fact ends with (.).'),
      ddQ('l17q3', 'Have you seen the sleeping castle cat', '?', '"Have you seen..." asks a question—drag (?).'),
      ddQ('l17q4', 'Bravo, you solved the royal lock', '!', '"Bravo" is a joyful cheer—drag (!)!'),
      ddQ('l17q5', 'Could a friendly wizard live upstairs', '?', '"Could..." asks if something is true—use (?).'),
      ddQ('l17q6', 'Starlight sparkles gently on the castle roof', '.', 'A calm poetic sentence ends with (.).'),
      ddQ('l17q7', 'When does the midnight clock chime', '?', '"When" asks for a time—drag (?).'),
      ddQ('l17q8', 'Hurray, our lanterns lit the whole hall', '!', '"Hurray" is a celebration—drag (!)!')
    ]
  },
  {
    id: 18,
    worldId: 4,
    name: 'Find All Mistakes',
    subtitle: 'Eagle-eye mode: spot 3 to 5 mistakes hidden inside every sentence!',
    gameplayType: 'clickSelect',
    gameplayLabel: 'Find All Mistakes',
    iconEmoji: '🦅',
    themeColor: '#F59E0B',
    accentColor: '#38BDF8',
    mascotIntro: 'Find All Mistakes! Every sentence here hides 3 to 5 errors—spot every single one!',
    questions: [
      {
        id: 'l18q1',
        type: 'clickSelect',
        broken: 'my cousin tara lives in mumbai',
        fixedSentence: 'My cousin Tara lives in Mumbai.',
        hint: 'Four mistakes: "My", "Tara", city "Mumbai", and full stop (.)!',
        mistakes: [
          cap('m1', 0, 'm', 'M', ['M', 'T', 'C', 'L'], 'capital "M" at the start'),
          cap('m2', 2, 't', 'T', ['T', 'M', 'C', 'L'], 'capital "T" for "Tara"'),
          cap('m3', 5, 'm', 'M', ['M', 'T', 'I', 'C'], 'capital "M" for city "Mumbai"'),
          endP('.', 'full stop (.) at the end')
        ]
      },
      {
        id: 'l18q2',
        type: 'clickSelect',
        broken: 'wait i cant find my pen',
        fixedSentence: "Wait, I can't find my pen.",
        hint: 'Four mistakes: "Wait,", capital "I", apostrophe in "can\'t", and full stop (.)!',
        mistakes: [
          wordFix('m1', 0, 'wait', 'Wait,', ['Wait,', 'Wait', 'wait,', 'Wait.'], 'capital & comma in "Wait,"'),
          cap('m2', 1, 'i', 'I', ['I', 'W', 'F', 'P'], 'capital letter for "I"'),
          wordFix('m3', 2, 'cant', "can't", ["can't", 'cant', "ca'nt", "cant'"], "apostrophe in \"can't\""),
          endP('.', 'full stop (.) at the end')
        ]
      },
      {
        id: 'l18q3',
        type: 'clickSelect',
        broken: 'she have a orange kite',
        fixedSentence: 'She has an orange kite.',
        hint: 'Four mistakes: "She", "has", "an orange", and full stop (.)!',
        mistakes: [
          cap('m1', 0, 's', 'S', ['S', 'H', 'O', 'K'], 'capital "S" at the start'),
          wordFix('m2', 1, 'have', 'has', ['has', 'have', 'are', 'is'], 'verb grammar ("She has")'),
          wordFix('m3', 2, 'a', 'an', ['an', 'a', 'the', 'one'], 'article grammar ("an orange")'),
          endP('.', 'full stop (.) at the end')
        ]
      },
      {
        id: 'l18q4',
        type: 'clickSelect',
        broken: 'on friday ali visited delhi',
        fixedSentence: 'On Friday, Ali visited Delhi.',
        hint: 'Five mistakes: "On", "Friday,", "Ali", city "Delhi", and full stop (.)!',
        mistakes: [
          cap('m1', 0, 'o', 'O', ['O', 'F', 'A', 'D'], 'capital "O" at the start'),
          wordFix('m2', 1, 'friday', 'Friday,', ['Friday,', 'Friday', 'friday,', 'Friday.'], 'capital & comma in "Friday,"'),
          cap('m3', 2, 'a', 'A', ['A', 'O', 'F', 'D'], 'capital "A" for "Ali"'),
          cap('m4', 4, 'd', 'D', ['D', 'A', 'F', 'O'], 'capital "D" for city "Delhi"'),
          endP('.', 'full stop (.) at the end')
        ]
      },
      {
        id: 'l18q5',
        type: 'clickSelect',
        broken: 'they was eating grapes pears and plums',
        fixedSentence: 'They were eating grapes, pears, and plums.',
        hint: 'Five mistakes: "They", "were", commas after "grapes," and "pears,", and full stop (.)!',
        mistakes: [
          cap('m1', 0, 't', 'T', ['T', 'W', 'G', 'P'], 'capital "T" at the start'),
          wordFix('m2', 1, 'was', 'were', ['were', 'was', 'is', 'am'], 'verb grammar ("They were")'),
          wordFix('m3', 3, 'grapes', 'grapes,', ['grapes,', 'grapes', 'grapes.', 'Grapes,'], 'comma after "grapes"'),
          wordFix('m4', 4, 'pears', 'pears,', ['pears,', 'pears', 'pears.', 'Pears,'], 'comma after "pears"'),
          endP('.', 'full stop (.) at the end')
        ]
      },
      {
        id: 'l18q6',
        type: 'clickSelect',
        broken: 'hooray sam and i won',
        fixedSentence: 'Hooray, Sam and I won!',
        hint: 'Five mistakes: "Hooray,", "Sam", "I", and exclamation mark (!)!',
        mistakes: [
          wordFix('m1', 0, 'hooray', 'Hooray,', ['Hooray,', 'Hooray', 'hooray,', 'Hooray!'], 'capital & comma in "Hooray,"'),
          cap('m2', 1, 's', 'S', ['S', 'H', 'W', 'A'], 'capital "S" for "Sam"'),
          cap('m3', 3, 'i', 'I', ['I', 'S', 'H', 'W'], 'capital letter for "I"'),
          endP('!', 'exclamation mark (!) at the end')
        ]
      },
      {
        id: 'l18q7',
        type: 'clickSelect',
        broken: 'my friend nora doesnt know the riddle',
        fixedSentence: "My friend Nora doesn't know the riddle.",
        hint: 'Four mistakes: "My", "Nora", apostrophe in "doesn\'t", and full stop (.)!',
        mistakes: [
          cap('m1', 0, 'm', 'M', ['M', 'F', 'N', 'R'], 'capital "M" at the start'),
          cap('m2', 2, 'n', 'N', ['N', 'M', 'C', 'R'], 'capital "N" for "Nora"'),
          wordFix('m3', 3, 'doesnt', "doesn't", ["doesn't", 'doesnt', "does'nt", 'dont'], "apostrophe in \"doesn't\""),
          endP('.', 'full stop (.) at the end')
        ]
      },
      {
        id: 'l18q8',
        type: 'clickSelect',
        broken: 'yes ben and i live in chennai',
        fixedSentence: 'Yes, Ben and I live in Chennai.',
        hint: 'Five mistakes: "Yes,", "Ben", "I", city "Chennai", and full stop (.)!',
        mistakes: [
          wordFix('m1', 0, 'yes', 'Yes,', ['Yes,', 'Yes', 'yes,', 'Yes.'], 'capital & comma in "Yes,"'),
          cap('m2', 1, 'b', 'B', ['B', 'Y', 'C', 'L'], 'capital "B" for "Ben"'),
          cap('m3', 3, 'i', 'I', ['I', 'B', 'Y', 'C'], 'capital letter for "I"'),
          cap('m4', 6, 'c', 'C', ['C', 'B', 'I', 'Y'], 'capital "C" for city "Chennai"'),
          endP('.', 'full stop (.) at the end')
        ]
      }
    ]
  },
  {
    id: 19,
    worldId: 4,
    name: 'Ultimate Sentence Challenge',
    subtitle: 'Type the complete corrected sentence—fix EVERY single error!',
    gameplayType: 'rewrite',
    gameplayLabel: 'Ultimate Rewrite',
    iconEmoji: '⚡',
    themeColor: '#7C3AED',
    accentColor: '#FFD166',
    mascotIntro: 'Level 19! Type out each fixed sentence cleanly—no mistake gets past a Master Detective!',
    questions: [
      {
        id: 'l19q1',
        type: 'rewrite',
        broken: 'did the clever fox hide the crown',
        displayAnswer: 'Did the clever fox hide the crown?',
        hint: 'Two mistakes: capital "D" and question mark (?)!',
        checks: [chkStartCap('Did'), chkEnd('?')]
      },
      {
        id: 'l19q2',
        type: 'rewrite',
        broken: 'hurray we cracked the secret code',
        displayAnswer: 'Hurray, we cracked the secret code!',
        hint: 'Three mistakes: "Hurray", comma after "Hurray,", and (!)!',
        checks: [chkStartCap('Hurray'), chkTok('c-hur', 'Hurray,', 'comma after "Hurray" ("Hurray,")'), chkEnd('!')]
      },
      {
        id: 'l19q3',
        type: 'rewrite',
        broken: 'my uncle lives in pune',
        displayAnswer: 'My uncle lives in Pune.',
        hint: 'Three mistakes: "My", city "Pune", and full stop (.)!',
        checks: [chkStartCap('My'), chkTok('c-pune', 'Pune', 'capital "P" for city "Pune"'), chkEnd('.')]
      },
      {
        id: 'l19q4',
        type: 'rewrite',
        broken: 'it is riyas birthday on saturday',
        displayAnswer: "It is Riya's birthday on Saturday.",
        hint: 'Four mistakes: "It", "Riya\'s" (capital + apostrophe), "Saturday", and (.)!',
        checks: [
          chkStartCap('It'),
          chkTok('ap-riya', "Riya's", 'capital & apostrophe in "Riya\'s"'),
          chkTok('c-sat', 'Saturday', 'capital "S" for "Saturday"'),
          chkEnd('.')
        ]
      },
      {
        id: 'l19q5',
        type: 'rewrite',
        broken: 'can emma and i visit jaipur',
        displayAnswer: 'Can Emma and I visit Jaipur?',
        hint: 'Five mistakes: "Can", "Emma", "I", city "Jaipur", and (?)!',
        checks: [
          chkStartCap('Can'),
          chkTok('c-emma', 'Emma', 'capital "E" for "Emma"'),
          chkTok('c-i', 'I', 'capital letter for "I"'),
          chkTok('c-jai', 'Jaipur', 'capital "J" for city "Jaipur"'),
          chkEnd('?')
        ]
      },
      {
        id: 'l19q6',
        type: 'rewrite',
        broken: 'well he dont like a sour lemon',
        displayAnswer: "Well, he doesn't like a sour lemon.",
        hint: 'Four mistakes: "Well", comma after "Well,", grammar "doesn\'t", and (.)!',
        checks: [
          chkStartCap('Well'),
          chkTok('c-well', 'Well,', 'comma after "Well" ("Well,")'),
          chkTok('gr-doesnt', "doesn't", 'grammar & apostrophe ("he doesn\'t")'),
          chkEnd('.')
        ]
      },
      {
        id: 'l19q7',
        type: 'rewrite',
        broken: 'they are buying eggs milk and bread',
        displayAnswer: 'They are buying eggs, milk, and bread.',
        hint: 'Four mistakes: "They", commas after "eggs," and "milk,", and (.)!',
        checks: [
          chkStartCap('They'),
          chkTok('c-eggs', 'eggs,', 'comma after "eggs"'),
          chkTok('c-milk', 'milk,', 'comma after "milk"'),
          chkEnd('.')
        ]
      },
      {
        id: 'l19q8',
        type: 'rewrite',
        broken: 'oh no the treasure chest is empty',
        displayAnswer: 'Oh no, the treasure chest is empty!',
        hint: 'Three mistakes: "Oh", comma after "Oh no,", and (!)!',
        checks: [chkStartCap('Oh'), chkTok('c-no', 'no,', 'comma after "Oh no" ("Oh no,")'), chkEnd('!')]
      }
    ]
  },
  {
    id: 20,
    worldId: 4,
    isBoss: true,
    isFinalBoss: true,
    name: 'GRAND SENTENCE DETECTIVE CHALLENGE',
    subtitle: 'FINAL BOSS: 10 grand cases across EVERY gameplay style to win the Golden Trophy!',
    gameplayType: 'mixed',
    gameplayLabel: 'Grand Challenge',
    iconEmoji: '🏆',
    themeColor: '#FF5E7E',
    accentColor: '#FFD166',
    mascotIntro: 'THIS IS IT—Level 20, the GRAND SENTENCE DETECTIVE CHALLENGE! Solve all 10 cases to earn the Grand Trophy!',
    questions: [
      {
        id: 'l20q1',
        type: 'clickSelect',
        broken: 'the golden key opened the secret vault',
        fixedSentence: 'The golden key opened the secret vault.',
        hint: 'Case #1 has 2 mistakes: capital "T" and full stop (.)!',
        mistakes: [cap('m1', 0, 't', 'T', ['T', 'G', 'K', 'V'], 'capital "T" at the start'), endP('.', 'full stop (.) at the end')]
      },
      mcQ('l20q2', 'Who left sparkling footprints on the rug', '?', 'Case #2: "Who" is a detective question word!'),
      ddQ('l20q3', 'Detective Pip found a glowing clue', '.', 'Case #3: Drag the full stop (.) to finish this report.'),
      scrambleQ('l20q4', ['crown', 'shines', 'The', 'castle.', 'in', 'the'], 'The crown shines in the castle.', 'Case #4: Start with "The crown..."!'),
      {
        id: 'l20q5',
        type: 'clickSelect',
        broken: 'on wednesday we unlocked the library',
        fixedSentence: 'On Wednesday, we unlocked the library.',
        hint: 'Case #5 has 4 mistakes: "On", "Wednesday," (capital + comma), and full stop (.)!',
        mistakes: [
          cap('m1', 0, 'o', 'O', ['O', 'W', 'L', 'U'], 'capital "O" at the start'),
          wordFix('m2', 1, 'wednesday', 'Wednesday,', ['Wednesday,', 'Wednesday', 'wednesday,', 'Wednesday.'], 'capital & comma in "Wednesday,"'),
          endP('.', 'full stop (.) at the end')
        ]
      },
      mcQ('l20q6', 'Look, the royal treasure chest is open', '!', 'Case #6: What an exciting discovery—pick (!)!'),
      {
        id: 'l20q7',
        type: 'clickSelect',
        broken: 'i cant wait to see an elephant in goa',
        fixedSentence: "I can't wait to see an elephant in Goa.",
        hint: 'Case #7 has 4 mistakes: "I", "can\'t", city/state "Goa", and full stop (.)!',
        mistakes: [
          cap('m1', 0, 'i', 'I', ['I', 'C', 'W', 'G'], 'capital "I" at the start'),
          wordFix('m2', 1, 'cant', "can't", ["can't", 'cant', "ca'nt", "cant'"], "apostrophe in \"can't\""),
          cap('m3', 8, 'g', 'G', ['G', 'E', 'I', 'W'], 'capital "G" for "Goa"'),
          endP('.', 'full stop (.) at the end')
        ]
      },
      ddQ('l20q8', 'Why did the castle clock stop at midnight', '?', 'Case #8: It asks "Why..."—drag (?)!'),
      scrambleQ('l20q9', ['solved', 'riddle!', 'clever', 'the', 'detective', 'The'], 'The clever detective solved the riddle!', 'Case #9: Start with "The clever detective..."!'),
      {
        id: 'l20q10',
        type: 'rewrite',
        broken: 'hooray emma and i solved every mystery',
        displayAnswer: 'Hooray, Emma and I solved every mystery!',
        hint: 'Final Case #10 has 5 mistakes: "Hooray", comma after "Hooray,", "Emma", "I", and (!)!',
        checks: [
          chkStartCap('Hooray'),
          chkTok('c-hooray', 'Hooray,', 'comma after "Hooray" ("Hooray,")'),
          chkTok('c-emma', 'Emma', 'capital "E" for "Emma"'),
          chkTok('c-i', 'I', 'capital letter for "I"'),
          chkEnd('!')
        ]
      }
    ]
  }
];

export function getLevelById(id) {
  return LEVELS.find((lvl) => lvl.id === Number(id));
}

export function getWorldById(id) {
  return WORLDS.find((w) => w.id === Number(id));
}

export function getWorldForLevel(levelId) {
  const lvl = getLevelById(levelId);
  return lvl ? getWorldById(lvl.worldId) : WORLDS[0];
}
