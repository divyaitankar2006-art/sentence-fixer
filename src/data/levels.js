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
    name: 'Beginner Detective Village',
    shortName: 'Beginner World',
    tagline: 'Sunny streets, cozy cottages & first sentence clues!',
    levelRange: [1, 5],
    accentColor: '#FF8C42',
    secondaryColor: '#FFD166',
    bgGradient: 'linear-gradient(180deg, #BCEBFF 0%, #FFF3C4 60%, #D9F99D 100%)',
    badgeEmoji: '🏡'
  },
  {
    id: 2,
    slug: 'forest',
    name: 'Mystery Adventure Forest',
    shortName: 'Adventure World',
    tagline: 'Glowing trails, fireflies & hidden punctuation puzzles!',
    levelRange: [6, 10],
    accentColor: '#10B981',
    secondaryColor: '#34D399',
    bgGradient: 'linear-gradient(180deg, #B9FBC0 0%, #98F5E1 52%, #72EFDD 100%)',
    badgeEmoji: '🌲'
  },
  {
    id: 3,
    slug: 'castle',
    name: 'Master Detective Castle',
    shortName: 'Master World',
    tagline: 'Golden stars, treasure chests & the Grand Mystery!',
    levelRange: [11, 15],
    accentColor: '#6C4EFF',
    secondaryColor: '#FFD166',
    bgGradient: 'linear-gradient(180deg, #2D1E6B 0%, #4C35B5 55%, #7B61FF 100%)',
    badgeEmoji: '🏰',
    isDark: true
  }
];

// Clean helper constructors for multi-mistake validation
function capMistake(id, wordIndex, wrongChar, correctChar, options, hintLabel) {
  return {
    id,
    kind: 'capLetter',
    wordIndex,
    wrongChar,
    correctChar,
    options,
    hintLabel
  };
}

function wordMistake(id, wordIndex, wrongText, fixedText, options, hintLabel) {
  return {
    id,
    kind: 'wordFix',
    wordIndex,
    wrongText,
    fixedText,
    options,
    hintLabel
  };
}

function endPunctMistake(correctPunctuation, hintLabel) {
  return {
    id: 'end-punct',
    kind: 'endPunctuation',
    correctPunctuation,
    options: ['.', '?', '!'],
    hintLabel
  };
}

function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function chkStartCap(correctFirstWord) {
  return {
    id: `start-${correctFirstWord}`,
    hintLabel: `capital letter at the start ("${correctFirstWord}")`,
    test: (s) => new RegExp(`^${escapeRegex(correctFirstWord)}(?=\\b|\\s|,)`).test(s)
  };
}

function chkExactToken(id, token, hintLabel) {
  return {
    id,
    hintLabel,
    test: (s) => new RegExp(`(?:^|\\s)${escapeRegex(token)}(?=$|\\s|[.?!,])`).test(s)
  };
}

function chkEndMark(mark) {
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

export const LEVELS = [
  // =========================================================
  // WORLD 1: BEGINNER DETECTIVE VILLAGE (Levels 1–5)
  // =========================================================
  {
    id: 1,
    worldId: 1,
    name: 'Sunny Street Caps',
    subtitle: 'Fix BOTH the starting capital letter AND the ending full stop!',
    gameplayType: 'clickSelect',
    gameplayLabel: 'Click & Select',
    iconEmoji: '🏘️',
    themeColor: '#FF8C42',
    accentColor: '#FFD166',
    mascotIntro: 'Welcome to Beginner Village! Watch closely—every sentence here has TWO mistakes: a missing capital letter and a missing full stop (.)!',
    questions: [
      {
        id: 'l1q1',
        type: 'clickSelect',
        broken: 'i love playing football',
        fixedSentence: 'I love playing football.',
        hint: 'Fix the capital "I" at the start AND tap the glowing box at the end for a full stop (.)!',
        mistakes: [
          capMistake('m1', 0, 'i', 'I', ['I', 'L', 'P', 'F'], 'capital "I" at the start'),
          endPunctMistake('.', 'full stop (.) at the end')
        ]
      },
      {
        id: 'l1q2',
        type: 'clickSelect',
        broken: 'my puppy has a red ball',
        fixedSentence: 'My puppy has a red ball.',
        hint: 'Make "m" a capital M, and add a full stop (.) at the end!',
        mistakes: [
          capMistake('m1', 0, 'm', 'M', ['M', 'P', 'R', 'B'], 'capital "M" at the start'),
          endPunctMistake('.', 'full stop (.) at the end')
        ]
      },
      {
        id: 'l1q3',
        type: 'clickSelect',
        broken: 'the yellow bus goes fast',
        fixedSentence: 'The yellow bus goes fast.',
        hint: 'Fix the first letter "t" to capital T, plus add the missing full stop (.)!',
        mistakes: [
          capMistake('m1', 0, 't', 'T', ['T', 'Y', 'B', 'G'], 'capital "T" at the start'),
          endPunctMistake('.', 'full stop (.) at the end')
        ]
      },
      {
        id: 'l1q4',
        type: 'clickSelect',
        broken: 'birds sing in the morning',
        fixedSentence: 'Birds sing in the morning.',
        hint: 'Tap "b" to turn it into capital B, and finish with a full stop (.)!',
        mistakes: [
          capMistake('m1', 0, 'b', 'B', ['B', 'S', 'M', 'I'], 'capital "B" at the start'),
          endPunctMistake('.', 'full stop (.) at the end')
        ]
      },
      {
        id: 'l1q5',
        type: 'clickSelect',
        broken: 'our garden has pink roses',
        fixedSentence: 'Our garden has pink roses.',
        hint: 'Start with capital O and finish with a full stop (.)!',
        mistakes: [
          capMistake('m1', 0, 'o', 'O', ['O', 'G', 'P', 'R'], 'capital "O" at the start'),
          endPunctMistake('.', 'full stop (.) at the end')
        ]
      }
    ]
  },
  {
    id: 2,
    worldId: 1,
    name: 'Bakery Name Badges',
    subtitle: 'Catch ALL missing capital letters for names, places & "I"!',
    gameplayType: 'clickSelect',
    gameplayLabel: 'Click & Select',
    iconEmoji: '🧁',
    themeColor: '#FF6B9D',
    accentColor: '#FFD166',
    mascotIntro: 'People’s names, cities, and the word "I" always wear capital crowns—check every word in the sentence!',
    questions: [
      {
        id: 'l2q1',
        type: 'clickSelect',
        broken: 'We saw sam at the park.',
        fixedSentence: 'We saw Sam at the park.',
        hint: 'Sam is a person’s name! Tap the "s" in "sam".',
        mistakes: [
          capMistake('m1', 2, 's', 'S', ['S', 'W', 'P', 'A'], 'capital letter for the name "Sam"')
        ]
      },
      {
        id: 'l2q2',
        type: 'clickSelect',
        broken: 'Yesterday, i baked a cake.',
        fixedSentence: 'Yesterday, I baked a cake.',
        hint: 'Even in the middle of a sentence, the word "I" is ALWAYS capital!',
        mistakes: [
          capMistake('m1', 1, 'i', 'I', ['I', 'Y', 'B', 'C'], 'capital letter for "I"')
        ]
      },
      {
        id: 'l2q3',
        type: 'clickSelect',
        broken: 'My sister mia likes muffins.',
        fixedSentence: 'My sister Mia likes muffins.',
        hint: 'Spot the sister’s name in the middle of the sentence!',
        mistakes: [
          capMistake('m1', 2, 'm', 'M', ['M', 'S', 'L', 'K'], 'capital letter for the name "Mia"')
        ]
      },
      {
        id: 'l2q4',
        type: 'clickSelect',
        broken: 'Today max and i played tag.',
        fixedSentence: 'Today Max and I played tag.',
        hint: 'Careful! There are TWO lowercase mistakes here: "max" AND "i"!',
        mistakes: [
          capMistake('m1', 1, 'm', 'M', ['M', 'T', 'P', 'A'], 'capital letter for the name "Max"'),
          capMistake('m2', 3, 'i', 'I', ['I', 'M', 'A', 'T'], 'capital letter for "I"')
        ]
      },
      {
        id: 'l2q5',
        type: 'clickSelect',
        broken: 'my friend lives in nagpur',
        fixedSentence: 'My friend lives in Nagpur.',
        hint: 'There are THREE mistakes: start of the sentence ("My"), the city name ("Nagpur"), and the full stop (.)!',
        mistakes: [
          capMistake('m1', 0, 'm', 'M', ['M', 'F', 'L', 'N'], 'capital "M" at the start'),
          capMistake('m2', 4, 'n', 'N', ['N', 'M', 'I', 'F'], 'capital "N" for the city "Nagpur"'),
          endPunctMistake('.', 'full stop (.) at the end')
        ]
      }
    ]
  },
  {
    id: 3,
    worldId: 1,
    name: 'Garden Full Stops',
    subtitle: 'Drag the round full stop (.) to end each calm village sentence!',
    gameplayType: 'dragDrop',
    gameplayLabel: 'Drag & Drop',
    iconEmoji: '🌷',
    themeColor: '#2EC4B6',
    accentColor: '#80ED99',
    mascotIntro: 'Drag the full stop (.) into the glowing box at the end of each telling sentence!',
    questions: [
      {
        id: 'l3q1',
        type: 'dragDrop',
        broken: 'She is my best friend',
        correctPunctuation: '.',
        options: ['.', '?', '!', ','],
        fixedSentence: 'She is my best friend.',
        hint: 'This is a calm telling sentence. Drop the full stop (.) at the end!'
      },
      {
        id: 'l3q2',
        type: 'dragDrop',
        broken: 'The orange cat naps in the sun',
        correctPunctuation: '.',
        options: ['?', '.', '!', ','],
        fixedSentence: 'The orange cat naps in the sun.',
        hint: 'It tells us what the cat is doing—use a full stop (.).'
      },
      {
        id: 'l3q3',
        type: 'dragDrop',
        broken: 'We water the daisies every day',
        correctPunctuation: '.',
        options: ['!', ',', '.', '?'],
        fixedSentence: 'We water the daisies every day.',
        hint: 'Not a question or a shout—finish it neatly with a full stop (.)!'
      },
      {
        id: 'l3q4',
        type: 'dragDrop',
        broken: 'A blue butterfly landed on my hat',
        correctPunctuation: '.',
        options: [',', '!', '?', '.'],
        fixedSentence: 'A blue butterfly landed on my hat.',
        hint: 'Finish this cute garden story with a full stop (.).'
      },
      {
        id: 'l3q5',
        type: 'dragDrop',
        broken: 'The village bell rings at noon',
        correctPunctuation: '.',
        options: ['.', '!', '?', ','],
        fixedSentence: 'The village bell rings at noon.',
        hint: 'Drag the round dot (.) to end the sentence!'
      }
    ]
  },
  {
    id: 4,
    worldId: 1,
    name: 'Park Signpost Choice',
    subtitle: 'Is the sentence telling (.), asking (?), or shouting (!)?',
    gameplayType: 'multipleChoice',
    gameplayLabel: 'Choose Mark',
    iconEmoji: '🪧',
    themeColor: '#7B61FF',
    accentColor: '#FF85A1',
    mascotIntro: 'Read the voice in each sentence! Pick . for telling, ? for asking, or ! for big excitement.',
    questions: [
      {
        id: 'l4q1',
        type: 'multipleChoice',
        broken: 'Where do you live',
        correctPunctuation: '?',
        options: ['.', '?', '!'],
        fixedSentence: 'Where do you live?',
        hint: '"Where" is an asking word! Questions end with a question mark (?).'
      },
      {
        id: 'l4q2',
        type: 'multipleChoice',
        broken: 'Watch out for that giant puddle',
        correctPunctuation: '!',
        options: ['.', '?', '!'],
        fixedSentence: 'Watch out for that giant puddle!',
        hint: 'That sounds urgent and loud! Pick the exclamation mark (!).'
      },
      {
        id: 'l4q3',
        type: 'multipleChoice',
        broken: 'The bakery smells like fresh bread',
        correctPunctuation: '.',
        options: ['.', '?', '!'],
        fixedSentence: 'The bakery smells like fresh bread.',
        hint: 'This is a calm statement telling us something. Pick (.).'
      },
      {
        id: 'l4q4',
        type: 'multipleChoice',
        broken: 'Do you want to ride bikes with me',
        correctPunctuation: '?',
        options: ['.', '?', '!'],
        fixedSentence: 'Do you want to ride bikes with me?',
        hint: 'It asks for an answer—yes or no! Use (?).'
      },
      {
        id: 'l4q5',
        type: 'multipleChoice',
        broken: 'Hooray, our kite is flying so high',
        correctPunctuation: '!',
        options: ['.', '?', '!'],
        fixedSentence: 'Hooray, our kite is flying so high!',
        hint: '"Hooray" is full of joy! Choose (!).'
      }
    ]
  },
  {
    id: 5,
    worldId: 1,
    isBoss: true,
    name: 'Village Square Boss',
    subtitle: 'BOSS CHALLENGE: Fix ALL mistakes in each Village Square case!',
    gameplayType: 'mixed',
    gameplayLabel: 'Boss Challenge',
    iconEmoji: '👑',
    themeColor: '#F59E0B',
    accentColor: '#FF6B6B',
    mascotIntro: 'Boss Challenge! Check every capital letter, name, and ending punctuation across 6 Village mysteries!',
    questions: [
      {
        id: 'l5q1',
        type: 'clickSelect',
        broken: 'every house has a bright door',
        fixedSentence: 'Every house has a bright door.',
        hint: 'Fix the capital "E" at the start AND add the full stop (.) at the end!',
        mistakes: [
          capMistake('m1', 0, 'e', 'E', ['E', 'H', 'B', 'D'], 'capital "E" at the start'),
          endPunctMistake('.', 'full stop (.) at the end')
        ]
      },
      {
        id: 'l5q2',
        type: 'multipleChoice',
        broken: 'Who painted the golden mailbox',
        correctPunctuation: '?',
        options: ['.', '?', '!'],
        fixedSentence: 'Who painted the golden mailbox?',
        hint: '"Who" asks a mystery question!'
      },
      {
        id: 'l5q3',
        type: 'dragDrop',
        broken: 'The friendly postman waves to everyone',
        correctPunctuation: '.',
        options: ['.', '?', '!', ','],
        fixedSentence: 'The friendly postman waves to everyone.',
        hint: 'Drag the full stop (.) to finish this telling sentence.'
      },
      {
        id: 'l5q4',
        type: 'clickSelect',
        broken: 'My neighbor lily grows giant pumpkins.',
        fixedSentence: 'My neighbor Lily grows giant pumpkins.',
        hint: 'Spot the neighbor’s name that needs a capital letter!',
        mistakes: [
          capMistake('m1', 2, 'l', 'L', ['L', 'M', 'G', 'P'], 'capital letter for the name "Lily"')
        ]
      },
      {
        id: 'l5q5',
        type: 'multipleChoice',
        broken: 'Look at those sparkling fireworks',
        correctPunctuation: '!',
        options: ['.', '?', '!'],
        fixedSentence: 'Look at those sparkling fireworks!',
        hint: 'Fireworks are exciting! Pick the exclamation mark (!).'
      },
      {
        id: 'l5q6',
        type: 'rewrite',
        broken: 'the puppy chased a yellow leaf',
        displayAnswer: 'The puppy chased a yellow leaf.',
        hint: 'Fix both mistakes: capital "T" at the start and a full stop (.) at the end!',
        checks: [chkStartCap('The'), chkEndMark('.')]
      }
    ]
  },

  // =========================================================
  // WORLD 2: MYSTERY ADVENTURE FOREST (Levels 6–10)
  // =========================================================
  {
    id: 6,
    worldId: 2,
    name: 'Glowing Vine Caps',
    subtitle: 'Fix days, places, apostrophes & missing full stops!',
    gameplayType: 'clickSelect',
    gameplayLabel: 'Click & Select',
    iconEmoji: '🌿',
    themeColor: '#10B981',
    accentColor: '#FDE047',
    mascotIntro: 'Welcome to Adventure Forest! Some clues hide more than one mistake—check every word and ending!',
    questions: [
      {
        id: 'l6q1',
        type: 'clickSelect',
        broken: 'On monday, we hiked the forest trail.',
        fixedSentence: 'On Monday, we hiked the forest trail.',
        hint: 'Days of the week like Monday always start with a capital letter!',
        mistakes: [
          capMistake('m1', 1, 'm', 'M', ['M', 'O', 'W', 'F'], 'capital letter for "Monday"')
        ]
      },
      {
        id: 'l6q2',
        type: 'clickSelect',
        broken: 'We spotted an owl on friday night.',
        fixedSentence: 'We spotted an owl on Friday night.',
        hint: 'Find the day of the week near the end!',
        mistakes: [
          capMistake('m1', 5, 'f', 'F', ['F', 'O', 'N', 'W'], 'capital letter for "Friday"')
        ]
      },
      {
        id: 'l6q3',
        type: 'clickSelect',
        broken: 'my camp is near london woods',
        fixedSentence: 'My camp is near London woods.',
        hint: 'Three clues here: capital "M" at the start, city "London", and a full stop (.)!',
        mistakes: [
          capMistake('m1', 0, 'm', 'M', ['M', 'C', 'W', 'N'], 'capital "M" at the start'),
          capMistake('m2', 4, 'l', 'L', ['L', 'C', 'W', 'M'], 'capital "L" for the city "London"'),
          endPunctMistake('.', 'full stop (.) at the end')
        ]
      },
      {
        id: 'l6q4',
        type: 'clickSelect',
        broken: 'leo and i followed the fireflies',
        fixedSentence: 'Leo and I followed the fireflies.',
        hint: 'Three mistakes: capital "L" for Leo, capital "I", and a full stop (.)!',
        mistakes: [
          capMistake('m1', 0, 'l', 'L', ['L', 'F', 'A', 'E'], 'capital "L" for the name "Leo"'),
          capMistake('m2', 2, 'i', 'I', ['I', 'L', 'F', 'A'], 'capital letter for "I"'),
          endPunctMistake('.', 'full stop (.) at the end')
        ]
      },
      {
        id: 'l6q5',
        type: 'clickSelect',
        broken: 'every glowing mushroom hides a clue',
        fixedSentence: 'Every glowing mushroom hides a clue.',
        hint: 'Fix the capital "E" at the start AND the full stop (.) at the end!',
        mistakes: [
          capMistake('m1', 0, 'e', 'E', ['E', 'G', 'M', 'C'], 'capital "E" at the start'),
          endPunctMistake('.', 'full stop (.) at the end')
        ]
      }
    ]
  },
  {
    id: 7,
    worldId: 2,
    name: 'Firefly Drag Trail',
    subtitle: 'Drag the exact ending mark (. ? or !) to light each lantern!',
    gameplayType: 'dragDrop',
    gameplayLabel: 'Drag & Drop',
    iconEmoji: '✨',
    themeColor: '#059669',
    accentColor: '#38BDF8',
    mascotIntro: 'Careful in the forest—some clues ask questions (?) and some shout (!). Drag the right mark!',
    questions: [
      {
        id: 'l7q1',
        type: 'dragDrop',
        broken: 'Can you see the glowing fireflies',
        correctPunctuation: '?',
        options: ['.', '?', '!', ','],
        fixedSentence: 'Can you see the glowing fireflies?',
        hint: 'It asks "Can you see...?"—drag the question mark (?)!'
      },
      {
        id: 'l7q2',
        type: 'dragDrop',
        broken: 'The green frog jumps on a lily pad',
        correctPunctuation: '.',
        options: ['.', '?', '!', ','],
        fixedSentence: 'The green frog jumps on a lily pad.',
        hint: 'A calm telling sentence ends with a full stop (.).'
      },
      {
        id: 'l7q3',
        type: 'dragDrop',
        broken: 'Whoa, that waterfall is sparkling',
        correctPunctuation: '!',
        options: ['.', '?', '!', ','],
        fixedSentence: 'Whoa, that waterfall is sparkling!',
        hint: '"Whoa" shows big amazement! Drag the exclamation mark (!).'
      },
      {
        id: 'l7q4',
        type: 'dragDrop',
        broken: 'Where did the clever fox hide the map',
        correctPunctuation: '?',
        options: ['.', '?', '!', ','],
        fixedSentence: 'Where did the clever fox hide the map?',
        hint: '"Where" starts a mystery question. Pick (?)!'
      },
      {
        id: 'l7q5',
        type: 'dragDrop',
        broken: 'Owls wake up when the moon shines',
        correctPunctuation: '.',
        options: ['.', '?', '!', ','],
        fixedSentence: 'Owls wake up when the moon shines.',
        hint: 'Just a calm forest fact—drag the full stop (.).'
      }
    ]
  },
  {
    id: 8,
    worldId: 2,
    name: 'Whispering Tree Quest',
    subtitle: 'Read the forest riddles and pick . ? or !',
    gameplayType: 'multipleChoice',
    gameplayLabel: 'Choose Mark',
    iconEmoji: '🦉',
    themeColor: '#0D9488',
    accentColor: '#FFD166',
    mascotIntro: 'Listen to the Whispering Trees! Does the riddle ask (?), cheer (!), or tell (.)?',
    questions: [
      {
        id: 'l8q1',
        type: 'multipleChoice',
        broken: 'Can penguins swim under the ice',
        correctPunctuation: '?',
        options: ['.', '?', '!'],
        fixedSentence: 'Can penguins swim under the ice?',
        hint: 'This sentence asks a question about penguins!'
      },
      {
        id: 'l8q2',
        type: 'multipleChoice',
        broken: 'Hooray, we found the hidden treasure',
        correctPunctuation: '!',
        options: ['.', '?', '!'],
        fixedSentence: 'Hooray, we found the hidden treasure!',
        hint: '"Hooray" means excitement! Choose (!).'
      },
      {
        id: 'l8q3',
        type: 'multipleChoice',
        broken: 'Why is the sky blue in the daytime',
        correctPunctuation: '?',
        options: ['.', '?', '!'],
        fixedSentence: 'Why is the sky blue in the daytime?',
        hint: 'Sentences starting with "Why" ask questions (?).'
      },
      {
        id: 'l8q4',
        type: 'multipleChoice',
        broken: 'Tiny acorns grow into tall oak trees',
        correctPunctuation: '.',
        options: ['.', '?', '!'],
        fixedSentence: 'Tiny acorns grow into tall oak trees.',
        hint: 'It tells a peaceful nature fact—use (.).'
      },
      {
        id: 'l8q5',
        type: 'multipleChoice',
        broken: 'Look out, a squirrel dropped a pinecone',
        correctPunctuation: '!',
        options: ['.', '?', '!'],
        fixedSentence: 'Look out, a squirrel dropped a pinecone!',
        hint: '"Look out!" is a sudden warning—use (!).'
      }
    ]
  },
  {
    id: 9,
    worldId: 2,
    name: 'Owl Post Rewrite',
    subtitle: 'Rewrite EVERY mistake: capitals, commas & ending marks!',
    gameplayType: 'rewrite',
    gameplayLabel: 'Rewrite Sentence',
    iconEmoji: '📜',
    themeColor: '#16A34A',
    accentColor: '#FACC15',
    mascotIntro: 'Rewrite the whole Owl Post note and fix EVERY mistake—capitals, commas, and ending marks!',
    questions: [
      {
        id: 'l9q1',
        type: 'rewrite',
        broken: 'what a beautiful flower',
        displayAnswer: 'What a beautiful flower!',
        hint: 'Capital "W" at the start and (!) at the end because it shows wonder!',
        checks: [chkStartCap('What'), chkEndMark('!')]
      },
      {
        id: 'l9q2',
        type: 'rewrite',
        broken: 'do you like chocolate ice cream',
        displayAnswer: 'Do you like chocolate ice cream?',
        hint: 'Start with capital "D" and end with a question mark (?)!',
        checks: [chkStartCap('Do'), chkEndMark('?')]
      },
      {
        id: 'l9q3',
        type: 'rewrite',
        broken: 'the friendly dragon sleeps in a cave',
        displayAnswer: 'The friendly dragon sleeps in a cave.',
        hint: 'Capital "T" and a calm full stop (.) at the end.',
        checks: [chkStartCap('The'), chkEndMark('.')]
      },
      {
        id: 'l9q4',
        type: 'rewrite',
        broken: 'how high can a kangaroo jump',
        displayAnswer: 'How high can a kangaroo jump?',
        hint: '"How" starts with capital "H" and asks a question (?).',
        checks: [chkStartCap('How'), chkEndMark('?')]
      },
      {
        id: 'l9q5',
        type: 'rewrite',
        broken: 'wow that magic trick was amazing',
        displayAnswer: 'Wow, that magic trick was amazing!',
        hint: 'Three mistakes: capital "W" for Wow, a comma after "Wow," and (!) at the end!',
        checks: [
          chkStartCap('Wow'),
          chkExactToken('comma-wow', 'Wow,', 'a comma after "Wow" ("Wow,")'),
          chkEndMark('!')
        ]
      }
    ]
  },
  {
    id: 10,
    worldId: 2,
    isBoss: true,
    name: 'Deep Forest Boss',
    subtitle: 'BOSS CHALLENGE: Fix every single mistake across 7 enchanted clues!',
    gameplayType: 'mixed',
    gameplayLabel: 'Boss Challenge',
    iconEmoji: '🦊',
    themeColor: '#047857',
    accentColor: '#FFD166',
    mascotIntro: 'Forest Boss Challenge! Check every word for capitals, commas, and ending marks!',
    questions: [
      {
        id: 'l10q1',
        type: 'clickSelect',
        broken: 'Last sunday, the river shimmered gold.',
        fixedSentence: 'Last Sunday, the river shimmered gold.',
        hint: 'Sunday is a day of the week—give it a capital S!',
        mistakes: [
          capMistake('m1', 1, 's', 'S', ['S', 'L', 'R', 'G'], 'capital letter for "Sunday"')
        ]
      },
      {
        id: 'l10q2',
        type: 'dragDrop',
        broken: 'Why did the lanterns float into the sky',
        correctPunctuation: '?',
        options: ['.', '?', '!', ','],
        fixedSentence: 'Why did the lanterns float into the sky?',
        hint: '"Why" is asking a question—drag (?)!'
      },
      {
        id: 'l10q3',
        type: 'multipleChoice',
        broken: 'A wise turtle guarded the wooden bridge',
        correctPunctuation: '.',
        options: ['.', '?', '!'],
        fixedSentence: 'A wise turtle guarded the wooden bridge.',
        hint: 'This is a story sentence telling what happened—pick (.).'
      },
      {
        id: 'l10q4',
        type: 'rewrite',
        broken: 'can the little bear climb that tree',
        displayAnswer: 'Can the little bear climb that tree?',
        hint: 'Start with capital "C" and finish with (?)!',
        checks: [chkStartCap('Can'), chkEndMark('?')]
      },
      {
        id: 'l10q5',
        type: 'clickSelect',
        broken: 'my friend zara found a secret map',
        fixedSentence: 'My friend Zara found a secret map.',
        hint: 'Three mistakes: capital "M" at the start, capital "Z" for Zara, and a full stop (.)!',
        mistakes: [
          capMistake('m1', 0, 'm', 'M', ['M', 'F', 'S', 'A'], 'capital "M" at the start'),
          capMistake('m2', 2, 'z', 'Z', ['Z', 'M', 'F', 'S'], 'capital "Z" for the name "Zara"'),
          endPunctMistake('.', 'full stop (.) at the end')
        ]
      },
      {
        id: 'l10q6',
        type: 'multipleChoice',
        broken: 'Hooray, the secret bridge just appeared',
        correctPunctuation: '!',
        options: ['.', '?', '!'],
        fixedSentence: 'Hooray, the secret bridge just appeared!',
        hint: '"Hooray" is bursting with excitement—pick (!).'
      },
      {
        id: 'l10q7',
        type: 'rewrite',
        broken: 'look a golden key is in the nest',
        displayAnswer: 'Look, a golden key is in the nest!',
        hint: 'Three mistakes: capital "L", a comma after "Look,", and (!) at the end!',
        checks: [
          chkStartCap('Look'),
          chkExactToken('comma-look', 'Look,', 'a comma after "Look" ("Look,")'),
          chkEndMark('!')
        ]
      }
    ]
  },

  // =========================================================
  // WORLD 3: MASTER DETECTIVE CASTLE (Levels 11–15)
  // =========================================================
  {
    id: 11,
    worldId: 3,
    name: 'Royal Banner Caps',
    subtitle: 'Spot names, cities, apostrophes & ending punctuation!',
    gameplayType: 'clickSelect',
    gameplayLabel: 'Click & Select',
    iconEmoji: '🚩',
    themeColor: '#6C4EFF',
    accentColor: '#FFD166',
    mascotIntro: 'Welcome to Master Castle! Spot EVERY sneaky mistake—names, cities, apostrophes, and endings!',
    questions: [
      {
        id: 'l11q1',
        type: 'clickSelect',
        broken: 'Queen ruby wore a starry crown.',
        fixedSentence: 'Queen Ruby wore a starry crown.',
        hint: 'Ruby is the Queen’s name—give it a capital R!',
        mistakes: [
          capMistake('m1', 1, 'r', 'R', ['R', 'Q', 'S', 'C'], 'capital letter for the name "Ruby"')
        ]
      },
      {
        id: 'l11q2',
        type: 'clickSelect',
        broken: 'Next tuesday, the castle opens its gates.',
        fixedSentence: 'Next Tuesday, the castle opens its gates.',
        hint: 'Tuesday is a day of the week!',
        mistakes: [
          capMistake('m1', 1, 't', 'T', ['T', 'N', 'C', 'G'], 'capital letter for "Tuesday"')
        ]
      },
      {
        id: 'l11q3',
        type: 'clickSelect',
        broken: 'The knight and i explored the tower.',
        fixedSentence: 'The knight and I explored the tower.',
        hint: 'Always capitalize the standalone word "I"!',
        mistakes: [
          capMistake('m1', 3, 'i', 'I', ['I', 'K', 'T', 'E'], 'capital letter for "I"')
        ]
      },
      {
        id: 'l11q4',
        type: 'clickSelect',
        broken: 'our parade marched through paris today',
        fixedSentence: 'Our parade marched through Paris today.',
        hint: 'Three mistakes: capital "O" at the start, city "Paris", and a full stop (.)!',
        mistakes: [
          capMistake('m1', 0, 'o', 'O', ['O', 'M', 'T', 'C'], 'capital "O" at the start'),
          capMistake('m2', 4, 'p', 'P', ['P', 'O', 'M', 'T'], 'capital "P" for the city "Paris"'),
          endPunctMistake('.', 'full stop (.) at the end')
        ]
      },
      {
        id: 'l11q5',
        type: 'clickSelect',
        broken: 'during winter, snowflakes dance outside',
        fixedSentence: 'During winter, snowflakes dance outside.',
        hint: 'Two mistakes: capital "D" at the start AND a full stop (.) at the end!',
        mistakes: [
          capMistake('m1', 0, 'd', 'D', ['D', 'W', 'S', 'O'], 'capital "D" at the start'),
          endPunctMistake('.', 'full stop (.) at the end')
        ]
      },
      {
        id: 'l11q6',
        type: 'clickSelect',
        broken: 'we cant find the silver key',
        fixedSentence: "We can't find the silver key.",
        hint: "Three mistakes: capital \"W\", apostrophe in \"can't\", and a full stop (.)!",
        mistakes: [
          capMistake('m1', 0, 'w', 'W', ['W', 'C', 'S', 'K'], 'capital "W" at the start'),
          wordMistake('m2', 1, 'cant', "can't", ["can't", 'cant', "ca'nt", "cant'"], "apostrophe in \"can't\""),
          endPunctMistake('.', 'full stop (.) at the end')
        ]
      }
    ]
  },
  {
    id: 12,
    worldId: 3,
    name: 'Treasure Chest Drop',
    subtitle: 'Unlock royal chests by dragging the exact punctuation gem!',
    gameplayType: 'dragDrop',
    gameplayLabel: 'Drag & Drop',
    iconEmoji: '💎',
    themeColor: '#8B5CF6',
    accentColor: '#FDE047',
    mascotIntro: 'Each treasure chest needs the right punctuation gem (. ? or !) to pop open!',
    questions: [
      {
        id: 'l12q1',
        type: 'dragDrop',
        broken: 'Which staircase leads to the sky library',
        correctPunctuation: '?',
        options: ['.', '?', '!', ','],
        fixedSentence: 'Which staircase leads to the sky library?',
        hint: '"Which staircase..." is asking a question (?)!'
      },
      {
        id: 'l12q2',
        type: 'dragDrop',
        broken: 'What a dazzling diamond necklace that is',
        correctPunctuation: '!',
        options: ['.', '?', '!', ','],
        fixedSentence: 'What a dazzling diamond necklace that is!',
        hint: '"What a dazzling..." shows big amazement—use (!)!'
      },
      {
        id: 'l12q3',
        type: 'dragDrop',
        broken: 'The silver telescope points at Mars',
        correctPunctuation: '.',
        options: ['.', '?', '!', ','],
        fixedSentence: 'The silver telescope points at Mars.',
        hint: 'This tells us a cool fact—drag the full stop (.).'
      },
      {
        id: 'l12q4',
        type: 'dragDrop',
        broken: 'Have you seen the sleeping castle cat',
        correctPunctuation: '?',
        options: ['.', '?', '!', ','],
        fixedSentence: 'Have you seen the sleeping castle cat?',
        hint: '"Have you seen..." asks a question (?).'
      },
      {
        id: 'l12q5',
        type: 'dragDrop',
        broken: 'Bravo, you solved the royal lock',
        correctPunctuation: '!',
        options: ['.', '?', '!', ','],
        fixedSentence: 'Bravo, you solved the royal lock!',
        hint: '"Bravo!" is a joyful cheer—drag (!).'
      }
    ]
  },
  {
    id: 13,
    worldId: 3,
    name: 'Starlight Tower Choice',
    subtitle: 'Choose the right ending mark for tricky castle clues!',
    gameplayType: 'multipleChoice',
    gameplayLabel: 'Choose Mark',
    iconEmoji: '🌠',
    themeColor: '#EC4899',
    accentColor: '#FFD166',
    mascotIntro: 'Read every word carefully in Starlight Tower—some clues are sneaky!',
    questions: [
      {
        id: 'l13q1',
        type: 'multipleChoice',
        broken: 'Could a friendly wizard live upstairs',
        correctPunctuation: '?',
        options: ['.', '?', '!'],
        fixedSentence: 'Could a friendly wizard live upstairs?',
        hint: '"Could..." asks if something is possible. Pick (?)!'
      },
      {
        id: 'l13q2',
        type: 'multipleChoice',
        broken: 'Starlight sparkles on the castle roof',
        correctPunctuation: '.',
        options: ['.', '?', '!'],
        fixedSentence: 'Starlight sparkles on the castle roof.',
        hint: 'A calm, pretty description ends with a full stop (.).'
      },
      {
        id: 'l13q3',
        type: 'multipleChoice',
        broken: 'Amazing, the books are floating in the air',
        correctPunctuation: '!',
        options: ['.', '?', '!'],
        fixedSentence: 'Amazing, the books are floating in the air!',
        hint: '"Amazing" shows big surprise—pick (!).'
      },
      {
        id: 'l13q4',
        type: 'multipleChoice',
        broken: 'When does the midnight clock chime',
        correctPunctuation: '?',
        options: ['.', '?', '!'],
        fixedSentence: 'When does the midnight clock chime?',
        hint: '"When" is a question word! Use (?).'
      },
      {
        id: 'l13q5',
        type: 'multipleChoice',
        broken: 'Hurray, our lanterns lit the whole hall',
        correctPunctuation: '!',
        options: ['.', '?', '!'],
        fixedSentence: 'Hurray, our lanterns lit the whole hall!',
        hint: '"Hurray" is a celebration—choose (!).'
      }
    ]
  },
  {
    id: 14,
    worldId: 3,
    name: 'Wizard Scroll Rewrite',
    subtitle: 'Fix ALL mistakes: capitals, proper nouns, commas, apostrophes & grammar!',
    gameplayType: 'rewrite',
    gameplayLabel: 'Rewrite Sentence',
    iconEmoji: '🪄',
    themeColor: '#7C3AED',
    accentColor: '#38BDF8',
    mascotIntro: 'Master Wizard Scrolls! Every sentence has multiple mistakes—check capitals, names, cities, apostrophes, commas, and grammar!',
    questions: [
      {
        id: 'l14q1',
        type: 'rewrite',
        broken: 'did sam find the purple crystal',
        displayAnswer: 'Did Sam find the purple crystal?',
        hint: '3 mistakes: capital "D" for Did, capital "S" for Sam, and (?) at the end!',
        checks: [
          chkStartCap('Did'),
          chkExactToken('cap-sam', 'Sam', 'capital letter for the name "Sam"'),
          chkEndMark('?')
        ]
      },
      {
        id: 'l14q2',
        type: 'rewrite',
        broken: 'leo and i love starry nights',
        displayAnswer: 'Leo and I love starry nights.',
        hint: '3 mistakes: capital "L" for Leo, capital "I", and a full stop (.)!',
        checks: [
          chkStartCap('Leo'),
          chkExactToken('cap-i', 'I', 'capital letter for "I"'),
          chkEndMark('.')
        ]
      },
      {
        id: 'l14q3',
        type: 'rewrite',
        broken: 'my friend lives in nagpur',
        displayAnswer: 'My friend lives in Nagpur.',
        hint: '3 mistakes: capital "M" at the start, capital "N" for the city "Nagpur", and a full stop (.)!',
        checks: [
          chkStartCap('My'),
          chkExactToken('cap-nagpur', 'Nagpur', 'capital letter for the city "Nagpur"'),
          chkEndMark('.')
        ]
      },
      {
        id: 'l14q4',
        type: 'rewrite',
        broken: 'on sunday mia baked berry tarts',
        displayAnswer: 'On Sunday, Mia baked berry tarts.',
        hint: '5 mistakes: "On", "Sunday,", a comma after Sunday, "Mia", and a full stop (.)!',
        checks: [
          chkStartCap('On'),
          chkExactToken('cap-sunday', 'Sunday,', 'capital letter for "Sunday"'),
          chkExactToken('comma-sunday', 'Sunday,', 'comma after "Sunday" ("Sunday,")'),
          chkExactToken('cap-mia', 'Mia', 'capital letter for the name "Mia"'),
          chkEndMark('.')
        ]
      },
      {
        id: 'l14q5',
        type: 'rewrite',
        broken: 'where is detective pip hiding',
        displayAnswer: 'Where is Detective Pip hiding?',
        hint: '4 mistakes: "Where", "Detective", "Pip", and (?)!',
        checks: [
          chkStartCap('Where'),
          chkExactToken('cap-det', 'Detective', 'capital letter for "Detective"'),
          chkExactToken('cap-pip', 'Pip', 'capital letter for the name "Pip"'),
          chkEndMark('?')
        ]
      },
      {
        id: 'l14q6',
        type: 'rewrite',
        broken: 'i dont see a apple in the basket',
        displayAnswer: "I don't see an apple in the basket.",
        hint: '4 mistakes: capital "I", apostrophe in "don\'t", grammar "an apple", and a full stop (.)!',
        checks: [
          chkStartCap('I'),
          chkExactToken('apos-dont', "don't", 'apostrophe in "don\'t"'),
          chkExactToken('gram-an', 'an', 'grammar ("an apple" instead of "a apple")'),
          chkEndMark('.')
        ]
      },
      {
        id: 'l14q7',
        type: 'rewrite',
        broken: 'she are reading a book about india',
        displayAnswer: 'She is reading a book about India.',
        hint: '4 mistakes: capital "She", grammar ("is" instead of "are"), country "India", and a full stop (.)!',
        checks: [
          chkStartCap('She'),
          chkExactToken('gram-is', 'is', 'verb grammar ("She is" instead of "She are")'),
          chkExactToken('cap-india', 'India', 'capital letter for the country "India"'),
          chkEndMark('.')
        ]
      }
    ]
  },
  {
    id: 15,
    worldId: 3,
    isBoss: true,
    isFinalBoss: true,
    name: 'Ultimate Mystery Boss',
    subtitle: 'FINAL BOSS: Catch EVERY mistake across 10 grand castle mysteries!',
    gameplayType: 'mixed',
    gameplayLabel: 'Final Boss',
    iconEmoji: '🏆',
    themeColor: '#FF5E7E',
    accentColor: '#FFD166',
    mascotIntro: 'THE FINAL BOSS! Every single mistake counts across these 10 Ultimate Castle Mysteries!',
    questions: [
      {
        id: 'l15q1',
        type: 'clickSelect',
        broken: 'the golden key opened the secret vault',
        fixedSentence: 'The golden key opened the secret vault.',
        hint: 'Case #1 has 2 mistakes: capital "T" at the start AND a full stop (.) at the end!',
        mistakes: [
          capMistake('m1', 0, 't', 'T', ['T', 'G', 'K', 'V'], 'capital "T" at the start'),
          endPunctMistake('.', 'full stop (.) at the end')
        ]
      },
      {
        id: 'l15q2',
        type: 'multipleChoice',
        broken: 'Who left sparkling footprints on the rug',
        correctPunctuation: '?',
        options: ['.', '?', '!'],
        fixedSentence: 'Who left sparkling footprints on the rug?',
        hint: 'Case #2: "Who" is a detective question word!'
      },
      {
        id: 'l15q3',
        type: 'dragDrop',
        broken: 'Detective Pip found a glowing clue',
        correctPunctuation: '.',
        options: ['.', '?', '!', ','],
        fixedSentence: 'Detective Pip found a glowing clue.',
        hint: 'Case #3: Drag the full stop (.) to finish this detective report.'
      },
      {
        id: 'l15q4',
        type: 'clickSelect',
        broken: 'On wednesday, we unlocked the library.',
        fixedSentence: 'On Wednesday, we unlocked the library.',
        hint: 'Case #4: Days of the week like Wednesday always start with a capital!',
        mistakes: [
          capMistake('m1', 1, 'w', 'W', ['W', 'O', 'L', 'U'], 'capital letter for "Wednesday"')
        ]
      },
      {
        id: 'l15q5',
        type: 'multipleChoice',
        broken: 'Look, the royal treasure chest is open',
        correctPunctuation: '!',
        options: ['.', '?', '!'],
        fixedSentence: 'Look, the royal treasure chest is open!',
        hint: 'Case #5: What an exciting discovery! Pick (!).'
      },
      {
        id: 'l15q6',
        type: 'rewrite',
        broken: 'did the clever fox hide the crown',
        displayAnswer: 'Did the clever fox hide the crown?',
        hint: 'Case #6 has 2 mistakes: capital "D" and a question mark (?)!',
        checks: [chkStartCap('Did'), chkEndMark('?')]
      },
      {
        id: 'l15q7',
        type: 'dragDrop',
        broken: 'Why did the castle clock stop at midnight',
        correctPunctuation: '?',
        options: ['.', '?', '!', ','],
        fixedSentence: 'Why did the castle clock stop at midnight?',
        hint: 'Case #7: It asks "Why..."—drag the question mark (?)!'
      },
      {
        id: 'l15q8',
        type: 'clickSelect',
        broken: 'my friend nora doesnt know the riddle',
        fixedSentence: "My friend Nora doesn't know the riddle.",
        hint: 'Case #8 has 4 mistakes: "My", "Nora", apostrophe in "doesn\'t", and the full stop (.)!',
        mistakes: [
          capMistake('m1', 0, 'm', 'M', ['M', 'F', 'N', 'R'], 'capital "M" at the start'),
          capMistake('m2', 2, 'n', 'N', ['N', 'M', 'C', 'R'], 'capital "N" for the name "Nora"'),
          wordMistake('m3', 3, 'doesnt', "doesn't", ["doesn't", 'doesnt', "does'nt", 'dont'], "apostrophe in \"doesn't\""),
          endPunctMistake('.', 'full stop (.) at the end')
        ]
      },
      {
        id: 'l15q9',
        type: 'rewrite',
        broken: 'hurray we cracked the secret code',
        displayAnswer: 'Hurray, we cracked the secret code!',
        hint: 'Case #9 has 3 mistakes: capital "H", a comma after "Hurray,", and (!) at the end!',
        checks: [
          chkStartCap('Hurray'),
          chkExactToken('comma-hurray', 'Hurray,', 'comma after "Hurray" ("Hurray,")'),
          chkEndMark('!')
        ]
      },
      {
        id: 'l15q10',
        type: 'rewrite',
        broken: 'hooray emma and i solved every mystery',
        displayAnswer: 'Hooray, Emma and I solved every mystery!',
        hint: 'Final Case #10 has 5 mistakes: "Hooray", comma after "Hooray,", "Emma", "I", and (!)!',
        checks: [
          chkStartCap('Hooray'),
          chkExactToken('comma-hooray', 'Hooray,', 'comma after "Hooray" ("Hooray,")'),
          chkExactToken('cap-emma', 'Emma', 'capital letter for the name "Emma"'),
          chkExactToken('cap-i', 'I', 'capital letter for "I"'),
          chkEndMark('!')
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
