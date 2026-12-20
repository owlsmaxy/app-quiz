/* Atlas Learn: level-based learning content (Phase 1)
 *
 * One source of truth for Home, the subject table of contents, lessons and quizzes.
 * Add more subjects/topics by copying the shapes below.
 *
 * Standard topic: { id, title, minutes, sections[], summary[], tips[], quiz[] }
 *   section: { heading, body[], example, terms[{term, meaning}], check{q, options[], answer, explain} }
 *   quiz question: { q, options[], answer, explain }
 *
 * Pre-Primary topic: { id, title, kind: 'little', cards[{emoji, word, say}], quiz[{ask, opts[], answer}] }
 *   `answer` is the index (starting at 0) of the correct option.
 */
(function () {
  'use strict';

  const levels = [
    { id: 'pre-primary', categoryId: 'pre-primary-cbc', label: 'Pre-Primary', icon: '🧸', grades: ['PP1', 'PP2'], blurb: 'Pictures, sounds and play for little learners.' },
    { id: 'primary', categoryId: 'primary-cbc', label: 'Primary (CBC)', icon: '🎒', grades: ['Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5', 'Grade 6'], blurb: 'Lower and upper primary under the CBC.' },
    { id: 'junior-secondary', categoryId: 'junior-secondary-cbc', label: 'Junior Secondary', icon: '📘', grades: ['Grade 7', 'Grade 8', 'Grade 9'], blurb: 'Junior secondary school under the CBC.' },
    { id: 'senior-secondary', categoryId: 'senior-secondary-cbc', label: 'Senior Secondary', icon: '🔬', grades: ['Grade 10', 'Grade 11', 'Grade 12'], blurb: 'Senior secondary school under the CBC.' },
    { id: 'eight-four-four', categoryId: 'secondary-844', label: '8-4-4', icon: '📚', grades: ['Form 1', 'Form 2', 'Form 3', 'Form 4'], blurb: 'The 8-4-4 secondary curriculum.' },
    { id: 'tvet', categoryId: 'college-tvet', label: 'TVET / College', icon: '🛠️', grades: ['Certificate', 'Diploma'], blurb: 'Technical, vocational and college courses.' },
    { id: 'university', categoryId: 'university', label: 'University', icon: '🏛️', grades: ['Year 1', 'Year 2', 'Year 3', 'Year 4', 'Year 5'], blurb: 'University programmes and units.' },
  ];

  const subjects = {
    'pre-primary': [
      {
        id: 'pp-numbers', name: 'Numbers', icon: '🔢', description: 'Count with pictures.',
        topics: [
          {
            id: 'pp-num-1-5', title: 'Counting 1 to 5', kind: 'little',
            cards: [
              { emoji: '🍎', word: '1', say: 'One apple' },
              { emoji: '🍎🍎', word: '2', say: 'Two apples' },
              { emoji: '🍎🍎🍎', word: '3', say: 'Three apples' },
              { emoji: '🍎🍎🍎🍎', word: '4', say: 'Four apples' },
              { emoji: '🍎🍎🍎🍎🍎', word: '5', say: 'Five apples' },
            ],
            quiz: [
              { ask: 'How many? 🍌🍌🍌', opts: ['2', '3', '4'], answer: 1 },
              { ask: 'How many? 🐱🐱', opts: ['2', '5', '1'], answer: 0 },
              { ask: 'How many? ⭐⭐⭐⭐⭐', opts: ['4', '3', '5'], answer: 2 },
            ],
          },
          {
            id: 'pp-num-6-10', title: 'Counting 6 to 10', kind: 'little',
            cards: [
              { emoji: '⭐⭐⭐⭐⭐⭐', word: '6', say: 'Six stars' },
              { emoji: '⭐⭐⭐⭐⭐⭐⭐', word: '7', say: 'Seven stars' },
              { emoji: '⭐⭐⭐⭐⭐⭐⭐⭐', word: '8', say: 'Eight stars' },
              { emoji: '⭐⭐⭐⭐⭐⭐⭐⭐⭐', word: '9', say: 'Nine stars' },
              { emoji: '⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐', word: '10', say: 'Ten stars' },
            ],
            quiz: [
              { ask: 'How many? 🎈🎈🎈🎈🎈🎈', opts: ['6', '8', '5'], answer: 0 },
              { ask: 'How many? 🍊🍊🍊🍊🍊🍊🍊🍊', opts: ['7', '8', '9'], answer: 1 },
              { ask: 'Which number is ten?', opts: ['9', '10', '6'], answer: 1 },
            ],
          },
        ],
      },
      {
        id: 'pp-letters', name: 'Letters', icon: '🔤', description: 'Letters and the words they start.',
        topics: [
          {
            id: 'pp-let-a-e', title: 'Letters A to E', kind: 'little',
            cards: [
              { emoji: '🍎', word: 'A a', say: 'A is for Apple' },
              { emoji: '⚽', word: 'B b', say: 'B is for Ball' },
              { emoji: '🐱', word: 'C c', say: 'C is for Cat' },
              { emoji: '🐶', word: 'D d', say: 'D is for Dog' },
              { emoji: '🥚', word: 'E e', say: 'E is for Egg' },
            ],
            quiz: [
              { ask: 'Tap the Cat', opts: ['🐱', '🐶', '🥚'], answer: 0 },
              { ask: 'Tap the Ball', opts: ['🍎', '⚽', '🐶'], answer: 1 },
              { ask: 'Which letter is for Egg?', opts: ['A', 'D', 'E'], answer: 2 },
            ],
          },
          {
            id: 'pp-let-f-j', title: 'Letters F to J', kind: 'little',
            cards: [
              { emoji: '🐟', word: 'F f', say: 'F is for Fish' },
              { emoji: '🐐', word: 'G g', say: 'G is for Goat' },
              { emoji: '🎩', word: 'H h', say: 'H is for Hat' },
              { emoji: '🍦', word: 'I i', say: 'I is for Ice cream' },
              { emoji: '🧃', word: 'J j', say: 'J is for Juice' },
            ],
            quiz: [
              { ask: 'Tap the Fish', opts: ['🐟', '🐐', '🎩'], answer: 0 },
              { ask: 'Tap the Hat', opts: ['🧃', '🎩', '🍦'], answer: 1 },
              { ask: 'Which letter is for Goat?', opts: ['G', 'F', 'J'], answer: 0 },
            ],
          },
        ],
      },
      {
        id: 'pp-colours', name: 'Colours', icon: '🎨', description: 'Learn the colours around us.',
        topics: [
          {
            id: 'pp-col-1', title: 'Red, Blue and Yellow', kind: 'little',
            cards: [
              { emoji: '🔴', word: 'Red', say: 'Red like an apple' },
              { emoji: '🔵', word: 'Blue', say: 'Blue like the sky' },
              { emoji: '🟡', word: 'Yellow', say: 'Yellow like the sun' },
            ],
            quiz: [
              { ask: 'Tap the red one', opts: ['🔴', '🔵', '🟡'], answer: 0 },
              { ask: 'Tap the blue one', opts: ['🟡', '🔴', '🔵'], answer: 2 },
              { ask: 'Tap the yellow one', opts: ['🟡', '🔵', '🔴'], answer: 0 },
            ],
          },
          {
            id: 'pp-col-2', title: 'Green, Orange and Purple', kind: 'little',
            cards: [
              { emoji: '🟢', word: 'Green', say: 'Green like grass' },
              { emoji: '🟠', word: 'Orange', say: 'Orange like an orange' },
              { emoji: '🟣', word: 'Purple', say: 'Purple like a plum' },
            ],
            quiz: [
              { ask: 'Tap the green one', opts: ['🟣', '🟢', '🟠'], answer: 1 },
              { ask: 'Tap the orange one', opts: ['🟠', '🟢', '🟣'], answer: 0 },
              { ask: 'Tap the purple one', opts: ['🟠', '🟢', '🟣'], answer: 2 },
            ],
          },
        ],
      },
      {
        id: 'pp-animals', name: 'Animals', icon: '🐮', description: 'Meet animals big and small.',
        topics: [
          {
            id: 'pp-ani-farm', title: 'Farm animals', kind: 'little',
            cards: [
              { emoji: '🐮', word: 'Cow', say: 'The cow says moo' },
              { emoji: '🐐', word: 'Goat', say: 'The goat says meh' },
              { emoji: '🐔', word: 'Hen', say: 'The hen says cluck' },
              { emoji: '🐑', word: 'Sheep', say: 'The sheep says baa' },
              { emoji: '🐕', word: 'Dog', say: 'The dog says woof' },
            ],
            quiz: [
              { ask: 'Tap the Cow', opts: ['🐮', '🐔', '🐑'], answer: 0 },
              { ask: 'Which one says cluck?', opts: ['🐐', '🐔', '🐕'], answer: 1 },
              { ask: 'Tap the Sheep', opts: ['🐕', '🐮', '🐑'], answer: 2 },
            ],
          },
          {
            id: 'pp-ani-wild', title: 'Wild animals', kind: 'little',
            cards: [
              { emoji: '🦁', word: 'Lion', say: 'The lion roars' },
              { emoji: '🐘', word: 'Elephant', say: 'The elephant is very big' },
              { emoji: '🦒', word: 'Giraffe', say: 'The giraffe has a long neck' },
              { emoji: '🐒', word: 'Monkey', say: 'The monkey climbs trees' },
            ],
            quiz: [
              { ask: 'Tap the Lion', opts: ['🦁', '🐒', '🐘'], answer: 0 },
              { ask: 'Which one has a long neck?', opts: ['🐘', '🦒', '🦁'], answer: 1 },
              { ask: 'Tap the Elephant', opts: ['🐒', '🦒', '🐘'], answer: 2 },
            ],
          },
        ],
      },
    ],

    'primary': [
      {
        id: 'pri-maths', name: 'Mathematics', icon: '➗', description: 'Numbers, fractions and problem solving.',
        topics: [
          {
            id: 'pri-math-fractions', title: 'Fractions', minutes: 12,
            sections: [
              {
                heading: 'What is a fraction?',
                body: [
                  'A **fraction** is a part of a whole. When something is cut into equal parts, each part is a fraction of the whole.',
                  'A fraction has two numbers. The **numerator** (top) tells how many parts we are talking about. The **denominator** (bottom) tells how many equal parts the whole is cut into.',
                ],
                example: 'A chapati is cut into 4 equal pieces and you eat 3. You ate 3/4 (three quarters) of the chapati.',
                terms: [{ term: 'Numerator', meaning: 'The top number: the parts we have.' }, { term: 'Denominator', meaning: 'The bottom number: the equal parts in the whole.' }],
                check: { q: 'In the fraction 2/5, what is the denominator?', options: ['2', '5', '7'], answer: 1, explain: 'The denominator is the bottom number. It shows the whole is cut into 5 equal parts.' },
              },
              {
                heading: 'Equivalent fractions',
                body: ['Equivalent fractions look different but show the same amount. To make one, multiply or divide the numerator and the denominator by the **same** number.'],
                example: '1/2 = (1 × 3)/(2 × 3) = 3/6. Also 4/8 = (4 ÷ 4)/(8 ÷ 4) = 1/2.',
                check: { q: 'Which fraction is equivalent to 1/2?', options: ['2/3', '2/4', '1/3'], answer: 1, explain: 'Multiply the top and bottom of 1/2 by 2 to get 2/4.' },
              },
              {
                heading: 'Adding fractions with the same denominator',
                body: ['When the denominators are the same, add the numerators and keep the denominator.'],
                example: '2/7 + 3/7 = 5/7. If the answer is more than one whole, change it: 3/4 + 3/4 = 6/4 = 1 2/4 = 1 1/2.',
                check: { q: '1/5 + 2/5 = ?', options: ['3/10', '3/5', '2/5'], answer: 1, explain: 'Add the tops: 1 + 2 = 3. Keep the bottom 5. The answer is 3/5.' },
              },
            ],
            summary: ['A fraction shows equal parts of a whole.', 'Equivalent fractions are made by multiplying or dividing top and bottom by the same number.', 'To add fractions with the same denominator, add the tops and keep the bottom.'],
            tips: ['Check that the parts are equal in size before naming a fraction.', 'Simplify your final answer when you can.'],
            quiz: [
              { q: 'In 3/8, what does the 8 tell us?', options: ['The parts we have', 'The equal parts in the whole', 'The parts we left'], answer: 1, explain: 'The denominator shows how many equal parts the whole is cut into.' },
              { q: 'Which fraction is equivalent to 2/3?', options: ['4/6', '3/4', '2/6'], answer: 0, explain: 'Multiply top and bottom by 2: 2/3 = 4/6.' },
              { q: '2/9 + 4/9 = ?', options: ['6/18', '6/9', '8/9'], answer: 1, explain: 'Add the tops (2 + 4 = 6) and keep the denominator 9.' },
              { q: 'A cake is cut into 8 equal slices. Wanjiru eats 3. What fraction did she eat?', options: ['3/5', '5/8', '3/8'], answer: 2, explain: '3 slices out of 8 equal slices is 3/8.' },
              { q: 'Simplify 6/12.', options: ['1/2', '1/3', '2/3'], answer: 0, explain: 'Divide top and bottom by 6 to get 1/2.' },
            ],
          },
        ],
      },
    ],

    'junior-secondary': [
      {
        id: 'js-science', name: 'Integrated Science', icon: '🔬', description: 'Matter, energy, living things and more.',
        topics: [
          {
            id: 'js-sci-states', title: 'States of Matter', minutes: 12,
            sections: [
              {
                heading: 'Solids, liquids and gases',
                body: [
                  'Matter is anything that has mass and takes up space. It exists mainly in three states: **solid**, **liquid** and **gas**.',
                  'In a solid the particles are packed tightly in fixed positions, so a solid keeps its shape and volume. In a liquid the particles are close but slide past each other, so a liquid takes the shape of its container but keeps its volume. In a gas the particles are far apart and move quickly in all directions, so a gas fills its container.',
                ],
                example: 'Ice, water and steam are the same substance, water, in three different states.',
                terms: [{ term: 'Particle', meaning: 'A tiny piece that matter is made of.' }, { term: 'Volume', meaning: 'The amount of space something takes up.' }],
                check: { q: 'Which state of matter fills its whole container?', options: ['Solid', 'Liquid', 'Gas'], answer: 2, explain: 'Gas particles are far apart and move in all directions, so a gas spreads to fill its container.' },
              },
              {
                heading: 'Changes of state',
                body: [
                  'Heating or cooling can change the state of matter. **Melting** is solid to liquid. **Freezing** is liquid to solid. **Evaporation** (or boiling) is liquid to gas. **Condensation** is gas to liquid.',
                  'During these changes the substance stays the same. Only the energy and arrangement of the particles change.',
                ],
                example: 'At normal pressure, ice melts at 0°C and water boils at 100°C.',
                check: { q: 'What is the change from gas to liquid called?', options: ['Evaporation', 'Condensation', 'Melting'], answer: 1, explain: 'Gas turning into liquid is condensation.' },
              },
              {
                heading: 'States of matter in everyday life',
                body: [
                  'Clothes dry because water **evaporates** from them into the air. Water droplets form on a cold bottle because water vapour in the air **condenses** on the cold surface.',
                  'Smells spread across a room because gas particles move in all directions and mix with the air.',
                ],
                example: 'A wet cloth dries faster in the sun than in the shade because heat gives the water particles energy to escape.',
                check: { q: 'Why do water droplets form on the outside of a cold bottle?', options: ['Water leaks through the glass', 'Water vapour in the air condenses on it', 'The bottle melts'], answer: 1, explain: 'Water vapour from the air cools on the cold surface and condenses into liquid droplets.' },
              },
            ],
            summary: ['Matter has three main states: solid, liquid and gas.', 'Melting, freezing, evaporation and condensation are changes of state.', 'The substance stays the same during a change of state.'],
            tips: ['Link each state to how its particles are arranged.', 'Learn the names of the four changes of state and the direction of each.'],
            quiz: [
              { q: 'In which state are particles packed tightly in fixed positions?', options: ['Gas', 'Solid', 'Liquid'], answer: 1, explain: 'Solids have particles in fixed positions.' },
              { q: 'What is the change from solid to liquid called?', options: ['Freezing', 'Melting', 'Condensation'], answer: 1, explain: 'Solid to liquid is melting.' },
              { q: 'Which state has no fixed shape but has a fixed volume?', options: ['Liquid', 'Solid', 'Gas'], answer: 0, explain: 'A liquid takes the shape of its container but keeps its volume.' },
              { q: 'At normal pressure, pure water boils at', options: ['0°C', '50°C', '100°C'], answer: 2, explain: 'Pure water boils at 100°C at normal pressure.' },
              { q: 'Why does a wet cloth dry in the sun?', options: ['Water evaporates', 'Water freezes', 'Water melts'], answer: 0, explain: 'Heat makes the water evaporate into the air.' },
            ],
          },
        ],
      },
    ],

    'senior-secondary': [
      {
        id: 'ss-maths', name: 'Mathematics', icon: '📐', description: 'Algebra, geometry, statistics and more.',
        topics: [
          {
            id: 'ss-math-quad', title: 'Quadratic Equations', minutes: 15,
            sections: [
              {
                heading: 'Standard form',
                body: ['A **quadratic equation** has the form **ax² + bx + c = 0**, where a, b and c are numbers and a is not zero.', 'It can have two different solutions (called roots), one repeated root, or no real roots.'],
                example: 'In x² − 5x + 6 = 0, a = 1, b = −5 and c = 6.',
                terms: [{ term: 'Root', meaning: 'A value of x that makes the equation true.' }],
                check: { q: 'Which of these is a quadratic equation?', options: ['3x + 2 = 0', 'x² − 4 = 0', 'x³ + x = 0'], answer: 1, explain: 'A quadratic equation has x² as its highest power.' },
              },
              {
                heading: 'Solving by factorisation',
                body: ['Find two numbers that multiply to give c and add to give b. Write them in brackets, then set each bracket equal to zero.'],
                example: 'x² − 5x + 6 = 0. The numbers are −2 and −3 (product 6, sum −5). So (x − 2)(x − 3) = 0, which gives x = 2 or x = 3.',
                check: { q: 'Solve x² − 7x + 12 = 0.', options: ['x = 3 or x = 4', 'x = −3 or x = −4', 'x = 2 or x = 6'], answer: 0, explain: '(−3) × (−4) = 12 and (−3) + (−4) = −7, so (x − 3)(x − 4) = 0, giving x = 3 or x = 4.' },
              },
              {
                heading: 'The quadratic formula',
                body: ['When factorising is hard, use **x = (−b ± √(b² − 4ac)) / 2a**.', 'The part b² − 4ac is the **discriminant**. If it is positive there are two real roots, if it is zero there is one repeated root, and if it is negative there are no real roots.'],
                example: '2x² + 3x − 2 = 0 has a = 2, b = 3, c = −2. The discriminant is 9 + 16 = 25. So x = (−3 ± 5) / 4, which gives x = 1/2 or x = −2.',
                terms: [{ term: 'Discriminant', meaning: 'b² − 4ac. It tells how many real roots there are.' }],
                check: { q: 'What is the discriminant of x² + 2x + 1 = 0?', options: ['0', '4', '−4'], answer: 0, explain: 'b² − 4ac = 2² − 4(1)(1) = 4 − 4 = 0.' },
              },
            ],
            summary: ['A quadratic equation has the form ax² + bx + c = 0.', 'Factorise or use the quadratic formula to find the roots.', 'The discriminant shows how many real roots exist.'],
            tips: ['Always move every term to one side so the equation equals zero.', 'Check your roots by substituting them back into the equation.'],
            quiz: [
              { q: 'In 3x² − 2x + 7 = 0, what is c?', options: ['3', '−2', '7'], answer: 2, explain: 'c is the constant term, 7.' },
              { q: 'Solve x² − 9 = 0.', options: ['x = 3 only', 'x = 3 or x = −3', 'x = 9'], answer: 1, explain: 'x² = 9, so x = 3 or x = −3.' },
              { q: 'Solve (x + 1)(x − 4) = 0.', options: ['x = −1 or x = 4', 'x = 1 or x = −4', 'x = 4 only'], answer: 0, explain: 'Set each bracket to zero: x = −1 or x = 4.' },
              { q: 'If the discriminant is negative, the equation has', options: ['two real roots', 'one repeated root', 'no real roots'], answer: 2, explain: 'A negative discriminant means no real roots.' },
              { q: 'Solve x² + 5x + 6 = 0.', options: ['x = −2 or x = −3', 'x = 2 or x = 3', 'x = −1 or x = −6'], answer: 0, explain: '(x + 2)(x + 3) = 0, so x = −2 or x = −3.' },
            ],
          },
        ],
      },
    ],

    'eight-four-four': [
      {
        id: 'f-chem', name: 'Chemistry', icon: '🧪', description: 'Matter, atoms, reactions and the periodic table.',
        topics: [
          {
            id: 'f2-chem-atom', title: 'Atomic Structure', minutes: 14,
            sections: [
              {
                heading: 'Inside the atom',
                body: ['An **atom** is the smallest part of an element that still has the properties of that element. It has a small, dense **nucleus** in the centre containing **protons** (positive) and **neutrons** (no charge). **Electrons** (negative) move around the nucleus in energy levels.', 'In a neutral atom the number of protons equals the number of electrons, so the charges cancel.'],
                example: 'A carbon atom has 6 protons and 6 electrons, so it is neutral.',
                terms: [{ term: 'Nucleus', meaning: 'The centre of the atom, made of protons and neutrons.' }],
                check: { q: 'Which particle has a negative charge?', options: ['Proton', 'Neutron', 'Electron'], answer: 2, explain: 'Electrons are negative. Protons are positive and neutrons are neutral.' },
              },
              {
                heading: 'Atomic number and mass number',
                body: ['The **atomic number** (Z) is the number of protons. It identifies the element. The **mass number** (A) is the number of protons plus neutrons.', 'Number of neutrons = mass number − atomic number.'],
                example: 'Sodium has atomic number 11 and mass number 23. It has 11 protons, 11 electrons and 23 − 11 = 12 neutrons.',
                check: { q: 'An atom has atomic number 8 and mass number 16. How many neutrons does it have?', options: ['8', '16', '24'], answer: 0, explain: 'Neutrons = 16 − 8 = 8.' },
              },
              {
                heading: 'Electron arrangement',
                body: ['Electrons fill the energy levels from the inside out. The first level holds up to **2** electrons and the second holds up to **8**. For the first 20 elements the third level also holds up to **8** at first.', 'We write the arrangement as numbers separated by commas.'],
                example: 'Sodium (11 electrons) is 2, 8, 1. Chlorine (17 electrons) is 2, 8, 7.',
                check: { q: 'What is the electron arrangement of magnesium (atomic number 12)?', options: ['2, 8, 2', '2, 10', '8, 4'], answer: 0, explain: 'Fill 2, then 8, and put the remaining 2 electrons in the third level.' },
              },
            ],
            summary: ['Atoms have a nucleus (protons and neutrons) and electrons around it.', 'Atomic number = protons. Mass number = protons + neutrons.', 'Electrons fill levels as 2, 8, 8 for the first 20 elements.'],
            tips: ['Memorise the charge and position of the three particles.', 'Practise writing electron arrangements for elements 1 to 20.'],
            quiz: [
              { q: 'Where are protons and neutrons found?', options: ['In the nucleus', 'In the energy levels', 'Outside the atom'], answer: 0, explain: 'They are in the nucleus.' },
              { q: 'The atomic number is the number of', options: ['neutrons', 'protons', 'protons plus neutrons'], answer: 1, explain: 'Atomic number = number of protons.' },
              { q: 'An atom has 17 protons and mass number 35. How many neutrons?', options: ['17', '18', '35'], answer: 1, explain: '35 − 17 = 18.' },
              { q: 'How many electrons can the first energy level hold?', options: ['2', '8', '18'], answer: 0, explain: 'The first level holds a maximum of 2 electrons.' },
              { q: 'What is the electron arrangement of an atom with 9 electrons?', options: ['2, 7', '9', '2, 8, 1'], answer: 0, explain: '2 + 7 = 9.' },
            ],
          },
        ],
      },
    ],

    'tvet': [
      {
        id: 'tv-accounts', name: 'Accounting', icon: '📒', description: 'Record, summarise and understand business money.',
        topics: [
          {
            id: 'tv-acc-equation', title: 'The Accounting Equation', minutes: 12,
            sections: [
              {
                heading: 'Assets, liabilities and capital',
                body: ['**Assets** are things a business owns that have value, such as cash, stock and equipment. **Liabilities** are what the business owes to others, such as loans and unpaid bills. **Capital** (owner’s equity) is what the owner has invested in the business.'],
                example: 'Wanjiru’s shop owns cash and stock worth KSh 500,000 and owes a supplier KSh 200,000. Assets = KSh 500,000 and liabilities = KSh 200,000.',
                terms: [{ term: 'Asset', meaning: 'Something the business owns.' }, { term: 'Liability', meaning: 'Something the business owes.' }],
                check: { q: 'Which of these is a liability?', options: ['Shop equipment', 'A bank loan', 'Cash in hand'], answer: 1, explain: 'A loan is money the business owes, so it is a liability.' },
              },
              {
                heading: 'The accounting equation',
                body: ['The accounting equation says: **Assets = Liabilities + Capital**. It must always balance.', 'Rearranged, Capital = Assets − Liabilities.'],
                example: 'For the shop: Capital = 500,000 − 200,000 = KSh 300,000.',
                check: { q: 'Assets are KSh 800,000 and liabilities are KSh 300,000. What is the capital?', options: ['KSh 1,100,000', 'KSh 500,000', 'KSh 300,000'], answer: 1, explain: 'Capital = 800,000 − 300,000 = KSh 500,000.' },
              },
              {
                heading: 'How transactions change the equation',
                body: ['Every transaction keeps the equation balanced. Buying equipment with cash increases one asset and decreases another, so total assets do not change. Buying stock on credit increases assets (stock) and liabilities (creditors) by the same amount.'],
                example: 'Buying goods worth KSh 20,000 on credit: assets increase by 20,000 and liabilities increase by 20,000.',
                check: { q: 'The owner adds KSh 50,000 cash to the business. What increases?', options: ['Cash and capital', 'Liabilities only', 'Nothing'], answer: 0, explain: 'The business gets more cash (an asset) and the owner’s capital rises by the same amount.' },
              },
            ],
            summary: ['Assets = Liabilities + Capital.', 'Capital = Assets − Liabilities.', 'Every transaction leaves the equation balanced.'],
            tips: ['Always check that both sides of the equation are equal after a transaction.', 'Sort each item into asset, liability or capital before you calculate.'],
            quiz: [
              { q: 'The accounting equation is', options: ['Assets = Liabilities + Capital', 'Assets = Capital − Liabilities', 'Liabilities = Assets + Capital'], answer: 0, explain: 'Assets = Liabilities + Capital.' },
              { q: 'A business has assets of KSh 400,000 and capital of KSh 250,000. What are the liabilities?', options: ['KSh 650,000', 'KSh 150,000', 'KSh 250,000'], answer: 1, explain: 'Liabilities = 400,000 − 250,000 = KSh 150,000.' },
              { q: 'Which of these is an asset?', options: ['Money owed to a supplier', 'A delivery van', 'The owner’s capital'], answer: 1, explain: 'A delivery van is owned by the business and has value.' },
              { q: 'Buying a table with cash will', options: ['increase total assets', 'decrease capital', 'change one asset into another'], answer: 2, explain: 'Cash goes down and furniture goes up, so total assets stay the same.' },
              { q: 'Capital equals', options: ['Assets + Liabilities', 'Assets − Liabilities', 'Liabilities − Assets'], answer: 1, explain: 'Capital = Assets − Liabilities.' },
            ],
          },
        ],
      },
    ],

    'university': [
      {
        id: 'un-algorithms', name: 'Algorithms', icon: '💻', description: 'Computer science: how to solve problems efficiently.',
        topics: [
          {
            id: 'un-cs-bigo', title: 'Big O Notation', minutes: 15,
            sections: [
              {
                heading: 'What Big O measures',
                body: ['**Big O notation** describes how the running time (or memory use) of an algorithm grows as the input size **n** grows. It ignores constants and smaller terms and focuses on the part that grows fastest.', 'We usually describe the **worst case**, because it gives a guarantee.'],
                example: 'An algorithm that does 3n + 5 steps is O(n). For large n the 3n term dominates, and constants are ignored.',
                terms: [{ term: 'n', meaning: 'The size of the input.' }],
                check: { q: 'What does n usually stand for in Big O?', options: ['The input size', 'The number of lines of code', 'The running time in seconds'], answer: 0, explain: 'n is the size of the input.' },
              },
              {
                heading: 'Common growth rates',
                body: ['From slowest to fastest growth: **O(1)** constant, **O(log n)** logarithmic, **O(n)** linear, **O(n log n)**, **O(n²)** quadratic and **O(2ⁿ)** exponential.'],
                example: 'Reading array[i] is O(1). Binary search on a sorted array is O(log n). Scanning a list for a value is O(n). Comparing every pair of items is O(n²).',
                check: { q: 'Binary search on a sorted array is', options: ['O(n)', 'O(log n)', 'O(n²)'], answer: 1, explain: 'Each step halves the search range, giving O(log n).' },
              },
              {
                heading: 'Reading Big O from code',
                body: ['Count how the number of operations grows with n. A single loop over n items is O(n). Two loops nested inside each other, both over n items, do n × n work, so O(n²). Loops that run one after the other add up: O(n) + O(n) is still O(n).'],
                example: 'for i in 1..n: for j in 1..n: do_work()   // n × n steps, so O(n²)',
                check: { q: 'Two separate (not nested) loops over n items each give', options: ['O(n²)', 'O(n)', 'O(log n)'], answer: 1, explain: 'n + n = 2n, and constants are dropped, so O(n).' },
              },
            ],
            summary: ['Big O describes how cost grows as n grows.', 'Drop constants and smaller terms.', 'Nested loops usually multiply; sequential loops add.'],
            tips: ['Practise reading loops and counting how many times the inner work runs.', 'Remember the order: O(1), O(log n), O(n), O(n log n), O(n²), O(2ⁿ).'],
            quiz: [
              { q: 'Which grows fastest for large n?', options: ['O(n)', 'O(n²)', 'O(log n)'], answer: 1, explain: 'n² grows faster than n or log n.' },
              { q: 'Simplify O(3n + 10).', options: ['O(n)', 'O(3n)', 'O(10)'], answer: 0, explain: 'Drop the constant factor and the smaller term.' },
              { q: 'A nested loop where both loops run n times is', options: ['O(n)', 'O(n²)', 'O(2n)'], answer: 1, explain: 'n × n = n² operations.' },
              { q: 'Accessing one array element by its index is', options: ['O(1)', 'O(n)', 'O(log n)'], answer: 0, explain: 'It takes the same time however long the array is.' },
              { q: 'Big O usually describes', options: ['the exact time in seconds', 'how cost grows with input size', 'how much RAM is installed'], answer: 1, explain: 'It describes growth, not exact timings.' },
            ],
          },
        ],
      },
    ],
  };

  window.AtlasLearnContent = { levels, subjects };
}());
