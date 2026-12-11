const icons = {
  home: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1V10Z"/></svg>',
  explore: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m16 16 4 4M8 11h6m-3-3v6"/></svg>',
  categories: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="8" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/><rect x="13" y="13" width="8" height="8" rx="2"/></svg>',
  premium: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 2.4 5 5.5.8-4 3.9.9 5.5-4.8-2.6-4.8 2.6.9-5.5-4-3.9 5.5-.8L12 3Z"/></svg>',
  rewards: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="5"/><path d="m8 12-1 9 5-3 5 3-1-9"/></svg>',
  leaderboard: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 20V10h4v10M10 20V4h4v16m1 0v-8h4v8M3 20h18"/></svg>',
  profile: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>',
  settings: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.7a8 8 0 0 1-1.7 1l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.7-1l-1.7.7-1.4-2.4 1.4-1.1a7 7 0 0 1 0-2l-1.4-1.1 1.4-2.4 1.7.7a8 8 0 0 1 1.7-1l.3-1.8h2.8l.3 1.8a8 8 0 0 1 1.7 1l1.7-.7 1.4 2.4-1.4 1.1a7 7 0 0 1 0 2Z" transform="translate(-1 -2)"/></svg>',
  search: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m16 16 4 4"/></svg>',
  clock: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>',
  bolt: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m13 2-9 12h7l-1 8 10-13h-7l1-7Z"/></svg>',
  trophy: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 21h8m-4-4v4m-6-18h12v5a6 6 0 0 1-12 0V3Zm0 3H3v2a4 4 0 0 0 4 4m10-6h4v2a4 4 0 0 1-4 4"/></svg>',
  check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 4 4L19 6"/></svg>',
  lock: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 1 1 8 0v3"/></svg>',
  book: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 19.5A1.5 1.5 0 0 1 5.5 18h13A1.5 1.5 0 0 1 20 19.5A1.5 1.5 0 0 1 18.5 21H15.5V4H8.5V21H5.5A1.5 1.5 0 0 1 4 19.5ZM8.5 5.5A1.5 1.5 0 0 0 7 7H5.5A1.5 1.5 0 0 0 4 8.5V19.5A1.5 1.5 0 0 0 5.5 21H7A1.5 1.5 0 0 0 8.5 19.5V14H16V19.5A1.5 1.5 0 0 0 17.5 21H19A1.5 1.5 0 0 0 20.5 19.5V8.5A1.5 1.5 0 0 0 19 7H17.5A1.5 1.5 0 0 0 16 5.5Z"/></svg>',
  sparkles: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3L13 7H17L14.5 9.5L12 11L9.5 9.5L7 7H11L13 3M12 17L13 21H17L14.5 18.5L12 17ZM12 13L13 17H17L14.5 14.5L12 13ZM12 7L13 11H17L14.5 8.5L12 7Z"/></svg>',
  chat: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 15V18c0 1.1-.9 2-2 2H5c-1.1 0-2-.9-2-2V5c0-1.1.9-2 2-2h14c1.1 0 2 .9 2 2v9zM2 8V5c0-.6.4-1 1-1h16c.6 0 1 .4 1 1v14c0 .6-.4 1-1 1H3c-.6 0-1-.4-1-1V8z"/></svg>',
  filter: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM3 12c0-1.1.9-2 2-2h14c1.1 0 2 .9 2 2v6H3z"/></svg>',
  sparkle: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2c-3.68 0-5.56 1.16-6.82 2.88C4.26 6.26 3 7.82 3 9.5S4.26 12.74 6.82 14.12C8.08 15.84 9.96 17 12 17s3.92-1.16 5.18-2.88C19.74 12.74 21 11.18 21 9.5s-1.26-3.24-3.82-4.62C17.56 3.16 15.68 2 12 2Zm0 14c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3Zm0-10c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3Z"/></svg>',
  chart: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 20v-6m4 6v4m-6-4h6M14 4v6m0 0h6m-6 0v6m-6-4V4m0 0h6M4 20h16"/></svg>',
  certificate: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 21a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H8ZM7 4h10a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1ZM7 4V2h10v2M17 4h2M17 4v2M7 4H5M5 4v2"/></svg>',
  help: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 12H9v2h2v-2zM12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm0-14c-3.3 0-6 2.7-6 6s2.7 6 6 6 6-2.7 6-6-2.7-6-6-6zm0 10c-2.2 0-4-1.8-4-4s1.8-4 4-4 4 1.8 4 4-1.8 4-4 4z"/></svg>',
  arrowRight: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-7-7 7 7-7 7"/></svg>',
  play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>',
  target: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>'
};

const categories = [
  { id: 'math', name: 'Mathematics', emoji: '∑', description: 'Patterns, numbers & logic' },
  { id: 'code', name: 'Programming', emoji: '</>', description: 'Code, concepts & computing' },
  { id: 'science', name: 'Science', emoji: '⚗', description: 'Discover how the world works' },
  { id: 'history', name: 'History', emoji: '⌛', description: 'People, places & the past' }
];

const quizzes = [
  { id: 'math-foundations', title: 'Math Foundations', category: 'math', difficulty: 'Easy', duration: 5, description: 'Build confidence with everyday numbers and patterns.', questions: [
    { prompt: 'What is 15% of 200?', options: ['20', '30', '35', '40'], answer: 1, explanation: '10% of 200 is 20 and 5% is 10, so 15% is 30.' },
    { prompt: 'Which number is a prime number?', options: ['21', '27', '29', '33'], answer: 2, explanation: '29 has no divisors other than 1 and itself.' },
    { prompt: 'A rectangle is 8 cm long and 5 cm wide. What is its area?', options: ['13 cm²', '26 cm²', '40 cm²', '80 cm²'], answer: 2, explanation: 'Area is length multiplied by width: 8 × 5 = 40 cm².' },
    { prompt: 'What is the next number in the sequence: 3, 6, 12, 24, …?', options: ['30', '36', '42', '48'], answer: 3, explanation: 'Each number doubles, so the next number is 24 × 2 = 48.' },
    { prompt: 'What is 7 × 8?', options: ['54', '56', '58', '64'], answer: 1, explanation: '7 multiplied by 8 equals 56.' }
  ] },
  { id: 'math-algebra', title: 'Algebra Essentials', category: 'math', difficulty: 'Medium', duration: 6, description: 'Put your equation-solving skills to the test.', questions: [
    { prompt: 'If 3x + 4 = 19, what is x?', options: ['3', '4', '5', '6'], answer: 2, explanation: 'Subtract 4 to get 3x = 15, then divide by 3. x = 5.' },
    { prompt: 'Which expression is equivalent to 2(a + 3)?', options: ['2a + 3', '2a + 6', 'a + 6', '5a'], answer: 1, explanation: 'Distribute 2 across both terms: 2 × a + 2 × 3 = 2a + 6.' },
    { prompt: 'What is the value of y when y/4 = 7?', options: ['11', '21', '28', '32'], answer: 2, explanation: 'Multiply both sides by 4: y = 28.' },
    { prompt: 'Which is the slope of the line y = 5x - 2?', options: ['-2', '2', '5', '-5'], answer: 2, explanation: 'In y = mx + b, the coefficient m is the slope. Here, m = 5.' },
    { prompt: 'Solve: 2x - 6 = 10.', options: ['2', '4', '8', '16'], answer: 2, explanation: 'Add 6 to both sides to get 2x = 16, then x = 8.' }
  ] },
  { id: 'code-basics', title: 'Coding Fundamentals', category: 'code', difficulty: 'Easy', duration: 5, description: 'Explore the building blocks behind everyday software.', questions: [
    { prompt: 'What does a variable do in a program?', options: ['Stores a value', 'Deletes a file', 'Draws a picture', 'Connects to Wi-Fi'], answer: 0, explanation: 'A variable is a named place to store a value a program can use.' },
    { prompt: 'Which is commonly used to repeat a block of code?', options: ['A loop', 'A comment', 'A string', 'A constant'], answer: 0, explanation: 'A loop repeats its block while a condition is met or for a set number of times.' },
    { prompt: 'What is HTML primarily used to describe?', options: ['Page structure', 'Image editing', 'Network routing', 'Database backups'], answer: 0, explanation: 'HTML provides the structure and meaning of content on a web page.' },
    { prompt: 'What does a Boolean value represent?', options: ['A whole number', 'True or false', 'A paragraph', 'A date and time'], answer: 1, explanation: 'A Boolean has one of two values: true or false.' },
    { prompt: 'Which symbol commonly begins a single-line comment in JavaScript?', options: ['//', '<!--', '**', '##'], answer: 0, explanation: 'In JavaScript, // begins a single-line comment.' }
  ] },
  { id: 'code-web', title: 'How the Web Works', category: 'code', difficulty: 'Medium', duration: 6, description: 'From browser requests to the pages you see.', questions: [
    { prompt: 'What does HTTPS add to HTTP?', options: ['Encrypted communication', 'Larger images', 'Faster typing', 'Offline storage'], answer: 0, explanation: 'HTTPS uses TLS to encrypt data exchanged between the browser and server.' },
    { prompt: 'What does a DNS lookup help a browser find?', options: ['A server IP address', 'A password', 'A page font', 'A screen size'], answer: 0, explanation: 'DNS translates a domain name into an IP address that identifies a server.' },
    { prompt: 'Which language is used to style web pages?', options: ['CSS', 'SQL', 'Bash', 'Markdown'], answer: 0, explanation: 'CSS controls the presentation and layout of web page content.' },
    { prompt: 'What is a web browser?', options: ['Software that requests and displays web content', 'A type of database', 'A programming language', 'An internet cable'], answer: 0, explanation: 'A browser requests resources from the web and renders them for people.' },
    { prompt: 'What does responsive design help a page do?', options: ['Adapt to different screen sizes', 'Avoid all images', 'Run without a browser', 'Store passwords'], answer: 0, explanation: 'Responsive layouts adapt to screens of different sizes and orientations.' }
  ] },
  { id: 'science-space', title: 'Our Solar System', category: 'science', difficulty: 'Easy', duration: 5, description: 'Take a quick tour of our cosmic neighborhood.', questions: [
    { prompt: 'Which planet is closest to the Sun?', options: ['Venus', 'Mercury', 'Earth', 'Mars'], answer: 1, explanation: 'Mercury is the innermost planet in our solar system.' },
    { prompt: 'What is the largest planet in our solar system?', options: ['Saturn', 'Neptune', 'Jupiter', 'Earth'], answer: 2, explanation: 'Jupiter is the largest planet by both diameter and mass.' },
    { prompt: 'What do we call a rocky object that enters Earth’s atmosphere and glows?', options: ['Meteor', 'Comet', 'Asteroid belt', 'Nebula'], answer: 0, explanation: 'The streak of light is a meteor; if a piece reaches the ground, it is a meteorite.' },
    { prompt: 'What causes the phases of the Moon?', options: ['Earth’s shadow every night', 'The changing view of its sunlit half', 'Clouds in space', 'The Moon changing shape'], answer: 1, explanation: 'We see different portions of the Moon’s sunlit half as it orbits Earth.' },
    { prompt: 'Which planet is known for its prominent rings?', options: ['Mars', 'Venus', 'Saturn', 'Mercury'], answer: 2, explanation: 'Saturn has an extensive and easily visible ring system.' }
  ] },
  { id: 'science-biology', title: 'Living Systems', category: 'science', difficulty: 'Medium', duration: 6, description: 'Discover the remarkable systems within living things.', questions: [
    { prompt: 'Which cell structure contains most genetic information?', options: ['Nucleus', 'Cell wall', 'Ribosome', 'Vacuole'], answer: 0, explanation: 'In eukaryotic cells, most DNA is held in the nucleus.' },
    { prompt: 'What process do plants use to turn sunlight into chemical energy?', options: ['Respiration', 'Photosynthesis', 'Fermentation', 'Digestion'], answer: 1, explanation: 'Photosynthesis uses light energy to make sugars from carbon dioxide and water.' },
    { prompt: 'Which molecule carries genetic instructions in most organisms?', options: ['DNA', 'Glucose', 'Chlorophyll', 'Water'], answer: 0, explanation: 'DNA stores the hereditary instructions used in the development and function of organisms.' },
    { prompt: 'What is the basic structural unit of living things?', options: ['Atom', 'Organ', 'Cell', 'Tissue'], answer: 2, explanation: 'The cell is the basic structural and functional unit of life.' },
    { prompt: 'Which organ pumps blood around the human body?', options: ['Lung', 'Heart', 'Kidney', 'Liver'], answer: 1, explanation: 'The heart pumps blood through the body’s circulatory system.' }
  ] },
  { id: 'history-ancient', title: 'Ancient Civilizations', category: 'history', difficulty: 'Easy', duration: 5, description: 'Meet the early cultures that shaped our world.', questions: [
    { prompt: 'Along which river did ancient Egyptian civilization flourish?', options: ['Nile', 'Tigris', 'Danube', 'Amazon'], answer: 0, explanation: 'The Nile’s seasonal floods helped sustain ancient Egyptian agriculture.' },
    { prompt: 'Which ancient civilization developed cuneiform writing?', options: ['Sumerians', 'Romans', 'Vikings', 'Aztecs'], answer: 0, explanation: 'Sumerians in Mesopotamia developed one of the earliest known writing systems, cuneiform.' },
    { prompt: 'The ancient city of Athens is located in which modern country?', options: ['Italy', 'Greece', 'Egypt', 'Turkey'], answer: 1, explanation: 'Athens is the capital of modern Greece.' },
    { prompt: 'What was the main material used to build the Roman Colosseum?', options: ['Concrete and stone', 'Wood and clay', 'Glass and steel', 'Mud brick'], answer: 0, explanation: 'The Colosseum was built from materials including Roman concrete, travertine, and tuff.' },
    { prompt: 'Which civilization built Machu Picchu?', options: ['Maya', 'Inca', 'Olmec', 'Phoenician'], answer: 1, explanation: 'Machu Picchu was built by the Inca in the Andes of present-day Peru.' }
  ] },
  { id: 'history-modern', title: 'A Turning Point: 20th Century', category: 'history', difficulty: 'Hard', description: 'Connect the events that reshaped the modern era.', duration: 6, questions: [
    { prompt: 'In which year did the first human land on the Moon?', options: ['1959', '1965', '1969', '1972'], answer: 2, explanation: 'Apollo 11 landed on the Moon in July 1969.' },
    { prompt: 'The United Nations was founded in which year?', options: ['1919', '1939', '1945', '1955'], answer: 2, explanation: 'The UN officially came into existence on October 24, 1945.' },
    { prompt: 'Which wall became a symbol of the Cold War division of Berlin?', options: ['Great Wall', 'Berlin Wall', 'Hadrian’s Wall', 'Western Wall'], answer: 1, explanation: 'The Berlin Wall divided East and West Berlin from 1961 until 1989.' },
    { prompt: 'In which year did India gain independence from British rule?', options: ['1937', '1942', '1947', '1950'], answer: 2, explanation: 'India became independent on August 15, 1947.' },
    { prompt: 'Which 20th-century agreement established the European Economic Community?', options: ['Treaty of Rome', 'Treaty of Versailles', 'Treaty of Utrecht', 'Treaty of Paris'], answer: 0, explanation: 'The 1957 Treaty of Rome established the European Economic Community.' }
  ] },
  { id: 'premium-ai', title: 'AI & Machine Learning', category: 'code', difficulty: 'Hard', premium: true, description: 'Explore the ideas behind modern intelligent systems.', duration: 8, questions: [
    { prompt: 'What does a training dataset help a supervised learning model do?', options: ['Learn relationships between examples and labels', 'Replace its processor', 'Encrypt all network traffic', 'Create a new programming language'], answer: 0, explanation: 'A supervised model learns patterns by comparing examples with their known labels.' },
    { prompt: 'What is overfitting?', options: ['A model learns training details too specifically and generalizes poorly', 'A model has no parameters', 'A dataset contains only images', 'A model runs without data'], answer: 0, explanation: 'An overfit model performs well on training data but poorly on new examples.' },
    { prompt: 'In a neural network, what is a weight?', options: ['A learned value that influences a connection', 'A file format', 'The number of rows in a table', 'A type of monitor'], answer: 0, explanation: 'Weights are learned parameters that determine how strongly inputs influence a neuron.' },
    { prompt: 'Why is a test dataset kept separate from training?', options: ['To estimate performance on unseen data', 'To make training take longer', 'To hide the model architecture', 'To reduce the number of labels'], answer: 0, explanation: 'Unseen test data helps measure how well a model generalizes beyond its training examples.' },
    { prompt: 'What does a classification model predict?', options: ['A category or class', 'Only a paragraph', 'A database schema', 'A network cable length'], answer: 0, explanation: 'Classification predicts a discrete label, such as a category or class.' }
  ] }
];

const navItems = [
  ['home', 'Home', 'home'],
  ['learn', 'Learn by level', 'book'],
  ['explore-subjects', 'Explore Subjects', 'book'],
  ['explore', 'Quizzes', 'play'],
  ['ai-chat', 'AI Tutor', 'sparkles'],
  ['analytics', 'My Progress', 'chart'],
  ['rewards', 'Achievements', 'trophy'],
  ['certificates', 'Certificates', 'certificate'],
  ['premium', 'Premium', 'premium'],
  ['settings', 'Settings', 'settings'],
  ['help', 'Help & Support', 'help']
];
const storageKey = 'atlas-learn-demo-v1';
const accountCacheKey = userId => `atlas-learn-account-cache-v1-${userId}`;
const membershipConfig = {
  currency: 'USD',
  prices: { monthly: 4.99, yearly: 39.99 },
  freeMonthlyQuizLimit: 10,
  // Question count is intentionally governed by the selected question pool,
  // provider limits and the browser rather than a UI-only entitlement cap.
  freeQuizQuestionLimit: null,
  premiumQuizQuestionLimit: null
};
let storageReadFailed = false;
let membershipMigrationNeeded = false;
const defaultState = {
  profile: {
    name: 'Alex Morgan', email: '', avatar: 'AM', signedIn: true, membership: null, membershipStartedAt: '', membershipExpiresAt: '',
    education: {
      countryId: 'KE', countryName: 'Kenya', curriculumId: '', levelId: '', gradeId: '',
      preferredSubjectIds: [], recentSubjectIds: [], pathwayId: '', combinationId: '',
      facultyId: '', programmeId: '', academicYearId: '', semesterId: '', subjectId: '', topicId: ''
    }
  },
  settings: {
    theme: 'system', font: 'System', fontSize: 15, notifications: false, dailyGoal: 10,
    reminderTime: '18:00', quietStart: '21:00', quietEnd: '08:00',
    inAppNotifications: true, pushNotifications: false, emailNotifications: false,
    automationContinue: true, automationGoal: true, automationStreak: true, automationChallenge: true,
    automationReview: true, automationRecommendation: true, automationWeekly: true, automationExam: true, automationBadges: true,
    sound: false, voiceFeedback: false, feedbackMuted: false, reducedMotion: false, quizHintsDismissed: false
  },
  stats: { xp: 0, points: 0, quizzes: 0, correct: 0, streak: 0, lastActiveDate: '', activeDates: [], completedChallenges: [] },
  history: [],
  certificates: [],
  customQuestions: [],
  quizAttempts: [],
  questionStats: {},
  questionStatsLocal: {},
  reviewSchedule: {},
  verifiedQuestionStats: {},
  verifiedActivityDates: [],
  topicPerformance: {},
  membershipUsage: { month: '', quizzesStarted: 0 },
  topicCompletions: [],
  engagementSummary: null,
  dailyChallengeAttempts: [],
  pendingValidatedAttempts: [],
  localBadges: [],
  localBadges: [],
  examPlan: null,
  streakFreezeWeeks: []
};

function loadState(sourceKey = storageKey) {
  try {
    const raw = localStorage.getItem(sourceKey);
    if (!raw) return structuredClone(defaultState);
    const saved = JSON.parse(raw);
    const restored = {
      ...structuredClone(defaultState),
      ...saved,
      profile: { ...defaultState.profile, ...saved.profile },
      settings: { ...defaultState.settings, ...saved.settings },
      stats: { ...defaultState.stats, ...saved.stats },
      history: Array.isArray(saved.history) ? saved.history : [],
      certificates: Array.isArray(saved.certificates) ? saved.certificates : [],
      customQuestions: Array.isArray(saved.customQuestions) ? saved.customQuestions : [],
      quizAttempts: Array.isArray(saved.quizAttempts) ? saved.quizAttempts : [],
      questionStats: saved.questionStats && typeof saved.questionStats === 'object' ? saved.questionStats : {},
      questionStatsLocal: saved.questionStatsLocal && typeof saved.questionStatsLocal === 'object'
        ? saved.questionStatsLocal
        : (saved.questionStats && typeof saved.questionStats === 'object' ? saved.questionStats : {}),
      reviewSchedule: saved.reviewSchedule && typeof saved.reviewSchedule === 'object' ? saved.reviewSchedule : {},
      verifiedQuestionStats: saved.verifiedQuestionStats && typeof saved.verifiedQuestionStats === 'object' ? saved.verifiedQuestionStats : {},
      verifiedActivityDates: Array.isArray(saved.verifiedActivityDates) ? saved.verifiedActivityDates : [],
      topicPerformance: saved.topicPerformance && typeof saved.topicPerformance === 'object' ? saved.topicPerformance : {},
      membershipUsage: saved.membershipUsage && typeof saved.membershipUsage === 'object'
        ? saved.membershipUsage : structuredClone(defaultState.membershipUsage),
      topicCompletions: Array.isArray(saved.topicCompletions) ? saved.topicCompletions : [],
      engagementSummary: saved.engagementSummary && typeof saved.engagementSummary === 'object' ? saved.engagementSummary : null,
      dailyChallengeAttempts: Array.isArray(saved.dailyChallengeAttempts) ? saved.dailyChallengeAttempts : [],
      pendingValidatedAttempts: Array.isArray(saved.pendingValidatedAttempts) ? saved.pendingValidatedAttempts : [],
      localBadges: Array.isArray(saved.localBadges) ? saved.localBadges : [],
      localBadges: Array.isArray(saved.localBadges) ? saved.localBadges : [],
      examPlan: saved.examPlan && typeof saved.examPlan === 'object' ? saved.examPlan : null,
      streakFreezeWeeks: Array.isArray(saved.streakFreezeWeeks) ? saved.streakFreezeWeeks.filter(item => /^\d{4}-\d{2}-\d{2}$/.test(item)).slice(-52) : []
    };
    const numberOrDefault = (value, fallback = 0) => Number.isFinite(Number(value)) ? Math.max(0, Number(value)) : fallback;
    restored.profile.name = typeof restored.profile.name === 'string' ? restored.profile.name.slice(0, 40) : defaultState.profile.name;
    restored.profile.email = typeof restored.profile.email === 'string' ? restored.profile.email.slice(0, 120) : '';
    restored.profile.membership = ['monthly', 'yearly'].includes(restored.profile.membership) ? restored.profile.membership : null;
    const savedEducation = saved.profile?.education && typeof saved.profile.education === 'object' ? saved.profile.education : {};
    restored.profile.education = { ...defaultState.profile.education, ...savedEducation };
    const education = restored.profile.education;
    education.countryId = typeof education.countryId === 'string' ? education.countryId.slice(0, 8) : 'KE';
    education.countryName = typeof education.countryName === 'string' ? education.countryName.slice(0, 80) : 'Kenya';
    education.levelId = AtlasEducation.getById(AtlasEducation.levels, education.levelId)?.id || '';
    education.curriculumId = AtlasEducation.getCurricula(education.levelId)
      .some(item => item.id === education.curriculumId) ? education.curriculumId : '';
    education.gradeId = AtlasEducation.getGrades(education.levelId, education.curriculumId)
      .some(item => item.id === education.gradeId) ? education.gradeId : '';
    education.pathwayId = AtlasEducation.pathways.some(item => item.id === education.pathwayId) ? education.pathwayId : '';
    const pathway = AtlasEducation.getById(AtlasEducation.pathways, education.pathwayId);
    education.combinationId = pathway?.combinations.some(item => item.id === education.combinationId) ? education.combinationId : '';
    education.facultyId = AtlasEducation.faculties.some(item => item.id === education.facultyId) ? education.facultyId : '';
    const faculty = AtlasEducation.university.find(item => item.id === education.facultyId);
    education.programmeId = faculty?.programmes.some(item => item.id === education.programmeId) ? education.programmeId : '';
    const programme = AtlasEducation.getProgramme(education.programmeId);
    education.academicYearId = programme?.units.some(item => item.academicYearId === education.academicYearId) ? education.academicYearId : '';
    education.gradeId = education.levelId === 'university' ? education.academicYearId : education.gradeId;
    education.semesterId = programme?.units.some(item => item.academicYearId === education.academicYearId && item.semesterId === education.semesterId)
      ? education.semesterId : '';
    if (education.levelId !== 'secondary' || education.curriculumId !== 'cbc-kenya') education.pathwayId = '';
    if (!education.pathwayId) education.combinationId = '';
    education.subjectId = typeof education.subjectId === 'string' ? education.subjectId.slice(0, 100) : '';
    education.topicId = typeof education.topicId === 'string' ? education.topicId.slice(0, 120) : '';
    const universityUnits = AtlasEducation.university.flatMap(item => item.programmes).flatMap(item => item.units);
    const allSubjects = [...AtlasEducation.subjects, ...universityUnits];
    education.preferredSubjectIds = Array.isArray(education.preferredSubjectIds)
      ? [...new Set(education.preferredSubjectIds.filter(id => typeof id === 'string' && allSubjects.some(item => item.id === id)))] : [];
    education.recentSubjectIds = Array.isArray(education.recentSubjectIds)
      ? [...new Set(education.recentSubjectIds.filter(id => typeof id === 'string' && (AtlasEducation.subjects.some(item => item.id === id) || AtlasEducation.university.some(f => f.programmes.some(p => p.units.some(u => u.id === id))))))].slice(0, 6) : [];
    const combination = AtlasEducation.pathways.flatMap(item => item.combinations).find(item => item.id === education.combinationId);
    const selectedGradeSubjects = education.levelId === 'university'
      ? AtlasEducation.getUnits(education.programmeId, education.academicYearId, education.semesterId)
      : AtlasEducation.getSubjectsForGrade(education.gradeId, combination?.subjectIds || []);
    if (!selectedGradeSubjects.some(item => item.id === education.subjectId)) {
      education.subjectId = '';
      education.topicId = '';
    } else if (!selectedGradeSubjects.find(item => item.id === education.subjectId).topics.some(item => item.id === education.topicId)) {
      education.topicId = '';
    }
    restored.profile.signedIn = Boolean(restored.profile.signedIn);
    restored.profile.membership = ['monthly', 'yearly'].includes(restored.profile.membership) ? restored.profile.membership : null;
    restored.profile.membershipStartedAt = typeof restored.profile.membershipStartedAt === 'string' && Number.isFinite(Date.parse(restored.profile.membershipStartedAt))
      ? restored.profile.membershipStartedAt
      : '';
    restored.profile.membershipExpiresAt = typeof restored.profile.membershipExpiresAt === 'string' && Number.isFinite(Date.parse(restored.profile.membershipExpiresAt))
      ? restored.profile.membershipExpiresAt
      : '';
    if (restored.profile.membership && (!restored.profile.membershipStartedAt || !restored.profile.membershipExpiresAt)) {
      restored.profile.membershipStartedAt = new Date().toISOString();
      restored.profile.membershipExpiresAt = membershipExpiry(restored.profile.membershipStartedAt, restored.profile.membership);
      membershipMigrationNeeded = true;
    } else if (!restored.profile.membership) {
      restored.profile.membershipStartedAt = '';
      restored.profile.membershipExpiresAt = '';
    }
    restored.settings.theme = ['system', 'light', 'dark'].includes(restored.settings.theme) ? restored.settings.theme : 'system';
    restored.settings.quizHintsDismissed = Boolean(restored.settings.quizHintsDismissed);
    restored.settings.fontSize = Math.min(18, Math.max(14, numberOrDefault(restored.settings.fontSize, defaultState.settings.fontSize)));
    restored.settings.notifications = Boolean(restored.settings.notifications);
    restored.settings.sound = Boolean(restored.settings.sound);
    restored.settings.voiceFeedback = Boolean(restored.settings.voiceFeedback);
    restored.settings.feedbackMuted = Boolean(restored.settings.feedbackMuted);
    restored.settings.reducedMotion = Boolean(restored.settings.reducedMotion);
    for (const key of ['xp', 'points', 'quizzes', 'correct', 'streak']) restored.stats[key] = numberOrDefault(restored.stats[key]);
    restored.stats.lastActiveDate = typeof restored.stats.lastActiveDate === 'string' ? restored.stats.lastActiveDate : '';
    restored.stats.activeDates = Array.isArray(restored.stats.activeDates) ? restored.stats.activeDates.filter(date => typeof date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(date)) : [];
    restored.stats.completedChallenges = Array.isArray(restored.stats.completedChallenges) ? restored.stats.completedChallenges.filter(id => typeof id === 'string') : [];
    restored.membershipUsage = {
      month: /^\d{4}-\d{2}$/.test(restored.membershipUsage.month) ? restored.membershipUsage.month : '',
      quizzesStarted: numberOrDefault(restored.membershipUsage.quizzesStarted)
    };
    restored.history = restored.history.filter(entry => entry && typeof entry === 'object' && typeof entry.title === 'string' && Number.isFinite(Date.parse(entry.date)))
      .map(entry => ({
        quizId: typeof entry.quizId === 'string' ? entry.quizId : '',
        title: entry.title.slice(0, 100),
        category: categories.some(category => category.id === entry.category) ? entry.category : '',
        correct: numberOrDefault(entry.correct),
        total: Math.max(1, numberOrDefault(entry.total, 1)),
        xp: numberOrDefault(entry.xp),
        premiumQuiz: Boolean(entry.premiumQuiz),
        date: entry.date,
        durationSeconds: entry.durationSeconds !== null && entry.durationSeconds !== undefined && Number.isFinite(Number(entry.durationSeconds))
          ? numberOrDefault(entry.durationSeconds) : null,
        attemptId: typeof entry.attemptId === 'string' ? entry.attemptId : ''
      })).slice(0, 100);
    restored.certificates = restored.certificates.filter(certificate =>
      certificate && typeof certificate.id === 'string' && /^[A-Z0-9-]{8,40}$/.test(certificate.id) &&
      typeof certificate.quizId === 'string' && typeof certificate.title === 'string' &&
      Number.isFinite(Date.parse(certificate.completionDate)) &&
      restored.history.some(entry => entry.quizId === certificate.quizId && entry.total > 0 && entry.correct === entry.total)
    ).map(certificate => ({
      id: certificate.id,
      quizId: certificate.quizId,
      title: certificate.title.slice(0, 100),
      course: typeof certificate.course === 'string' ? certificate.course.slice(0, 160) : '',
      studentName: typeof certificate.studentName === 'string' ? certificate.studentName.slice(0, 40) : restored.profile.name,
      achievement: 'Perfect Score',
      level: typeof certificate.level === 'string' ? certificate.level.slice(0, 40) : 'Mastery',
      completionDate: certificate.completionDate
    })).slice(0, 100);
    restored.customQuestions = restored.customQuestions
      .map(item => AtlasQuestionBank.validateQuestion(item))
      .filter(result => result.valid && !AtlasQuestionBank.questions.some(item => item.id === result.question.id))
      .map(result => result.question).slice(0, 500);
    restored.quizAttempts = restored.quizAttempts.filter(attempt =>
      attempt && typeof attempt.id === 'string' && typeof attempt.title === 'string' &&
      Array.isArray(attempt.questions) && Array.isArray(attempt.answers) &&
      attempt.questions.length > 0 && attempt.questions.length === attempt.answers.length &&
      Number.isFinite(Date.parse(attempt.completedAt))
    ).slice(0, 50);
    restored.topicPerformance = Object.fromEntries(Object.entries(restored.topicPerformance)
      .filter(([key, entries]) => typeof key === 'string' && Array.isArray(entries))
      .map(([key, entries]) => [key, entries.filter(entry => entry && ['beginner', 'intermediate', 'advanced'].includes(entry.difficulty) && typeof entry.correct === 'boolean' && Number.isFinite(Date.parse(entry.date))).slice(-20)]));
    restored.questionStats = Object.fromEntries(Object.entries(restored.questionStats)
      .filter(([id, entry]) => typeof id === 'string' && entry && typeof entry === 'object')
      .slice(-1000)
      .map(([id, entry]) => [id, {
        attempts: numberOrDefault(entry.attempts),
        correct: numberOrDefault(entry.correct),
        incorrect: numberOrDefault(entry.incorrect)
      }]));
    restored.questionStatsLocal = Object.fromEntries(Object.entries(restored.questionStatsLocal)
      .filter(([id, entry]) => typeof id === 'string' && entry && typeof entry === 'object')
      .slice(-1000)
      .map(([id, entry]) => [id, {
        attempts: numberOrDefault(entry.attempts),
        correct: numberOrDefault(entry.correct),
        incorrect: numberOrDefault(entry.incorrect)
      }]));
    const catalogSubjects = [...AtlasEducation.subjects, ...AtlasEducation.university.flatMap(faculty => faculty.programmes).flatMap(programme => programme.units)];
    const topicCompletions = new Map();
    for (const completion of restored.topicCompletions) {
      const subject = catalogSubjects.find(item => item.id === completion?.subjectId);
      if (!subject || !subject.topics.some(topic => topic.id === completion.topicId) ||
        typeof completion.contextKey !== 'string' || typeof completion.gradeId !== 'string' ||
        !Number.isFinite(Date.parse(completion.completedAt))) continue;
      if (!topicCompletions.has(completion.contextKey)) {
        topicCompletions.set(completion.contextKey, {
          contextKey: completion.contextKey,
          countryId: typeof completion.countryId === 'string' ? completion.countryId : '',
          curriculumId: typeof completion.curriculumId === 'string' ? completion.curriculumId : '',
          educationLevelId: typeof completion.educationLevelId === 'string' ? completion.educationLevelId : '',
          gradeId: completion.gradeId,
          subjectId: completion.subjectId,
          topicId: completion.topicId,
          combinationId: typeof completion.combinationId === 'string' ? completion.combinationId : '',
          title: typeof completion.title === 'string' ? completion.title.slice(0, 100) : subject.name,
          completedAt: completion.completedAt
        });
      }
    }
    restored.topicCompletions = [...topicCompletions.values()].slice(-1000);
    return restored;
  } catch (error) {
    console.error('Unable to read saved Atlas Learn demo data.', error);
    storageReadFailed = true;
    return structuredClone(defaultState);
  }
}

let state = loadState();
let activePage = 'home';
let educationStage = null;
let educationCatalogueTopicId = '';
let educationSearchQuery = '';
let educationTopicSearchQuery = '';
let educationSettingsDraft = null;
let activeQuiz = null;
let quizSession = null;
let quizBuilderDraft = null;
let quizBuilderPreviewQuestions = [];
let quizBuilderSearch = '';
let bankQuestionEditId = null;
let bankQuestionDeleteConfirmId = null;
let bankQuestionManagerOpen = false;
let timerId = null;
let selectedCategory = 'all';
let searchQuery = '';

// Subject discovery and AI state
let activeSubjectId = '';
let activeTopicId = '';
let activeSubtopicId = '';
let activeLessonId = '';
let subjectSearchQuery = '';
let subjectCatalogueLevel = 'all';
let subjectLibraryQuery = '';
let topicSearchQuery = '';
let universalSearchQuery = '';
const questionContentLoader = window.AtlasQuestionContent?.createLoader(
  window.fetch?.bind(window),
  'question-data/',
  ['primary|primary-math-upper']
);
const loadedQuestionSets = new Map();
const questionContentLoading = new Set();
const questionContentErrors = new Map();
const welcomeSeenPages = new Set();
let activeWelcomeKey = '';
let selectedTopicDifficulty = 'beginner';
let aiChatOpen = false;
let aiConversation = [];
let aiConversationId = '';
let aiCloudConversations = [];
let aiCloudConversationsLoaded = false;
let cloudSession = null;
let cloudAuthReady = false;
let cloudAuthSubscription = null;
let cloudSyncReady = false;
let cloudSyncPromise = null;
let cloudSyncTimer = null;
let cloudSyncPending = false;
let cloudSyncErrorShown = false;
let accountSessionPromise = null;
let accountSessionUserId = '';
let guestCleanupPendingUserId = '';
const localInstallId = (() => {
  try { return window.AtlasAccountSync?.installId?.() || `install-${Date.now()}-atlas-learn`; }
  catch (error) {
    console.warn('A stable local sync identifier could not be stored.', error);
    return `install-${Date.now()}-atlas-learn`;
  }
})();
let aiCloudLoading = false;
let aiRequestToken = 0;
let aiLastQuestion = '';
let aiAbortController = null;
let aiHistorySearch = '';
let aiHistoryMobileOpen = false;
let aiSearchResults = [];
let aiSearchLoading = false;
let aiHistorySearchTimer = null;
let aiLevel = 'intermediate';
let aiPending = false;
let aiLastError = null;
let askAtlasContext = null; // { kind: 'quiz'|'topic'|'lesson', question, context, level }
let analyticsFilters = { levelId: 'all', subjectId: 'all', topicId: 'all', range: '30' };
let leaderboardPeriod = 'weekly';
let leaderboardCategory = 'all';
let authMode = 'signin';
let selectedPremiumPlan = state.profile.membership || 'monthly';
let demoCheckoutOpen = false;
let membershipGate = null;
let membershipReturnPage = null;
let membershipGateReturnFocus = null;
let membershipExpiryTimer = null;
let certificatePreviewId = null;
let verificationId = null;
let reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
let systemThemeQuery = window.matchMedia('(prefers-color-scheme: dark)');

const main = document.getElementById('main-content');
const toastRegion = document.getElementById('toast-region');

function escapeHTML(value) {
  return String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
}
function initials(name) {
  return (name.trim().split(/\s+/).slice(0, 2).map(part => part[0] || '').join('') || 'AL').toUpperCase();
}
function persist() {
  try {
    const accountId = cloudSyncReady ? cloudSession?.user?.id : '';
    localStorage.setItem(accountId ? accountCacheKey(accountId) : storageKey, JSON.stringify(state));
    if (accountId) scheduleCloudSync();
    return true;
  } catch (error) {
    console.error('Unable to save Atlas Learn progress.', error);
    showToast('Your browser could not save this change. Check its storage settings.', 'warning');
    return false;
  }
}
if (membershipMigrationNeeded) persist();
function showToast(message, type = '') {
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = message;
  toastRegion.append(toast);
  window.setTimeout(() => toast.remove(), 3400);
}
function scheduleCloudSync() {
  if (!cloudSyncReady || !cloudSession?.user?.id || !window.AtlasAccountSync) return;
  if (cloudSyncPromise) {
    cloudSyncPending = true;
    return;
  }
  if (cloudSyncTimer) window.clearTimeout(cloudSyncTimer);
  cloudSyncTimer = window.setTimeout(() => {
    cloudSyncTimer = null;
    syncAccountSnapshot();
  }, 700);
}
async function syncAccountEngagementData(snapshot, expectedUserId) {
  const preferences = window.AtlasAccountSync.makeNotificationPreferences(snapshot);
  const preferenceResult = await window.AtlasCloud.saveEngagementPreferences(preferences, expectedUserId);
  if (preferenceResult?.error) throw new Error(preferenceResult.error.message || 'Your learning preferences could not be saved.');
  if (snapshot.examPlan?.subject && snapshot.examPlan?.examDate) {
    const planResult = await window.AtlasCloud.saveExamPlan(snapshot.examPlan, expectedUserId);
    if (planResult?.error) throw new Error(planResult.error.message || 'Your exam plan could not be saved.');
  }
}
async function verifyPendingAttempts() {
  if (!cloudSyncReady || !cloudSession?.user?.id) return false;
  for (const attempt of [...state.pendingValidatedAttempts]) {
    let response;
    try {
      response = attempt.dailyChallenge
        ? await window.AtlasCloud.completeDailyChallenge(attempt.answers, attempt.challengeDate, cloudSession.user.id)
        : await window.AtlasCloud.completeValidatedQuiz(
            attempt.quizId,
            attempt.answers,
            attempt.clientId,
            attempt.durationSeconds,
            cloudSession.user.id
          );
    } catch (error) {
      console.error('Atlas Learn could not verify a completed quiz.', error);
      showToast('Your result is saved locally. Server verification will retry when your connection is back.', 'warning');
      return false;
    }
    if (response?.error) {
      if (attempt.dailyChallenge && response.error.message === 'Challenge date has passed') {
        state.pendingValidatedAttempts = state.pendingValidatedAttempts.filter(item => item.clientId !== attempt.clientId);
        persist();
        showToast('That challenge day has ended. Your guest result remains saved locally, but it was not added to your account streak.', 'warning');
        continue;
      }
      console.warn('Atlas Learn quiz verification was deferred.', response.error);
      showToast('Your result is saved locally, but server verification is waiting. It will retry when you reconnect.', 'warning');
      return false;
    }
    const result = response?.data;
    const expectedTotal = attempt.dailyChallenge
      ? 5
      : quizzes.find(quiz => quiz.id === attempt.quizId)?.questions.length;
    const hasValidReceipt = result &&
      typeof result.attempt_id === 'string' &&
      Number.isInteger(result.score) &&
      Number.isInteger(result.total) &&
      result.total === expectedTotal &&
      result.score >= 0 &&
      result.score <= result.total;
    if (!hasValidReceipt) {
      console.warn('Atlas Learn received an incomplete quiz verification receipt.', result);
      showToast('Your result is saved locally, but server verification is incomplete. It will retry later.', 'warning');
      return false;
    }
    const matchingClientAttempt = !attempt.dailyChallenge || !result.duplicate || result.same_answers === true;
    state.pendingValidatedAttempts = state.pendingValidatedAttempts.filter(item => item.clientId !== attempt.clientId);
    if (matchingClientAttempt) {
      const localHistory = state.history.find(item => item.attemptId === attempt.clientId);
      if (localHistory) {
        localHistory.correct = Math.max(0, Number(result.score) || 0);
        localHistory.verified = true;
      }
      if (attempt.dailyChallenge) {
        const existing = state.dailyChallengeAttempts.find(item => (item.date || item.challenge_date) === attempt.challengeDate);
        if (existing) Object.assign(existing, { score: result.score, verified: true });
        else state.dailyChallengeAttempts.push({ date: attempt.challengeDate, score: result.score, total: 5, verified: true });
      }
      if (result.freeze_applied) {
        showToast('Your streak freeze was applied automatically. You have one free freeze each week.', 'success');
      }
    }
    const previousBadgeIds = new Set((state.engagementSummary?.badges || []).map(badge => badge.slug));
    const summaryResponse = await window.AtlasCloud.loadEngagementSummary(cloudSession.user.id);
    if (!summaryResponse?.error) {
      state.engagementSummary = summaryResponse.data;
      const unlocked = (summaryResponse.data?.badges || []).filter(badge => !previousBadgeIds.has(badge.slug));
      if (unlocked.length && state.settings.automationBadges !== false) showToast(`Badge unlocked: ${unlocked.map(item => item.name).join(', ')}!`, 'success');
    }
    else console.warn('The quiz was verified, but engagement insights could not be refreshed.', summaryResponse.error);
    persist();
    render();
    if (!matchingClientAttempt && attempt.dailyChallenge) {
      showToast('Your account already has today’s completed challenge. The guest result remains in your history.', 'success');
    }
  }
  return true;
}
async function syncAccountSnapshot() {
  if (!cloudSyncReady || !cloudSession?.user?.id) return false;
  if (cloudSyncPromise) {
    cloudSyncPending = true;
    return cloudSyncPromise;
  }
  cloudSyncPromise = (async () => {
    do {
      cloudSyncPending = false;
      const snapshot = structuredClone(state);
      const expectedUserId = cloudSession.user.id;
      await window.AtlasAccountSync.mergeGuestState(
        snapshot,
        localInstallId,
        batch => window.AtlasCloud.mergeGuestProgress(batch, expectedUserId),
        batchIds => window.AtlasCloud.confirmGuestProgress(batchIds, expectedUserId)
      );
      await syncAccountEngagementData(snapshot, expectedUserId);
      await verifyPendingAttempts();
    } while (cloudSyncPending);
    return true;
  })();
  try {
    const synced = await cloudSyncPromise;
    cloudSyncErrorShown = false;
    if (guestCleanupPendingUserId === cloudSession?.user?.id) {
      try {
        localStorage.setItem(accountCacheKey(guestCleanupPendingUserId), JSON.stringify(state));
        localStorage.removeItem(storageKey);
        guestCleanupPendingUserId = '';
      } catch (error) {
        console.error('Guest progress is synced, but the local guest copy could not be cleared.', error);
        showToast('Your progress is synced, but the old guest copy remains on this device. You can retry from your profile.', 'warning');
      }
    }
    return synced;
  } catch (error) {
    cloudSyncPending = false;
    console.error('Atlas Learn account sync failed.', error);
    if (!cloudSyncErrorShown) {
      showToast('Your changes are saved on this device. Cloud sync failed; Atlas Learn will retry when you reconnect.', 'warning');
      cloudSyncErrorShown = true;
    }
    return false;
  } finally {
    cloudSyncPromise = null;
    if (cloudSyncPending) scheduleCloudSync();
  }
}
function stateFromAccountSnapshot(snapshot, user) {
  const profile = snapshot.profile || {};
  const preferences = profile.preferences && typeof profile.preferences === 'object' ? profile.preferences : {};
  const learningState = profile.learning_state && typeof profile.learning_state === 'object' ? profile.learning_state : {};
  const rawStats = learningState.stats && typeof learningState.stats === 'object' ? learningState.stats : {};
  const attempts = Array.isArray(snapshot.attempts) ? snapshot.attempts : [];
  const detailedAttempts = [];
  const history = attempts.map(row => {
    const data = row.answers && typeof row.answers === 'object' && !Array.isArray(row.answers) ? row.answers : {};
    const hasDetail = Array.isArray(data.questions) && data.questions.length > 0 && Boolean(data.mode);
    if (hasDetail) {
      detailedAttempts.push({
        id: String(data.attempt_id || row.client_id || ''),
        title: String(row.title || 'Quiz'),
        mode: String(data.mode || 'practice'),
        completedAt: row.completed_at,
        metadata: data.metadata && typeof data.metadata === 'object' ? data.metadata : {},
        questions: data.questions,
        answers: Array.isArray(data.answers) ? data.answers : []
      });
    }
    return {
      quizId: String(row.quiz_id || ''),
      title: String(row.title || 'Quiz'),
      category: String(row.category || ''),
      correct: Math.max(0, Number(row.score) || 0),
      total: Math.max(1, Number(row.total_questions) || 1),
      answeredCount: Array.isArray(data.questions)
        ? data.questions.filter(answer => answer?.selected_index !== null && answer?.selected_index !== undefined).length
        : Number(row.total_questions) || 1,
      xp: Math.max(0, Number(row.xp) || 0),
      premiumQuiz: Boolean(row.premium_quiz),
      date: row.completed_at,
      durationSeconds: row.duration_seconds === null ? null : Math.max(0, Number(row.duration_seconds) || 0),
      attemptId: String(row.client_id || ''),
      quizAnswers: Array.isArray(data.quiz_answers) ? data.quiz_answers : undefined,
      verified: Boolean(row.verified)
    };
  }).filter(entry => Number.isFinite(Date.parse(entry.date))).slice(0, 100);
  const globalQuestionStats = {};
  const localQuestionStats = {};
  const verifiedQuestionStats = {};
  for (const row of snapshot.questionStats || []) {
    const id = String(row.question_id || '');
    if (!id) continue;
    const stats = {
      attempts: Math.max(0, Number(row.attempts) || 0),
      correct: Math.max(0, Number(row.correct) || 0),
      incorrect: Math.max(0, Number(row.incorrect) || 0)
    };
    const previous = globalQuestionStats[id] || { attempts: 0, correct: 0, incorrect: 0 };
    globalQuestionStats[id] = {
      attempts: previous.attempts + stats.attempts,
      correct: previous.correct + stats.correct,
      incorrect: previous.incorrect + stats.incorrect
    };
    if (row.verified) verifiedQuestionStats[id] = {
      ...stats,
      correctStreak: Math.max(0, Number(row.correct_streak) || 0),
      reviewIntervalDays: Number(row.review_interval_days) || 1,
      lastAnsweredAt: row.last_answered_at || '',
      nextReviewAt: row.next_review_at || ''
    };
    if (row.source_id === localInstallId) localQuestionStats[id] = stats;
  }
  const verifiedActivityDates = [...new Set(
    (snapshot.streaks || []).filter(row => row.verified).map(row => String(row.activity_date || ''))
      .filter(date => /^\d{4}-\d{2}-\d{2}$/.test(date))
  )].sort().slice(-400);
  const activeDates = [...new Set([
    ...(Array.isArray(rawStats.activeDates) ? rawStats.activeDates : []),
    ...verifiedActivityDates
  ].filter(date => /^\d{4}-\d{2}-\d{2}$/.test(date)))].sort().slice(-60);
  const cloudState = {
    ...structuredClone(defaultState),
    profile: {
      ...structuredClone(defaultState.profile),
      name: String(profile.display_name || user?.user_metadata?.display_name || user?.email?.split('@')[0] || 'Learner').slice(0, 40),
      email: String(user?.email || '').slice(0, 120),
      avatar: initials(String(profile.display_name || user?.email?.split('@')[0] || 'Learner')),
      signedIn: true,
      membership: null,
      membershipStartedAt: '',
      membershipExpiresAt: '',
      education: { ...defaultState.profile.education, ...(preferences.education || {}) }
    },
    settings: {
      ...structuredClone(defaultState.settings),
      theme: ['system', 'light', 'dark'].includes(preferences.theme) ? preferences.theme : 'system',
      fontSize: Math.min(18, Math.max(14, Number(preferences.font_size) || 15)),
      sound: Boolean(preferences.sound),
      voiceFeedback: Boolean(preferences.voice_feedback),
      feedbackMuted: Boolean(preferences.feedback_muted),
      reducedMotion: Boolean(preferences.reduced_motion),
      quizHintsDismissed: Boolean(preferences.quiz_hints_dismissed),
      notifications: Boolean(snapshot.notificationPreferences?.daily_reminder_enabled),
      dailyGoal: globalThis.AtlasGoals.normalizeGoal(snapshot.notificationPreferences?.daily_goal),
      reminderTime: snapshot.notificationPreferences?.reminder_time || '18:00',
      quietStart: snapshot.notificationPreferences?.quiet_start || '21:00',
      quietEnd: snapshot.notificationPreferences?.quiet_end || '08:00',
      inAppNotifications: snapshot.notificationPreferences?.in_app_enabled !== false,
      pushNotifications: Boolean(snapshot.notificationPreferences?.push_enabled),
      emailNotifications: Boolean(snapshot.notificationPreferences?.email_enabled),
      automationContinue: preferences.automation_continue !== false,
      automationGoal: preferences.automation_goal !== false,
      automationStreak: preferences.automation_streak !== false,
      automationChallenge: preferences.automation_challenge !== false,
      automationReview: preferences.automation_review !== false,
      automationRecommendation: preferences.automation_recommendation !== false,
      automationWeekly: preferences.automation_weekly !== false,
      automationExam: preferences.automation_exam !== false,
      automationBadges: preferences.automation_badges !== false
    },
    stats: {
      ...structuredClone(defaultState.stats),
      ...rawStats,
      activeDates,
      lastActiveDate: String(rawStats.lastActiveDate || activeDates.at(-1) || '')
    },
    history,
    quizAttempts: detailedAttempts.slice(0, 50),
    questionStats: globalQuestionStats,
    questionStatsLocal: localQuestionStats,
    verifiedQuestionStats,
    verifiedActivityDates,
    topicPerformance: learningState.topic_performance && typeof learningState.topic_performance === 'object' ? learningState.topic_performance : {},
    topicCompletions: Array.isArray(learningState.topic_completions) ? learningState.topic_completions : [],
    certificates: Array.isArray(learningState.certificates) ? learningState.certificates : [],
    engagementSummary: snapshot.engagementSummary || null,
    dailyChallengeAttempts: [
      ...(Array.isArray(learningState.daily_challenge_attempts) ? learningState.daily_challenge_attempts : []),
      ...(Array.isArray(snapshot.dailyChallenges) ? snapshot.dailyChallenges : []).map(item => ({
        date: item.challenge_date, score: item.score, completedAt: item.completed_at, verified: true
      }))
    ],
    pendingValidatedAttempts: Array.isArray(learningState.pending_validated_attempts)
      ? learningState.pending_validated_attempts.filter(item => item && typeof item.clientId === 'string').slice(-100)
      : [],
    localBadges: Array.isArray(learningState.local_badges) ? learningState.local_badges.slice(-100) : [],
    examPlan: snapshot.engagementSummary?.exam_plan
      ? {
          subject: snapshot.engagementSummary.exam_plan.subject,
          examDate: snapshot.engagementSummary.exam_plan.exam_date,
          dailyTarget: snapshot.engagementSummary.exam_plan.daily_target,
          targetQuestions: snapshot.engagementSummary.exam_plan.target_questions,
          topics: snapshot.engagementSummary.exam_plan.topics || []
        }
      : null
  };
  return cloudState;
}
function combineAccountStates(accountState, incomingState) {
  if (!accountState) return structuredClone(incomingState);
  const merged = structuredClone(accountState);
  const baseAttempts = window.AtlasAccountSync.makeAttempts(accountState);
  const incomingAttempts = window.AtlasAccountSync.makeAttempts(incomingState);
  const knownIds = new Set(baseAttempts.map(attempt => attempt.client_id));
  const newIds = new Set(incomingAttempts.filter(attempt => !knownIds.has(attempt.client_id)).map(attempt => attempt.client_id));
  const incomingHistory = incomingState.history || [];
  const incomingIdByIndex = new Map(incomingAttempts.map((attempt, index) => [index, attempt.client_id]));
  const newHistory = incomingHistory.filter((entry, index) => newIds.has(incomingIdByIndex.get(index)));
  merged.history = [...(accountState.history || []), ...newHistory]
    .sort((left, right) => Date.parse(right.date) - Date.parse(left.date)).slice(0, 100);
  const newAttempts = incomingAttempts.filter(attempt => newIds.has(attempt.client_id));
  merged.stats = { ...accountState.stats };
  merged.stats.xp = Math.max(0, Number(merged.stats.xp) || 0) + newAttempts.reduce((sum, attempt) => sum + attempt.xp, 0);
  merged.stats.points = Math.max(0, Number(merged.stats.points) || 0) + newAttempts.reduce((sum, attempt) => sum + attempt.score * 10, 0);
  merged.stats.quizzes = Math.max(0, Number(merged.stats.quizzes) || 0) + newAttempts.length;
  merged.stats.correct = Math.max(0, Number(merged.stats.correct) || 0) + newAttempts.reduce((sum, attempt) => sum + attempt.score, 0);
  merged.stats.activeDates = [...new Set([...(accountState.stats.activeDates || []), ...(incomingState.stats.activeDates || [])])].sort().slice(-60);
  merged.stats.lastActiveDate = merged.stats.activeDates.at(-1) || '';
  merged.stats.streak = Math.max(Number(accountState.stats.streak) || 0, Number(incomingState.stats.streak) || 0);
  merged.stats.completedChallenges = [...new Set([...(accountState.stats.completedChallenges || []), ...(incomingState.stats.completedChallenges || [])])];
  merged.profile = {
    ...accountState.profile,
    ...incomingState.profile,
    education: { ...accountState.profile.education, ...incomingState.profile.education },
    membership: null,
    membershipStartedAt: '',
    membershipExpiresAt: ''
  };
  merged.settings = { ...accountState.settings, ...incomingState.settings };
  const mergedLocalStats = { ...(accountState.questionStatsLocal || {}) };
  for (const [id, stats] of Object.entries(incomingState.questionStatsLocal || incomingState.questionStats || {})) {
    const existing = mergedLocalStats[id] || { attempts: 0, correct: 0, incorrect: 0 };
    mergedLocalStats[id] = {
      attempts: Math.max(existing.attempts, Number(stats.attempts) || 0),
      correct: Math.max(existing.correct, Number(stats.correct) || 0),
      incorrect: Math.max(existing.incorrect, Number(stats.incorrect) || 0)
    };
  }
  merged.questionStatsLocal = mergedLocalStats;
  merged.questionStats = { ...(accountState.questionStats || {}) };
  for (const [id, stats] of Object.entries(mergedLocalStats)) {
    const oldLocal = accountState.questionStatsLocal?.[id] || { attempts: 0, correct: 0, incorrect: 0 };
    const total = merged.questionStats[id] || { attempts: 0, correct: 0, incorrect: 0 };
    merged.questionStats[id] = {
      attempts: Math.max(0, total.attempts - oldLocal.attempts) + stats.attempts,
      correct: Math.max(0, total.correct - oldLocal.correct) + stats.correct,
      incorrect: Math.max(0, total.incorrect - oldLocal.incorrect) + stats.incorrect
    };
  }
  const quizAttempts = [...(accountState.quizAttempts || []), ...(incomingState.quizAttempts || [])].filter(item => item && typeof item.id === 'string');
  const certificates = [...(accountState.certificates || []), ...(incomingState.certificates || [])].filter(item => item && typeof item.id === 'string');
  const customQuestions = [...(accountState.customQuestions || []), ...(incomingState.customQuestions || [])].filter(item => item && typeof item.id === 'string');
  merged.quizAttempts = [...new Map(quizAttempts.map(item => [item.id, item])).values()].slice(0, 50);
  merged.certificates = [...new Map(certificates.map(item => [item.id, item])).values()].slice(0, 100);
  merged.customQuestions = [...new Map(customQuestions.map(item => [item.id, item])).values()].slice(0, 500);
  merged.topicPerformance = { ...(accountState.topicPerformance || {}) };
  for (const [key, entries] of Object.entries(incomingState.topicPerformance || {})) {
    if (!Array.isArray(entries)) continue;
    const existingEntries = Array.isArray(merged.topicPerformance[key]) ? merged.topicPerformance[key] : [];
    const combined = [...existingEntries, ...entries];
    merged.topicPerformance[key] = [...new Map(combined.map(item => [JSON.stringify(item), item])).values()].slice(-20);
  }
  const topicCompletions = [...(accountState.topicCompletions || []), ...(incomingState.topicCompletions || [])]
    .filter(item => item && typeof item.contextKey === 'string');
  merged.topicCompletions = [...new Map(topicCompletions.map(item => [item.contextKey, item])).values()].slice(-1000);
  merged.reviewSchedule = { ...(accountState.reviewSchedule || {}), ...(incomingState.reviewSchedule || {}) };
  const challengeAttempts = [...(accountState.dailyChallengeAttempts || []), ...(incomingState.dailyChallengeAttempts || [])]
    .map(item => ({ ...item, date: item.date || item.challenge_date }))
    .filter(item => /^\d{4}-\d{2}-\d{2}$/.test(item.date || ''));
  merged.dailyChallengeAttempts = [...new Map(challengeAttempts.map(item => [item.date, item])).values()].slice(-100);
  const pendingAttempts = [...(accountState.pendingValidatedAttempts || []), ...(incomingState.pendingValidatedAttempts || [])]
    .filter(item => item && typeof item.clientId === 'string');
  merged.pendingValidatedAttempts = [...new Map(pendingAttempts.map(item => [item.clientId, item])).values()].slice(-100);
  merged.localBadges = [...new Map([...(accountState.localBadges || []), ...(incomingState.localBadges || [])].map(item => [item.id, item])).values()].slice(0, 100);
  merged.examPlan = incomingState.examPlan || accountState.examPlan || null;
  merged.streakFreezeWeeks = [...new Set([...(accountState.streakFreezeWeeks || []), ...(incomingState.streakFreezeWeeks || [])])].slice(-52);
  return merged;
}
function todayKey(date = new Date()) {
  return AtlasStreaks.nairobiDateKey(date);
}
function startOfWeek(date = new Date()) {
  return new Date(`${AtlasStreaks.weekKey(todayKey(date))}T12:00:00Z`);
}
function formatDate(iso) {
  return new Date(iso).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
}
function categoryFor(id) { return categories.find(category => category.id === id); }
function completedInCurrentWeek() {
  const weekStart = AtlasStreaks.weekKey(todayKey());
  return trustedQuizHistory().filter(entry => todayKey(new Date(entry.date)) >= weekStart).length;
}
function trustedQuizHistory() {
  return cloudSession?.user && cloudSyncReady
    ? state.history.filter(entry => entry.verified)
    : state.history;
}
function completedInCurrentMonth() {
  const now = new Date();
  return state.history.filter(entry => {
    const date = new Date(entry.date);
    return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear();
  }).length;
}
function membershipExpiry(startedAt, plan) {
  const expiry = new Date(startedAt);
  const day = expiry.getDate();
  expiry.setDate(1);
  if (plan === 'yearly') expiry.setFullYear(expiry.getFullYear() + 1);
  else expiry.setMonth(expiry.getMonth() + 1);
  const lastDay = new Date(expiry.getFullYear(), expiry.getMonth() + 1, 0).getDate();
  expiry.setDate(Math.min(day, lastDay));
  return expiry.toISOString();
}
function membershipStatus() {
  // This local entitlement is demo-only; production access must come from a verified backend.
  const plan = state.profile.membership;
  const startedAt = state.profile.membershipStartedAt;
  const expiresAt = state.profile.membershipExpiresAt;
  const isActive = Boolean(plan && Number.isFinite(Date.parse(expiresAt)) && Date.parse(expiresAt) > Date.now());
  return { plan, startedAt, expiresAt, isActive, isExpired: Boolean(plan && !isActive) };
}
function hasActivePremiumMembership() {
  return membershipStatus().isActive;
}
function currentMonthKey(date = new Date()) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
}
function freeQuizAttemptsUsed() {
  return state.membershipUsage.month === currentMonthKey() ? state.membershipUsage.quizzesStarted : 0;
}
function membershipAccess(feature) {
  const isPremium = hasActivePremiumMembership();
  if (feature === 'quizAttempts') {
    const used = freeQuizAttemptsUsed();
    return { allowed: isPremium || used < membershipConfig.freeMonthlyQuizLimit, used, limit: membershipConfig.freeMonthlyQuizLimit };
  }
  if (['premiumQuiz', 'advancedQuizStudio', 'fullQuestionBank', 'premiumCertificate', 'advancedAnalytics'].includes(feature)) {
    return { allowed: isPremium };
  }
  throw new Error(`Unknown membership feature: ${feature}`);
}
function membershipGateMarkup(feature) {
  const access = membershipAccess(feature);
  const content = {
    quizAttempts: {
      title: 'You’ve reached this month’s Free quiz limit',
      description: `Free includes ${membershipConfig.freeMonthlyQuizLimit} quiz starts each month. Your learning history and scores are still saved.`,
      benefits: ['Unlimited quiz attempts with Premium', 'Keep all of your existing learning progress']
    },
    premiumQuiz: {
      title: 'This quiz is part of Premium',
      description: 'Keep exploring the free quiz collection, or unlock this member quiz with Premium.',
      benefits: ['Access member-only quizzes', 'Explore advanced practice and Premium learning reports']
    },
    advancedQuizStudio: {
      title: 'Unlock the full Quiz studio',
      description: 'Free includes focused multiple-choice practice. Premium unlocks advanced quiz settings.',
      benefits: ['Build sessions with up to 20 questions', 'Use all available question formats and difficulty levels', 'Create timed assessments']
    },
    fullQuestionBank: {
      title: 'Unlock the full sample question bank',
      description: 'Free practice includes a focused selection of multiple-choice questions.',
      benefits: ['Use all available sample question formats', 'Add and manage your own local practice questions']
    },
    premiumCertificate: {
      title: 'Your achievement is ready for Premium',
      description: 'Certificates remain tied to achievements you earn through quiz results. Premium unlocks the printable certificate preview.',
      benefits: ['Create a certificate after earning a Perfect Score', 'Keep your earned achievements if you return to Free']
    },
    advancedAnalytics: {
      title: 'Unlock detailed learning analytics',
      description: 'Your basic quiz scores and history stay available on Free. Premium adds subject and topic breakdowns with filters.',
      benefits: ['Compare performance by education level and subject', 'Review topic-level accuracy and learning progress', 'Filter results by topic and date range']
    }
  }[feature];
  if (!content) throw new Error(`Missing membership gate copy: ${feature}`);
  const quota = feature === 'quizAttempts'
    ? `<p class="membership-gate-quota">${access.used} of ${access.limit} Free quiz starts used this month.</p>` : '';
  return `<div class="membership-gate-backdrop" data-membership-backdrop>
    <section class="membership-gate-dialog" role="dialog" aria-modal="true" aria-labelledby="membership-gate-title" aria-describedby="membership-gate-description">
      <button type="button" class="membership-gate-close" data-close-membership-gate aria-label="Continue with Free">×</button>
      <span class="membership-gate-crown" aria-hidden="true">♛</span>
      <div class="eyebrow">ATLAS LEARN · PREMIUM</div><h2 id="membership-gate-title">${content.title}</h2>
      <p id="membership-gate-description">${content.description}</p>${quota}
      <ul>${content.benefits.map(benefit => `<li><span aria-hidden="true">✓</span>${benefit}</li>`).join('')}</ul>
      <div class="membership-gate-actions"><button type="button" class="primary-button premium-button" data-membership-upgrade>Explore Premium ${icons.arrow}</button>
      <button type="button" class="secondary-button" data-close-membership-gate>Continue with Free</button></div>
      <small>Demo mode only. No payment is collected or verified.</small>
    </section>
  </div>`;
}
function openMembershipGate(feature, returnPage = activePage) {
  if (membershipAccess(feature).allowed) return true;
  membershipGate = { feature, returnPage };
  membershipReturnPage = returnPage === 'premium' ? null : returnPage;
  membershipGateReturnFocus = document.activeElement;
  const root = document.getElementById('membership-gate-root');
  root.innerHTML = membershipGateMarkup(feature);
  root.hidden = false;
  root.querySelector('[data-close-membership-gate]')?.focus();
  return false;
}
function closeMembershipGate() {
  membershipGate = null;
  membershipReturnPage = null;
  const root = document.getElementById('membership-gate-root');
  root.hidden = true;
  root.innerHTML = '';
  if (membershipGateReturnFocus?.isConnected) membershipGateReturnFocus.focus();
  else main.focus({ preventScroll: true });
  membershipGateReturnFocus = null;
}
function recordQuizStart() {
  if (!openMembershipGate('quizAttempts')) return false;
  if (hasActivePremiumMembership()) return true;
  const previous = structuredClone(state.membershipUsage);
  const month = currentMonthKey();
  state.membershipUsage = {
    month,
    quizzesStarted: (previous.month === month ? previous.quizzesStarted : 0) + 1
  };
  if (persist()) return true;
  state.membershipUsage = previous;
  return false;
}
function scheduleMembershipExpiry() {
  if (membershipExpiryTimer) window.clearTimeout(membershipExpiryTimer);
  const membership = membershipStatus();
  if (!membership.isActive) return;
  const remaining = Date.parse(membership.expiresAt) - Date.now();
  membershipExpiryTimer = window.setTimeout(() => {
    if (hasActivePremiumMembership()) {
      scheduleMembershipExpiry();
      return;
    }
    if ((activeQuiz?.premium || activeQuiz?.membershipRequired) && quizSession && !quizSession.finished) {
      finishQuiz(quizSession.kind === 'bank');
      return;
    }
    render();
    showToast('Atlas Plus demo membership expired. Premium access is now locked.', 'warning');
  }, Math.min(remaining, 2147483000));
}
function premiumQuizAccessAllowed(quiz) {
  return !quiz?.premium || membershipAccess('premiumQuiz').allowed;
}
function quizAccessAllowed(quiz) {
  return (!quiz?.premium && !quiz?.membershipRequired) || membershipAccess('premiumQuiz').allowed;
}
function formatMembershipDate(value) {
  return Number.isFinite(Date.parse(value))
    ? new Date(value).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })
    : 'Not available';
}
function saveDemoMembership(plan) {
  if (!['monthly', 'yearly'].includes(plan)) return false;
  const previous = {
    membership: state.profile.membership,
    membershipStartedAt: state.profile.membershipStartedAt,
    membershipExpiresAt: state.profile.membershipExpiresAt
  };
  const startedAt = new Date().toISOString();
  state.profile.membership = plan;
  state.profile.membershipStartedAt = startedAt;
  state.profile.membershipExpiresAt = membershipExpiry(startedAt, plan);
  if (persist()) return true;
  Object.assign(state.profile, previous);
  return false;
}
function returnToFreeDemo() {
  const previous = {
    membership: state.profile.membership,
    membershipStartedAt: state.profile.membershipStartedAt,
    membershipExpiresAt: state.profile.membershipExpiresAt
  };
  state.profile.membership = null;
  state.profile.membershipStartedAt = '';
  state.profile.membershipExpiresAt = '';
  if (persist()) return true;
  Object.assign(state.profile, previous);
  return false;
}
function expireDemoMembershipNow() {
  const previous = state.profile.membershipExpiresAt;
  state.profile.membershipExpiresAt = new Date(Date.now() - 1000).toISOString();
  if (persist()) return true;
  state.profile.membershipExpiresAt = previous;
  return false;
}
function premiumQuizHistory(predicate = () => true) {
  return state.history.filter(entry => entry.premiumQuiz &&
    (!cloudSession?.user || !cloudSyncReady || entry.verified) && predicate(entry));
}
function premiumChallenges() {
  const now = new Date();
  const weekKey = todayKey(startOfWeek());
  const monthKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  const weeklyCount = premiumQuizHistory(entry => new Date(entry.date) >= startOfWeek()).length;
  const monthlyPerfect = premiumQuizHistory(entry => {
    const date = new Date(entry.date);
    return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear() && entry.correct === entry.total;
  }).length;
  return [
    { id: `plus-weekly-${weekKey}`, title: 'Plus Weekly Focus', description: 'Complete 2 Atlas Plus quizzes this week.', progress: Math.min(weeklyCount, 2), target: 2, xp: 80 },
    { id: `plus-perfect-${monthKey}`, title: 'Plus Precision', description: 'Earn a perfect score in an Atlas Plus quiz this month.', progress: Math.min(monthlyPerfect, 1), target: 1, xp: 120 }
  ];
}
function totalXpForPeriod(period) {
  const now = new Date();
  return state.history.filter(entry => {
    const date = new Date(entry.date);
    if (period === 'weekly') return date >= startOfWeek();
    if (period === 'monthly') return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear();
    return true;
  }).reduce((sum, entry) => sum + entry.xp, 0);
}
function consistentLearningAchievementDate() {
  const days = [...new Set(state.stats.activeDates)].sort();
  let streak = 0;
  let previous = null;
  for (const day of days) {
    const date = new Date(`${day}T00:00:00`);
    const gap = previous ? (date - previous) / 86400000 : 1;
    streak = gap === 1 ? streak + 1 : 1;
    if (streak >= 7) return `${day}T00:00:00`;
    previous = date;
  }
  return null;
}
function subjectMasteryAchievements() {
  const subjectAttempts = new Map();
  for (const [key, entries] of Object.entries(state.topicPerformance)) {
    const subjectId = key.split('|')[4];
    if (!subjectId || subjectId === '*') continue;
    subjectAttempts.set(subjectId, [...(subjectAttempts.get(subjectId) || []), ...entries.filter(entry => entry.answered !== false)]);
  }
  return [...subjectAttempts.entries()].flatMap(([subjectId, entries]) => {
    const ordered = [...entries].sort((left, right) => Date.parse(left.date) - Date.parse(right.date));
    for (let index = 4; index < ordered.length; index += 1) {
      const sample = ordered.slice(0, index + 1);
      if (sample.filter(entry => entry.correct).length / sample.length >= .8) {
        return [{ subjectId, date: ordered[index].date }];
      }
    }
    return [];
  }).sort((left, right) => Date.parse(left.date) - Date.parse(right.date));
}
function levelInfo() {
  const level = Math.floor(state.stats.xp / 250) + 1;
  return { level, current: state.stats.xp % 250, next: 250 };
}
function achievements() {
  if (cloudSession?.user && cloudSyncReady) {
    return engagementBadges().map(item => ({
      ...item,
      icon: '🏅',
      premium: false,
      earnedAt: item.earnedAt || null
    }));
  }
  const history = state.history;
  const premiumHistory = premiumQuizHistory();
  const historyByDate = [...history].sort((left, right) => Date.parse(left.date) - Date.parse(right.date));
  const firstQuiz = historyByDate[0]?.date || null;
  const firstPerfect = historyByDate.find(entry => entry.total > 0 && entry.correct === entry.total)?.date || null;
  const streakAchievement = consistentLearningAchievementDate();
  const fiveQuizzes = historyByDate[4]?.date || null;
  const tenTopics = [...state.topicCompletions].sort((left, right) => Date.parse(left.completedAt) - Date.parse(right.completedAt))[9]?.completedAt || null;
  const mastery = subjectMasteryAchievements()[0]?.date || null;
  const definitions = [
    { id: 'first', name: 'First Quiz Completed', description: 'Complete your first quiz.', icon: '🌱', earnedAt: firstQuiz },
    { id: 'perfect', name: 'First Perfect Score', description: 'Answer every question correctly in a quiz.', icon: '💎', earnedAt: firstPerfect },
    { id: 'champion', name: 'Five Quizzes Completed', description: 'Complete five quizzes.', icon: '🏆', earnedAt: fiveQuizzes },
    { id: 'topics', name: 'Ten Topics Completed', description: 'Complete quizzes covering ten distinct learning topics.', icon: '📚', earnedAt: tenTopics },
    { id: 'streak', name: 'Consistent Learner', description: 'Learn on seven consecutive days.', icon: '🔥', earnedAt: streakAchievement },
    { id: 'mastery', name: 'Subject Mastery', description: 'Score at least 80% across five or more questions in one subject.', icon: '🎯', earnedAt: mastery },
    { id: 'math', name: 'Number Navigator', description: 'Complete a Mathematics quiz.', icon: '🔢', earnedAt: historyByDate.find(entry => entry.category === 'math')?.date || null },
    { id: 'programmer', name: 'Code Explorer', description: 'Complete a Programming quiz.', icon: '💻', earnedAt: historyByDate.find(entry => entry.category === 'code')?.date || null },
    { id: 'science', name: 'Curious Mind', description: 'Complete a Science quiz.', icon: '🧪', earnedAt: historyByDate.find(entry => entry.category === 'science')?.date || null },
    { id: 'history', name: 'Time Traveler', description: 'Complete a History quiz.', icon: '⌛', earnedAt: historyByDate.find(entry => entry.category === 'history')?.date || null },
    { id: 'plus-scholar', name: 'Atlas Plus Scholar', description: 'Complete an Atlas Plus quiz.', icon: '♛', premium: true, earnedAt: premiumHistory.length ? [...premiumHistory].sort((a, b) => Date.parse(a.date) - Date.parse(b.date))[0].date : null },
    { id: 'plus-precision', name: 'Plus Precision', description: 'Earn a perfect score in an Atlas Plus quiz.', icon: '✦', premium: true, earnedAt: [...premiumHistory].filter(entry => entry.total > 0 && entry.correct === entry.total).sort((a, b) => Date.parse(a.date) - Date.parse(b.date))[0]?.date || null },
    { id: 'plus-power', name: 'Plus Power', description: 'Complete five Atlas Plus quizzes.', icon: '🏆', premium: true, earnedAt: [...premiumHistory].sort((a, b) => Date.parse(a.date) - Date.parse(b.date))[4]?.date || null }
  ];
  return [
    ...definitions.map(item => ({ ...item, earned: Boolean(item.earnedAt) })),
    ...engagementBadges().map(item => ({ ...item, icon: '🏅', premium: false }))
  ];
}
function quizTitle(id) { return quizzes.find(quiz => quiz.id === id)?.title || 'Quiz'; }

function certificateId() {
  let id;
  do {
    const token = globalThis.crypto?.randomUUID?.() || `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
    id = `AL-${token.replace(/[^a-z0-9]/gi, '').toUpperCase()}`;
  } while (state.certificates.some(certificate => certificate.id === id));
  return id;
}
function earnedPerfectQuiz() {
  return trustedQuizHistory().find(entry => entry.total > 0 && entry.correct === entry.total) || null;
}
function getOrCreateCertificate(entry) {
  if (!entry || (cloudSession?.user && cloudSyncReady && !entry.verified) || entry.total <= 0 || entry.correct !== entry.total) return null;
  const existing = state.certificates.find(certificate => certificate.quizId === entry.quizId && certificate.completionDate === entry.date);
  if (existing) return existing;
  const attempt = state.quizAttempts.find(item => item.id === entry.attemptId);
  const subject = educationCatalogSubjects().find(item => item.id === attempt?.metadata?.subjectId);
  const topic = subject?.topics.find(item => item.id === attempt?.metadata?.topicId);
  const certificate = {
    id: certificateId(),
    quizId: entry.quizId,
    title: entry.title,
    course: [subject?.name, topic?.name].filter(Boolean).join(' · ') || entry.title,
    studentName: state.profile.name,
    achievement: 'Perfect Score',
    level: entry.correct === entry.total ? 'Mastery' : 'Completed',
    completionDate: entry.date
  };
  state.certificates.unshift(certificate);
  state.certificates = state.certificates.slice(0, 100);
  persist();
  return certificate;
}
function certificateMarkup(certificate, compact = false) {
  const verifyUrl = `${location.origin}${location.pathname}#verify=${encodeURIComponent(certificate.id)}`;
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=${compact ? '112x112' : '144x144'}&margin=5&data=${encodeURIComponent(verifyUrl)}`;
  const completionDate = new Date(certificate.completionDate).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' });
  return `<article class="certificate-document ${compact ? 'certificate-document-compact' : ''}" id="certificate-print-target">
    <div class="certificate-border">
      <header class="certificate-header"><span class="certificate-brand-mark" aria-hidden="true"><svg viewBox="0 0 40 40"><path d="M20 4 36 11v9c0 8.5-6.2 13.1-16 16C10.2 28.1 4 28.5 4 20v-9L20 4Z"/><path d="m10 15 10-5 10 5-10 5-10-5Zm3 6c4-2 10-2 14 0v7c-4-2-10-2-14 0v-7Zm7-1v9"/></svg></span><span class="certificate-brand-name">ATLAS <strong>LEARN</strong></span><span class="certificate-header-divider"></span><span class="certificate-issuer">LEARNING ACHIEVEMENT</span></header>
      <div class="certificate-laurel" aria-hidden="true">✦ &nbsp; ♛ &nbsp; ✦</div>
      <div class="certificate-kicker">CERTIFICATE OF ACHIEVEMENT</div>
      <h2>This certificate is proudly presented to</h2>
      <div class="certificate-student">${escapeHTML(certificate.studentName)}</div>
      <div class="certificate-name-rule"></div>
      <p class="certificate-description">For completing a learning activity and earning a perfect score in</p>
      <div class="certificate-course">${escapeHTML(certificate.title)}</div>
      ${certificate.course && certificate.course !== certificate.title ? `<div class="certificate-course-context">${escapeHTML(certificate.course)}</div>` : ''}
      <div class="certificate-achievement">${escapeHTML(certificate.achievement)} <span>·</span> ${escapeHTML(certificate.level)}</div>
      <footer class="certificate-footer"><div class="certificate-date"><span>COMPLETION DATE</span><strong>${completionDate}</strong></div><div class="certificate-id"><span>CERTIFICATE ID</span><strong>${escapeHTML(certificate.id)}</strong><small>Verify with QR code</small></div><img class="certificate-qr" src="${qrUrl}" alt="QR code to verify certificate ${escapeHTML(certificate.id)}"></footer>
      <div class="certificate-demo-note">Atlas Learn-issued learning certificate · Not official accreditation. Awarded for quiz achievement, not for purchasing a membership. Verification is limited to this browser profile.</div>
    </div>
  </article>`;
}
function verifyCertificatePage() {
  const certificate = state.certificates.find(item => item.id === verificationId);
  const achieved = certificate && trustedQuizHistory().some(entry =>
    entry.quizId === certificate.quizId && entry.date === certificate.completionDate &&
    entry.total > 0 && entry.correct === entry.total
  );
  if (!certificate || !achieved) {
    return `${pageHeading('ATLAS LEARN CERTIFICATE CHECK', 'Certificate not found', 'This local demo could not verify that certificate in this browser profile.')}
      <div class="certificate-verification invalid"><span aria-hidden="true">!</span><div><strong>Not verified</strong><p>Demo certificates are stored locally. A certificate cannot be independently verified from another device without a production verification service.</p></div></div><button class="secondary-button" data-page="premium">Back to Premium</button>`;
  }
  return `${pageHeading('ATLAS LEARN CERTIFICATE CHECK', 'Certificate verified', 'A matching quiz achievement was found in this browser profile.')}
    <div class="certificate-verification valid"><span aria-hidden="true">✓</span><div><strong>Verified in this browser</strong><p>This is a local demo check, not a server-issued credential.</p></div></div>
    ${certificateMarkup(certificate, true)}
    <button class="secondary-button" data-page="premium">Back to Premium</button>`;
}

function renderNav() {
  const nav = document.getElementById('nav-list');
  nav.innerHTML = navItems.map(([id, label, icon], index) =>
    `${index === 6 ? '<div class="nav-separator"></div>' : ''}<a href="#${id}" class="nav-item ${activePage === id ? 'active' : ''}" data-page="${id}" ${activePage === id ? 'aria-current="page"' : ''}>${icons[icon]}<span>${label}</span></a>`
  ).join('');
}
function renderUser() {
  const user = state.profile.signedIn ? state.profile.name : 'Guest learner';
  const membershipLabel = hasActivePremiumMembership()
    ? 'Atlas Plus demo member'
    : membershipStatus().isExpired ? 'Free member · Premium demo expired' : 'Free member';
  document.getElementById('sidebar-user').innerHTML = `
    <span class="user-avatar">${escapeHTML(initials(user))}</span>
    <div class="sidebar-user-copy"><strong>${escapeHTML(user)}</strong><span>${membershipLabel}</span></div>
    <button class="icon-button" type="button" aria-label="Manage demo profile" data-page="${state.profile.signedIn ? 'profile' : 'auth'}">${icons.profile}</button>`;
  const avatar = document.getElementById('top-avatar');
  avatar.textContent = initials(user);
  const modePill = document.getElementById('mode-pill');
  if (modePill) {
    const accountConnected = Boolean(cloudSession?.user);
    modePill.dataset.page = accountConnected ? 'profile' : 'auth';
    modePill.title = accountConnected ? 'Your account is connected.' : 'Sign in to sync progress across devices.';
    modePill.setAttribute('aria-label', accountConnected
      ? 'Account connected. Open your profile.'
      : 'Guest mode. Sign in to sync your progress.');
    modePill.querySelector('.mode-pill-label').textContent = accountConnected ? 'Signed in' : 'Guest mode';
  }
}
function pageHeading(eyebrow, title, description, action = '') {
  return `<div class="page-heading"><div><div class="eyebrow">${eyebrow}</div><h1>${title}</h1><p>${description}</p></div>${action}</div>`;
}
function statCard(icon, tone, label, value, note) {
  return `<article class="stat-card"><span class="stat-icon ${tone}">${icons[icon]}</span><div class="stat-copy"><span>${label}</span><strong>${value}</strong><small>${note}</small></div></article>`;
}
function quizMark(category) {
  const item = categoryFor(category);
  return `<span class="category-mark ${category}">${item?.emoji || '✦'}</span>`;
}
function quizListRow(quiz) {
  const category = categoryFor(quiz.category);
  return `<div class="quiz-row">${quizMark(quiz.category)}<div class="quiz-row-copy"><strong>${escapeHTML(quiz.title)}</strong><span>${escapeHTML(category?.name || '')} · ${quiz.questions.length} questions · ${quiz.duration} min</span></div><button class="quiz-row-arrow" type="button" data-start-quiz="${quiz.id}" aria-label="Start ${escapeHTML(quiz.title)}">${icons.arrow}</button></div>`;
}
function weekStrip() {
  const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  const today = todayKey();
  const monday = AtlasStreaks.weekKey(today);
  return days.map((label, index) => {
    const key = AtlasStreaks.shiftDay(monday, index);
    const date = new Date(`${key}T12:00:00Z`);
    const complete = state.stats.activeDates.includes(key);
    const current = key === today;
    return `<div class="week-day ${complete ? 'done' : ''} ${current ? 'today' : ''}"><span>${complete ? '✓' : date.getDate()}</span>${label}</div>`;
  }).join('');
}
function historyMarkup(limit = 4) {
  if (!state.history.length) return '<div class="recent-empty">Your quiz journey starts with one good question.</div>';
  return state.history.slice(0, limit).map(entry => {
    const category = categoryFor(entry.category);
    const awaitingVerification = cloudSession?.user && cloudSyncReady && !entry.verified;
    const resultLabel = awaitingVerification ? 'Saved locally · awaiting verification' : `${entry.correct}/${entry.total} correct`;
    return `<div class="history-entry"><span class="history-medal">${category?.emoji || '✦'}</span><div class="history-copy"><strong>${escapeHTML(entry.title)}</strong><span>${formatDate(entry.date)} · ${resultLabel}</span></div><span class="history-score">${awaitingVerification ? '—' : `+${entry.xp} XP`}</span></div>`;
  }).join('');
}
function weeklyEngagementSummary() {
  const signedIn = Boolean(cloudSession?.user && cloudSyncReady);
  const records = state.history.filter(item => !signedIn || item.verified);
  const thisWeek = AtlasStreaks.weekKey(todayKey());
  const lastWeek = AtlasStreaks.shiftDay(thisWeek, -7);
  const nextWeek = AtlasStreaks.shiftDay(thisWeek, 7);
  const summarize = entries => {
    const total = entries.reduce((sum, item) => sum + item.total, 0);
    const correct = entries.reduce((sum, item) => sum + item.correct, 0);
    return { entries, total, correct, accuracy: total ? Math.round(correct / total * 100) : null };
  };
  const current = summarize(records.filter(item => {
    const date = todayKey(new Date(item.date));
    return date >= thisWeek && date < nextWeek;
  }));
  const previous = summarize(records.filter(item => {
    const date = todayKey(new Date(item.date));
    return date >= lastWeek && date < thisWeek;
  }));
  const subjects = new Map();
  for (const item of current.entries) {
    if (item.category === 'challenge') continue;
    const aggregate = subjects.get(item.category) || { total: 0, correct: 0 };
    aggregate.total += item.total;
    aggregate.correct += item.correct;
    subjects.set(item.category, aggregate);
  }
  const ranked = [...subjects].map(([category, item]) => ({
    category,
    name: categoryFor(category)?.name || category || 'Other',
    accuracy: item.total ? Math.round(item.correct / item.total * 100) : 0,
    total: item.total
  })).sort((left, right) => right.accuracy - left.accuracy);
  return {
    current,
    previous,
    trend: current.accuracy === null || previous.accuracy === null ? null : current.accuracy - previous.accuracy,
    best: ranked[0] || null,
    weakest: ranked.at(-1) || null
  };
}
function examPlanProgress() {
  if (!state.examPlan?.examDate) return null;
  const today = todayKey();
  const plan = state.examPlan;
  const daysRemaining = Math.max(0, Math.ceil((Date.parse(`${plan.examDate}T00:00:00Z`) - Date.parse(`${today}T00:00:00Z`)) / 86_400_000));
  const started = plan.startsOn || today;
  const totalDays = Math.max(1, Math.ceil((Date.parse(`${plan.examDate}T00:00:00Z`) - Date.parse(`${started}T00:00:00Z`)) / 86_400_000));
  const elapsedDays = Math.min(totalDays, Math.max(1, Math.ceil((Date.parse(`${today}T00:00:00Z`) - Date.parse(`${started}T00:00:00Z`)) / 86_400_000) + 1));
  const signedIn = Boolean(cloudSession?.user && cloudSyncReady);
  const answered = state.history.filter(item =>
    (!signedIn || item.verified) && todayKey(new Date(item.date)) >= started
  ).reduce((sum, item) => sum + item.total, 0);
  const targetQuestions = Math.max(5, Number(plan.targetQuestions) || 100);
  const remaining = Math.max(0, targetQuestions - answered);
  const baseTarget = AtlasGoals.normalizeGoal(plan.dailyTarget || state.settings.dailyGoal);
  const needed = daysRemaining ? Math.ceil(remaining / daysRemaining) : remaining;
  const plannedSoFar = Math.round(targetQuestions * elapsedDays / totalDays);
  const behind = Math.max(0, plannedSoFar - answered);
  const dailyTarget = Math.min(50, Math.max(5, Math.max(baseTarget, needed)));
  return { ...plan, daysRemaining, answered, remaining, dailyTarget, behind };
}
function dashboardPage() {
  const firstName = escapeHTML(state.profile.name.split(/\s+/)[0] || 'Learner');
  const signedIn = Boolean(cloudSession?.user && cloudSyncReady);
  const recommendationResult = AtlasRecommendations.recommendQuiz(
    quizzes,
    signedIn ? state.verifiedQuestionStats : state.questionStatsLocal,
    trustedQuizHistory()
  );
  const recommendation = recommendationResult?.quiz || quizzes.find(quiz => !quiz.premium) || quizzes[0];
  const recommendationReason = recommendationResult?.reason || 'Choose a subject and take one short quiz to get started.';
  const completedThisWeek = completedInCurrentWeek();
  const earnedAchievements = achievements().filter(item => item.earned);
  const nextAchievement = achievements().find(item => !item.earned);
  const education = learningContextSummary();
  const progress = currentGradeTopicProgress();
  const latestTopic = [...state.topicCompletions].sort((left, right) => Date.parse(right.completedAt) - Date.parse(left.completedAt))[0];
  const trustedHistory = trustedQuizHistory();
  const average = trustedHistory.length
    ? Math.round(trustedHistory.reduce((total, entry) => total + entry.correct / entry.total * 100, 0) / trustedHistory.length)
    : null;
  const elapsedSeconds = totalLearningSeconds();
  const certificates = trustedHistory.filter(entry => entry.total > 0 && entry.correct === entry.total);
  const streak = currentLearningStreak();
  const goal = dailyGoalProgress();
  const challengeDone = dailyChallengeCompleted();
  const reviewDue = dueReviewQuestions().length;
  const weeklySummary = weeklyEngagementSummary();
  const exam = examPlanProgress();
  const streakOverview = signedIn
    ? (state.engagementSummary || {})
    : AtlasStreaks.calculateStreaks(state.stats.activeDates, new Date(), state.streakFreezeWeeks);
  const nairobiHour = Number(new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Africa/Nairobi', hour: '2-digit', hourCycle: 'h23'
  }).format(new Date()));
  const eveningRisk = (streakOverview.at_risk || streakOverview.atRisk) && nairobiHour >= 18;
  const freezeUsed = signedIn
    ? Boolean(state.engagementSummary?.freeze_used_this_week)
    : state.streakFreezeWeeks.includes(AtlasStreaks.weekKey(todayKey()));
  const continueQuiz = state.history.find(entry => quizzes.some(quiz => quiz.id === entry.quizId))?.quizId || recommendation.id;
  const allSubjects = SubjectCatalogue.allSubjects();
  const topSubjects = allSubjects.slice(0, 8);
  const topTopics = [];
  for (const subject of allSubjects.slice(0, 4)) {
    for (const spec of subject.specializations || []) {
      for (const course of spec.courses || []) {
        for (const topic of course.subtopics || []) {
          topTopics.push({ ...topic, subjectName: subject.name, subjectIcon: subject.icon });
          if (topTopics.length >= 6) break;
        }
        if (topTopics.length >= 6) break;
      }
      if (topTopics.length >= 6) break;
    }
    if (topTopics.length >= 6) break;
  }
  const topicProgressPercent = progress ? Math.round((progress.completedCount / Math.max(1, progress.topics.length)) * 100) : 0;
  const isPremium = hasActivePremiumMembership();
  return `
    <section class="dashboard-system-intro" aria-label="Atlas Learn welcome">
      <div class="dashboard-system-top"><span class="dashboard-system-mark">✦</span><span>ATLAS LEARN</span><span class="dashboard-system-status">LIVE</span></div>
      <div class="dashboard-system-terminal">
        <p class="dashboard-system-line"><span>&gt;</span><span data-system-line="0" data-text="Initializing Atlas Learn..."></span></p>
        <p class="dashboard-system-line"><span>&gt;</span><span data-system-line="1" data-text="Preparing your learning space..."></span></p>
        <p class="dashboard-system-line dashboard-system-success" data-system-line="2" data-text="✓ Your learning space is ready."></p>
      </div>
      <div class="dashboard-system-welcome">
        <h2 data-system-welcome>Welcome to Atlas Learn.</h2>
        <p data-system-tagline>We're ready to learn together. Your journey starts here.</p>
      </div>
      <div class="dashboard-system-mascot" aria-hidden="true">
        <span class="mascot-orbit mascot-orbit-one"></span>
        <span class="mascot-orbit mascot-orbit-two"></span>
        <svg class="atlas-mascot-svg" viewBox="0 0 240 250" role="presentation">
          <defs>
            <linearGradient id="atlasBotShell" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d9efff"/><stop offset=".35" stop-color="#559bdf"/><stop offset=".72" stop-color="#174d91"/><stop offset="1" stop-color="#09264f"/></linearGradient>
            <linearGradient id="atlasBotFace" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#071b37"/><stop offset="1" stop-color="#020a18"/></linearGradient>
            <linearGradient id="atlasBotBody" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#347fc9"/><stop offset=".5" stop-color="#123d76"/><stop offset="1" stop-color="#071d3c"/></linearGradient>
            <filter id="atlasBotGlow"><feGaussianBlur stdDeviation="5" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
          </defs>
          <ellipse cx="120" cy="226" rx="67" ry="12" fill="#168bff" opacity=".2"/>
          <path d="M74 165 Q120 143 166 165 L184 220 Q120 244 56 220Z" fill="url(#atlasBotBody)" stroke="#67baff" stroke-width="2"/>
          <path d="M88 176 Q120 164 152 176 L159 211 Q120 226 81 211Z" fill="#071b36" stroke="#2d8ce2" stroke-width="1.5"/>
          <path d="M103 190 Q120 183 137 190" fill="none" stroke="#43d5ff" stroke-width="3" stroke-linecap="round" filter="url(#atlasBotGlow)"/>
          <circle cx="120" cy="198" r="4" fill="#9cecff"/>
          <path d="M67 179 Q48 188 47 211 M173 179 Q192 188 193 211" fill="none" stroke="#4d9ee7" stroke-width="13" stroke-linecap="round"/>
          <circle cx="47" cy="213" r="10" fill="#1a4d87" stroke="#75caff" stroke-width="2"/>
          <circle cx="193" cy="213" r="10" fill="#1a4d87" stroke="#75caff" stroke-width="2"/>
          <path d="M120 43 V27" stroke="#5bbaff" stroke-width="5" stroke-linecap="round"/>
          <circle cx="120" cy="21" r="8" fill="#2ecfff" stroke="#c2f6ff" stroke-width="2" filter="url(#atlasBotGlow)"/>
          <rect x="49" y="42" width="142" height="126" rx="43" fill="url(#atlasBotShell)" stroke="#a7dcff" stroke-width="2.5"/>
          <path d="M59 84 Q66 48 105 47" fill="none" stroke="#fff" stroke-width="5" opacity=".3" stroke-linecap="round"/>
          <rect x="61" y="68" width="118" height="79" rx="30" fill="url(#atlasBotFace)" stroke="#2d83cf" stroke-width="2"/>
          <path d="M82 106 Q95 90 108 106 M132 106 Q145 90 158 106" fill="none" stroke="#4bdcff" stroke-width="7" stroke-linecap="round" filter="url(#atlasBotGlow)"/>
          <path d="M100 126 Q120 139 140 126" fill="none" stroke="#7eeaff" stroke-width="3" stroke-linecap="round"/>
          <circle cx="52" cy="105" r="9" fill="#174b87" stroke="#8fd7ff" stroke-width="2"/>
          <circle cx="188" cy="105" r="9" fill="#174b87" stroke="#8fd7ff" stroke-width="2"/>
          <path d="M76 155 Q120 169 164 155" fill="none" stroke="#8fd7ff" stroke-width="2" opacity=".65"/>
        </svg>
        <span class="mascot-spark mascot-spark-one">✦</span><span class="mascot-spark mascot-spark-two">·</span>
      </div>
    </section>
    <section class="hero-section" aria-label="Welcome">
      <div class="hero-copy">
        <div class="hero-label"><span>${icons.sparkle}</span> WELCOME TO ATLAS LEARN</div>
        <h1>Good ${new Date().getHours() < 12 ? 'morning' : new Date().getHours() < 17 ? 'afternoon' : 'evening'}, ${firstName}.</h1>
        <p>${education.label ? `Your learning journey in ${escapeHTML(education.label)} is taking shape.` : 'A clear view of your learning, progress and next steps starts here.'}</p>
        <div class="hero-actions">
          <button type="button" class="primary-button" data-page="learn">Start Learning ${icons.arrowRight}</button>
          <button type="button" class="outline-button" data-page="explore-subjects">Explore Subjects ${icons.arrowRight}</button>
          <button type="button" class="secondary-button" data-start-quick10>Quick 10 ${icons.arrowRight}</button>
          <button type="button" class="secondary-button" data-start-endless>Endless practice ${icons.arrowRight}</button>
        </div>
      </div>
      <div class="hero-art" aria-hidden="true">
        <div class="hero-globe">
          <span class="globe-icon">🌍</span>
          <span class="globe-ring r1"></span>
          <span class="globe-ring r2"></span>
          <span class="globe-ring r3"></span>
          <div class="globe-dots" id="globe-dots"></div>
        </div>
        <div class="academic-shapes">
          <span class="shape s1"></span>
          <span class="shape s2"></span>
          <span class="shape s3"></span>
        </div>
      </div>
    </section>
    <section class="engagement-dashboard-grid" aria-label="Your learning plan">
      <article class="section-card engagement-card continue-card" ${state.settings.automationContinue === false ? 'hidden' : ''}>
        <div class="engagement-card-top"><span class="engagement-icon">↗</span><span class="eyebrow">PICK UP YOUR LEARNING</span></div>
        <h2>${state.history.length ? 'Continue where you left off' : 'Start your first quiz'}</h2>
        <p>${state.history.length ? `Your recent stop was ${escapeHTML(state.history[0].title)}. Come back for a quick refresher.` : 'A short quiz is a friendly way to get your learning journey underway.'}</p>
        <button type="button" class="primary-button" ${state.history.length ? `data-start-quiz="${continueQuiz}"` : 'data-page="learn"'}>${state.history.length ? 'Continue learning' : 'Choose your first quiz'} ${icons.arrowRight}</button>
      </article>
      <article class="section-card engagement-card daily-goal-card" ${state.settings.automationGoal === false ? 'hidden' : ''}>
        <div class="engagement-card-top"><span class="engagement-icon">◎</span><span class="eyebrow">TODAY’S GOAL</span></div>
        <div class="goal-ring ${goal.complete ? 'complete' : ''}" role="progressbar" aria-label="Daily question goal" aria-valuenow="${goal.answered}" aria-valuemin="0" aria-valuemax="${goal.target}" style="--goal-progress:${goal.percent}%"><div><strong>${goal.answered}</strong><span>of ${goal.target}</span></div></div>
        <p>${goal.complete ? 'Goal complete. Lovely work.' : goal.answered ? `${goal.remaining} more question${goal.remaining === 1 ? '' : 's'} to reach your goal.` : 'Your first quiz will start today’s progress.'}</p>
        <button type="button" class="text-button" data-page="settings">Adjust daily goal</button>
      </article>
      <article class="section-card engagement-card streak-card" ${state.settings.automationStreak === false ? 'hidden' : ''}>
        <div class="engagement-card-top"><span class="engagement-icon">🔥</span><span class="eyebrow">LEARNING STREAK</span></div>
        <strong class="engagement-number">${streak || '—'} <small>${streak ? `day${streak === 1 ? '' : 's'}` : 'Start with one quiz'}</small></strong>
        <p>${eveningRisk ? 'No activity today yet. A quick session can keep your streak going.' : `Longest streak: ${signedIn ? (state.engagementSummary?.longest || '—') : (streakOverview.longest || '—')} days.`}</p>
        <span class="freeze-status">${freezeUsed ? 'This week’s free freeze has been used.' : 'One free streak freeze is available this week.'}</span>
      </article>
      <article class="section-card engagement-card challenge-card" ${state.settings.automationChallenge === false ? 'hidden' : ''}>
        <div class="engagement-card-top"><span class="engagement-icon">✦</span><span class="eyebrow">DAILY CHALLENGE</span></div>
        <h2>Five for today</h2>
        <p>${challengeDone ? 'You’ve completed today’s challenge. A new one arrives tomorrow.' : 'Five questions, the same for everyone today. One attempt counts.'}</p>
        <button type="button" class="${challengeDone ? 'secondary-button' : 'primary-button'}" data-start-daily-challenge ${challengeDone ? 'disabled' : ''}>${challengeDone ? 'Completed today' : 'Start daily challenge'} ${challengeDone ? '✓' : icons.arrowRight}</button>
      </article>
      <article class="section-card engagement-card review-card" ${state.settings.automationReview === false ? 'hidden' : ''}>
        <div class="engagement-card-top"><span class="engagement-icon">↺</span><span class="eyebrow">SMART REVIEW</span></div>
        <h2>${reviewDue ? `${reviewDue} ready to revisit` : 'Review when it’s due'}</h2>
        <p>${reviewDue ? 'A few short reviews help tricky ideas stick.' : 'Questions you missed will return on a gentle 1, 3, 7 and 14-day schedule.'}</p>
        <button type="button" class="secondary-button" data-start-review ${reviewDue ? '' : 'disabled'}>${reviewDue ? 'Review mistakes' : 'Nothing due today'}</button>
      </article>
      <article class="section-card engagement-card weekly-summary-card" ${state.settings.automationWeekly === false ? 'hidden' : ''}>
        <div class="engagement-card-top"><span class="engagement-icon">▥</span><span class="eyebrow">THIS WEEK</span></div>
        ${weeklySummary.current.entries.length
          ? `<h2>${weeklySummary.current.total} questions answered</h2><p>${weeklySummary.current.accuracy}% accuracy${weeklySummary.trend === null ? '' : ` · ${weeklySummary.trend >= 0 ? '+' : ''}${weeklySummary.trend} points vs last week`}</p><div class="weekly-subjects">${weeklySummary.best ? `<span>Strongest: <strong>${escapeHTML(weeklySummary.best.name)}</strong></span>` : ''}${weeklySummary.weakest && weeklySummary.weakest.category !== weeklySummary.best?.category ? `<span>Revisit: <strong>${escapeHTML(weeklySummary.weakest.name)}</strong></span>` : ''}</div>`
          : '<h2>Your week starts with one quiz</h2><p>Weekly questions and accuracy will show here as you learn.</p>'}
      </article>
      <article class="section-card engagement-card recommendation-card" ${state.settings.automationRecommendation === false ? 'hidden' : ''}>
        <div class="engagement-card-top"><span class="engagement-icon">✧</span><span class="eyebrow">RECOMMENDED NEXT</span></div>
        <h2>${escapeHTML(recommendation.title)}</h2><p>${escapeHTML(recommendationReason)}</p>
        <button type="button" class="secondary-button" data-start-quiz="${recommendation.id}">Start this quiz ${icons.arrowRight}</button>
      </article>
      <article class="section-card engagement-card exam-plan-card" ${state.settings.automationExam === false ? 'hidden' : ''}>
        <div class="engagement-card-top"><span class="engagement-icon">⌛</span><span class="eyebrow">EXAM PLAN</span></div>
        ${exam
          ? `<h2>${exam.daysRemaining === 0 ? 'Exam day' : `${exam.daysRemaining} day${exam.daysRemaining === 1 ? '' : 's'} to go`}</h2><p>${escapeHTML(exam.subject)} · aim for ${exam.dailyTarget} questions each day.${exam.behind ? ` You’re ${exam.behind} questions behind plan; this pace includes a catch-up.` : ''}</p>`
          : '<h2>Planning an exam?</h2><p>Add your subject and exam date to build a calm daily study plan.</p>'}
        <button type="button" class="text-button" data-page="settings">${exam ? 'Update exam plan' : 'Create exam plan'} ${icons.arrowRight}</button>
      </article>
    </section>
    <section class="stat-grid dashboard-stat-grid" aria-label="Learning overview">
      ${statCard('play', 'brand', 'Quizzes attempted', state.stats.quizzes || '—', state.stats.quizzes ? `${state.history.length} score${state.history.length === 1 ? '' : 's'} recorded` : 'Your first quiz is ready')}
      ${statCard('target', 'brand', 'Average score', average === null ? '—' : `${average}%`, average === null ? 'Complete a quiz to get started' : `Across ${state.history.length} quizzes`)}
      ${statCard('clock', 'success', 'Learning time', elapsedSeconds ? formatLearningDuration(elapsedSeconds) : '—', elapsedSeconds ? 'Time in completed sessions' : 'Tracked from your next quiz') }
      ${statCard('chart', 'warning', 'Topics completed', state.topicCompletions.length || '—', state.topicCompletions.length ? 'Unique topics mastered' : 'Explore a topic to begin')}
    </section>
    <section class="dashboard-grid dashboard-main-grid">
      <article class="section-card dashboard-subjects-card" style="grid-column: 1 / -1;">
        <div class="section-heading">
          <div><h2>Explore Subjects</h2><p>Browse the global catalogue across every education level.</p></div>
          <button type="button" class="text-button" data-page="explore-subjects">View All ${icons.arrowRight}</button>
        </div>
        <div class="subjects-grid">
          ${topSubjects.map(subject => subjectCardMarkup(subject)).join('')}
        </div>
      </article>
      <article class="section-card dashboard-ai-card">
        <div class="ai-assistant-card">
          <div class="ai-assistant-header">
            <span class="ai-icon">${icons.sparkles}</span>
            <h3>AI Learning Assistant</h3>
            <span class="ai-status">Demo Mode</span>
          </div>
          <p>Stuck on a question? Ask Atlas AI for help with explanations, hints, step-by-step solutions and follow-up questions.</p>
          <div class="ai-features">
            <div class="ai-feature">${icons.arrowRight} Explain questions you don't understand</div>
            <div class="ai-feature">${icons.arrowRight} Get hints before revealing the answer</div>
            <div class="ai-feature">${icons.arrowRight} Step-by-step problem solving</div>
            <div class="ai-feature">${icons.arrowRight} Continue with follow-up questions</div>
          </div>
          <button type="button" class="primary-button ai-open-btn" data-page="ai-chat">Ask Atlas AI ${icons.arrowRight}</button>
          <div class="ai-illustration">${icons.target}</div>
        </div>
      </article>
      <article class="section-card dashboard-progress-card">
        <div class="section-heading">
          <div><h2>Learning Progress</h2><p>Your overall completion across all subjects.</p></div>
          <span class="progress-badge">${isPremium ? 'Premium Member' : 'Free Member'}</span>
        </div>
        <div class="progress-stats">
          <div class="progress-stat"><span class="stat-label">Quizzes</span><span class="stat-value">${state.stats.quizzes || '—'}</span><span class="stat-sub">attempted</span></div>
          <div class="progress-stat"><span class="stat-label">Topics</span><span class="stat-value">${state.topicCompletions.length || '—'}</span><span class="stat-sub">completed</span></div>
          <div class="progress-stat"><span class="stat-label">Streak</span><span class="stat-value">${streak || '—'}</span><span class="stat-sub">days</span></div>
        </div>
        <div class="circular-progress" role="progressbar" aria-label="Overall progress" aria-valuenow="${topicProgressPercent}" aria-valuemin="0" aria-valuemax="100">
          <svg viewBox="0 0 120 120">
            <circle class="bg" cx="60" cy="60" r="45"></circle>
            <circle class="ring" cx="60" cy="60" r="45" style="stroke-dashoffset: ${283 - (283 * topicProgressPercent) / 100}"></circle>
          </svg>
          <div class="circular-content"><div class="circular-value">${topicProgressPercent}%<small>complete</small></div></div>
        </div>
        <div class="progress-chart">
          ${['Quizzes', 'Topics', 'Streak'].map((label, index) => {
            const value = index === 0 ? state.stats.quizzes : index === 1 ? state.topicCompletions.length : streak;
            const max = Math.max(10, value * 1.5);
            const pct = Math.min(100, Math.round((value / max) * 100));
            const tone = index === 0 ? 'brand' : index === 1 ? 'smoke' : 'success';
            return `<div class="progress-bar ${tone}" style="height:${pct}%"><span class="progress-bar-label">${label}</span></div>`;
          }).join('')}
        </div>
      </article>
      <article class="section-card dashboard-topics-card">
        <div class="section-heading">
          <div><h2>Popular Topics</h2><p>Trending topics across the catalogue.</p></div>
          <button type="button" class="text-button" data-page="search">View All ${icons.arrowRight}</button>
        </div>
        <div class="topics-grid">
          ${topTopics.map((topic, index) => topicCardMarkup(topic, index + 1)).join('')}
        </div>
      </article>
    </section>
    ${certificates.length ? `<section class="dashboard-certificate-card"><div class="dashboard-certificate-icon" aria-hidden="true">🎓</div><div><div class="eyebrow">PERFECT SCORE ACHIEVEMENT</div><h2>Your learning milestone is certificate-eligible</h2><p>${certificates.length} perfect-score quiz${certificates.length === 1 ? '' : 'zes'} recorded. Certificates are issued by Atlas Learn and are not official accreditation.</p></div><button type="button" class="${isPremium ? 'primary-button' : 'secondary-button'}" ${isPremium ? 'data-page="premium"' : 'data-membership-feature="premiumCertificate"'}>${isPremium ? 'Open certificates' : 'Explore certificate benefits'} ${icons.arrowRight}</button></section>` : ''}
    ${state.settings.automationWeekly === false ? '' : `<div class="dashboard-weekly-activity"><span>This week</span><strong>${completedThisWeek} quiz${completedThisWeek === 1 ? '' : 'zes'} completed</strong><div class="goal-progress"><span style="width:${Math.min(100, completedThisWeek / 3 * 100)}%"></span></div><small>${Math.min(completedThisWeek, 3)} / 3 toward your weekly goal</small></div>`}
  `;
}

function subjectCardMarkup(subject) {
  const iconClass = `subject-icon ${subject.icon ? subject.icon.toLowerCase().replace(/[^a-z]/g, '') : 'default'}`;
  return `<article class="subject-card" data-open-subject="${escapeHTML(subject.id)}" aria-label="Open ${escapeHTML(subject.name)}">
    <span class="subject-icon ${iconClass}">${subject.icon || '✦'}</span>
    <h3>${escapeHTML(subject.name)}</h3>
    <p>${escapeHTML(subject.description || 'Explore this subject')}</p>
    <button type="button" class="text-button" data-open-subject="${escapeHTML(subject.id)}">Open ${icons.arrowRight}</button>
  </article>`;
}

function topicCardMarkup(topic, rank) {
  const iconClass = `topic-icon ${topic.subjectIcon ? topic.subjectIcon.toLowerCase().replace(/[^a-z]/g, '') : 'default'}`;
  return `<article class="topic-card" data-open-topic="${escapeHTML(topic.id)}" aria-label="Open ${escapeHTML(topic.name)}">
    <span class="topic-rank">#${rank}</span>
    <span class="topic-icon ${iconClass}">${topic.subjectIcon || '✦'}</span>
    <h4>${escapeHTML(topic.name)}</h4>
    <p>${escapeHTML(topic.description || 'Explore this topic')}</p>
    <span class="topic-meta">${topic.subjectName} · ${topic.lessons ? topic.lessons.length : 0} lessons</span>
  </article>`;
}

function certificatesPage() {
  const verifiedHistory = trustedQuizHistory();
  const certs = state.certificates.filter(certificate => verifiedHistory.some(entry =>
    entry.quizId === certificate.quizId && entry.date === certificate.completionDate &&
    entry.total > 0 && entry.correct === entry.total
  ));
  return `${pageHeading('YOUR CERTIFICATES', 'Certificates', 'Perfect-score quiz certificates issued by Atlas Learn.', '')}
    <section class="certificate-list">
      ${certs.length ? certs.map(cert => `<article class="certificate-row"><div class="certificate-icon">🎓</div><div class="certificate-copy"><strong>${escapeHTML(cert.title)}</strong><span>${escapeHTML(cert.course || cert.quizId)}</span></div><span class="certificate-date">${formatDate(cert.completionDate)}</span><button type="button" class="text-button" data-cert-id="${escapeHTML(cert.id)}">View ${icons.arrowRight}</button></article>`).join('') : '<div class="empty-state"><div class="empty-icon">🎓</div><h3>No certificates yet</h3><p>Earn a perfect score on any quiz to unlock a certificate.</p></div>'} 
    </section>`;
}

function helpPage() {
  return `${pageHeading('HELP & SUPPORT', 'Help & Support', 'Get assistance with Atlas Learn.', '')}
    <section class="help-grid">
      <article class="help-card"><h3>FAQ</h3><p>Common questions about quizzes, progress and membership.</p><button type="button" class="text-button">View FAQ ${icons.arrowRight}</button></article>
      <article class="help-card"><h3>Contact</h3><p>Reach out to the Atlas Learn support team.</p><button type="button" class="text-button">Contact Support ${icons.arrowRight}</button></article>
      <article class="help-card"><h3>Demo Mode</h3><p>Atlas Learn runs in local demo mode. No data is sent to a server.</p><button type="button" class="text-button">Learn More ${icons.arrowRight}</button></article>
    </section>`;
}

function globeDots() {
  const dots = [];
  for (let i = 0; i < 24; i++) {
    const angle = (i / 24) * Math.PI * 2;
    const x = 50 + Math.cos(angle) * 42;
    const y = 50 + Math.sin(angle) * 42;
    const delay = i * 0.15;
    dots.push(`<span class="globe-dot" style="left:${x}%;top:${y}%;animation-delay:${delay}s"></span>`);
  }
  return dots.join('');
}

function quizCard(quiz) {
  const category = categoryFor(quiz.category);
  const isLocked = !premiumQuizAccessAllowed(quiz);
  return `<article class="quiz-card">${`<div class="quiz-card-top">${quizMark(quiz.category)}<span class="difficulty ${quiz.difficulty.toLowerCase()}">${quiz.difficulty}</span></div>`}
    <h3>${escapeHTML(quiz.title)}</h3><p>${escapeHTML(quiz.description)}</p>
    <div class="quiz-card-meta"><span>${icons.clock}${quiz.duration} min</span><span>${quiz.questions.length} questions</span><span>${escapeHTML(category?.name || '')}</span></div>
    ${isLocked ? `<div class="quiz-lock-preview"><span>${icons.lock} PREMIUM QUIZ</span><p>${escapeHTML(quiz.description)}</p><button type="button" class="lock-note" data-membership-feature="premiumQuiz">See Premium benefits ${icons.arrow}</button></div>` : `<button type="button" class="primary-button" data-start-quiz="${quiz.id}">Start quiz ${icons.arrow}</button>`}</article>`;
}
function explorePage() {
  const filtered = quizzes.filter(quiz => {
    const categoryMatch = selectedCategory === 'all' || quiz.category === selectedCategory;
    const searchMatch = `${quiz.title} ${quiz.description} ${categoryFor(quiz.category)?.name || ''}`.toLowerCase().includes(searchQuery.toLowerCase());
    return categoryMatch && searchMatch;
  });
  return `${pageHeading('KEEP YOUR CURIOSITY CLOSE', 'Explore quizzes', 'Short, thoughtful sessions to grow your knowledge.', '<div class="heading-actions"><button type="button" class="primary-button" data-start-quick10>Quick 10</button><button type="button" class="secondary-button" data-start-endless>Endless practice</button><button type="button" class="secondary-button" data-page="quiz-builder">Build a custom quiz</button><button type="button" class="secondary-button" data-page="categories">Browse categories</button></div>')}
    <div class="filter-bar"><label class="search-box" data-label="Search quizzes">${icons.search}<input id="quiz-search" type="search" value="${escapeHTML(searchQuery)}" placeholder="Search quizzes..." aria-label="Search quizzes"></label>
      <button class="filter-chip ${selectedCategory === 'all' ? 'active' : ''}" data-category-filter="all">All topics</button>
      ${categories.map(category => `<button class="filter-chip ${selectedCategory === category.id ? 'active' : ''}" data-category-filter="${category.id}">${category.emoji} ${category.name}</button>`).join('')}
    </div>
    ${filtered.length ? `<div class="quiz-grid">${filtered.map(quizCard).join('')}</div>` : '<div class="empty-state"><div class="empty-icon">🔎</div><h3>No quizzes found</h3><p>Try a different search or topic.</p><button class="text-button" data-clear-search>Clear filters</button></div>'}`;
}
function categoriesPage() {
  return `${pageHeading('FIND YOUR NEXT FOCUS', 'Explore by category', 'Pick a topic, follow your curiosity, and learn at your own pace.')}
    <div class="category-grid">${categories.map(category => {
      const count = quizzes.filter(quiz => quiz.category === category.id).length;
      return `<article class="category-card" tabindex="0" role="button" data-open-category="${category.id}" aria-label="Explore ${category.name} quizzes">${quizMark(category.id)}<h3>${category.name}</h3><p>${category.description}</p><div class="category-card-footer"><span>${count} quizzes</span><span>Explore →</span></div></article>`;
    }).join('')}</div>
    <div class="demo-warning" style="margin-top:18px">Quizzes are available in demo mode. A connected learning catalog could add new courses and question sets.</div>`;
}

function educationPreferences() {
  return state.profile.education;
}
function saveEducationPreferences(changes, message = '') {
  const education = educationPreferences();
  const previous = structuredClone(education);
  Object.assign(education, changes);
  if (!persist()) {
    Object.assign(education, previous);
    return false;
  }
  if (message) showToast(message, 'success');
  return true;
}
function educationInitialStage() {
  const preference = educationPreferences();
  if (!preference.levelId) return 'levels';
  if (!preference.curriculumId) return 'curricula';
  if (preference.levelId === 'university') {
    if (preference.topicId) return 'topic';
    if (preference.subjectId) return 'subject';
    if (preference.semesterId) return 'units';
    if (preference.academicYearId) return 'semesters';
    if (preference.programmeId) return 'academic-years';
    if (preference.facultyId) return 'programmes';
    return 'faculties';
  }
  if (preference.levelId === 'secondary') {
    const selectedGrade = AtlasEducation.getById(AtlasEducation.grades, preference.gradeId);
    if (preference.topicId) return 'topic';
    if (preference.subjectId) return 'subject';
    if (preference.curriculumId === '844-kenya') return preference.gradeId ? 'subjects' : 'grades';
    if (preference.combinationId && selectedGrade) return 'subjects';
    if (preference.combinationId) return 'senior-grades';
    if (selectedGrade?.stage === 'Junior School') return 'subjects';
    if (preference.pathwayId) return 'combinations';
    return 'secondary-structure';
  }
  if (preference.topicId) return 'topic';
  if (preference.subjectId) return 'subject';
  if (preference.gradeId) return 'subjects';
  return 'grades';
}
function educationLabel(id, items) {
  return AtlasEducation.getById(items, id)?.name || '';
}
function educationCurrentItems() {
  const preference = educationPreferences();
  if (preference.levelId === 'university') {
    return AtlasEducation.getUnits(preference.programmeId, preference.academicYearId, preference.semesterId);
  }
  const grade = AtlasEducation.getById(AtlasEducation.grades, preference.gradeId);
  if (!grade) return [];
  const combination = AtlasEducation.pathways
    .flatMap(pathway => pathway.combinations)
    .find(item => item.id === preference.combinationId);
  return AtlasEducation.getSubjectsForGrade(grade.id, combination?.subjectIds || grade.subjectIds);
}
function educationSelectedItem() {
  return educationCurrentItems().find(item => item.id === educationPreferences().subjectId) || null;
}
function educationCatalogSubjects() {
  return [...AtlasEducation.subjects, ...AtlasEducation.university.flatMap(faculty => faculty.programmes).flatMap(programme => programme.units)];
}
function learningContextSummary() {
  const preference = educationPreferences();
  const level = AtlasEducation.getById(AtlasEducation.levels, preference.levelId);
  const curriculum = AtlasEducation.getById(AtlasEducation.curricula, preference.curriculumId);
  const grade = AtlasEducation.getById(AtlasEducation.grades, preference.gradeId);
  const programme = AtlasEducation.getProgramme(preference.programmeId);
  const faculty = AtlasEducation.faculties.find(item => item.id === preference.facultyId);
  const pathway = AtlasEducation.pathways.find(item => item.id === preference.pathwayId);
  const combination = pathway?.combinations.find(item => item.id === preference.combinationId);
  return {
    level,
    curriculum,
    grade,
    programme,
    faculty,
    pathway,
    combination,
    label: [
      level?.name,
      curriculum?.name,
      level?.id === 'university' ? programme?.name : grade?.name,
      level?.id === 'university' ? faculty?.name : pathway?.name,
      combination?.name
    ].filter(Boolean).join(' · ')
  };
}
function currentLearningStreak() {
  if (cloudSession?.user && cloudSyncReady) return Number(state.engagementSummary?.current) || 0;
  return AtlasStreaks.calculateStreaks(state.stats.activeDates, new Date(), state.streakFreezeWeeks).current;
}
function engagementBadges() {
  const signedIn = Boolean(cloudSession?.user && cloudSyncReady);
  if (signedIn) {
    const earned = new Map((state.engagementSummary?.badges || []).map(item => [item.slug, item]));
    return AtlasBadges.DEFINITIONS.map(item => ({
      ...item,
      earned: earned.has(item.id),
      earnedAt: earned.get(item.id)?.earned_at || null
    }));
  }
  const topicTotals = new Map();
  for (const [questionId, stats] of Object.entries(state.questionStatsLocal || {})) {
    const topic = questionId.split(':')[0];
    const total = topicTotals.get(topic) || { attempts: 0, correct: 0 };
    total.attempts += Number(stats.attempts) || 0;
    total.correct += Number(stats.correct) || 0;
    topicTotals.set(topic, total);
  }
  const streak = AtlasStreaks.calculateStreaks(state.stats.activeDates, new Date(), state.streakFreezeWeeks);
  const earned = new Set(AtlasBadges.evaluateBadges({
    quizCount: state.history.length,
    longestStreak: streak.longest,
    correctAnswers: state.stats.correct,
    dailyChallenges: state.dailyChallengeAttempts.length,
    topics: [...topicTotals.values()]
  }).map(item => item.id));
  const localAwards = new Map((state.localBadges || []).map(item => [item.id, item.earnedAt]));
  return AtlasBadges.DEFINITIONS.map(item => ({
    ...item,
    earned: earned.has(item.id) || localAwards.has(item.id),
    earnedAt: localAwards.get(item.id) || null
  }));
}
function ensureLocalBadges() {
  const earnedBefore = new Set((state.localBadges || []).map(item => item.id));
  const earned = engagementBadges().filter(item => item.earned);
  const newBadges = earned.filter(item => !earnedBefore.has(item.id));
  if (!newBadges.length) return;
  const timestamp = new Date().toISOString();
  const current = new Map((state.localBadges || []).map(item => [item.id, item]));
  for (const badge of earned) {
    if (!current.has(badge.id)) current.set(badge.id, { id: badge.id, earnedAt: timestamp });
  }
  state.localBadges = [...current.values()];
  persist();
}
function dailyGoalProgress() {
  if (cloudSession?.user && cloudSyncReady) {
    const target = AtlasGoals.normalizeGoal(state.engagementSummary?.goal || state.settings.dailyGoal);
    const answered = Math.max(0, Number(state.engagementSummary?.answered_today) || 0);
    return { answered, target, remaining: Math.max(0, target - answered), complete: answered >= target, percent: Math.min(100, Math.round(answered / target * 100)) };
  }
  return AtlasGoals.goalProgress(state.history, todayKey(), state.settings.dailyGoal);
}
function dailyChallengeCompleted() {
  if (cloudSession?.user && cloudSyncReady) return Boolean(state.engagementSummary?.challenge_complete)
    || state.pendingValidatedAttempts.some(item => item.dailyChallenge && item.challengeDate === todayKey());
  return (state.dailyChallengeAttempts || []).some(item => (item.date || item.challenge_date) === todayKey());
}
function dueReviewQuestions() {
  const signedIn = Boolean(cloudSession?.user && cloudSyncReady);
  const stats = signedIn ? state.verifiedQuestionStats : state.reviewSchedule;
  const due = signedIn
    ? Object.entries(stats || {}).filter(([, item]) => Date.parse(item.nextReviewAt) <= Date.now()).map(([questionId]) => questionId)
    : AtlasReviewScheduler.dueReviews(stats || {}).map(item => item.questionId);
  return [...new Set(due)].map(questionForEngagementId).filter(Boolean).slice(0, 10);
}
function questionForEngagementId(questionId) {
  const match = String(questionId).match(/^([a-z0-9-]+):(\d+)$/i);
  if (match) {
    const quiz = quizzes.find(item => item.id === match[1]);
    const source = quiz?.questions[Number(match[2])];
    if (source) return {
      id: questionId,
      engagementId: questionId,
      subjectId: quiz.category,
      topicId: quiz.id,
      difficulty: ({ easy: 'beginner', medium: 'intermediate', hard: 'advanced' })[quiz.difficulty.toLowerCase()] || 'beginner',
      type: 'multiple-choice',
      instructions: 'Choose the best answer.',
      prompt: source.prompt,
      options: source.options,
      answer: source.answer,
      correctAnswer: source.options[source.answer],
      explanation: source.explanation
    };
  }
  return [...AtlasQuestionBank.questions, ...state.customQuestions].find(question => question.id === questionId) || null;
}
function startReviewSession() {
  const questions = dueReviewQuestions();
  if (!questions.length) {
    showToast('Nothing is due for review right now. Your next review will appear here when it is ready.', 'success');
    return;
  }
  startBankPractice(questions, 'Review mistakes');
}
async function startDailyChallenge() {
  let date = todayKey();
  if (cloudSession?.user && cloudSyncReady && dailyChallengeCompleted()) {
    showToast('You have completed today’s challenge. A new one arrives tomorrow.', 'success');
    return;
  }
  if (!cloudSession?.user && dailyChallengeCompleted()) {
    showToast('You have completed today’s challenge. A new one arrives tomorrow.', 'success');
    return;
  }
  let questionIds;
  if (cloudSession?.user) {
    if (!cloudSyncReady) {
      showToast('Your account is still syncing. Try the daily challenge once that finishes.', 'warning');
      return;
    }
    let response;
    try { response = await window.AtlasCloud.getDailyChallenge(cloudSession.user.id); }
    catch (error) {
      showToast(error?.message || 'The daily challenge could not load. Check your connection and retry.', 'warning');
      return;
    }
    if (response?.error) {
      showToast(response.error.message || 'The daily challenge could not load. Apply the latest Supabase migration and retry.', 'warning');
      return;
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(response.data?.challenge_date || '')) {
      showToast('Today’s challenge date could not be verified. Please retry.', 'warning');
      return;
    }
    date = response.data.challenge_date;
    questionIds = response.data?.question_ids || [];
  } else {
    const pool = quizzes.filter(quiz => !quiz.premium).flatMap(quiz =>
      quiz.questions.map((question, index) => `${quiz.id}:${index}`)
    );
    questionIds = AtlasDailyChallenge.selectDailyChallenge(pool, date);
  }
  const questions = questionIds.map(questionForEngagementId);
  if (questions.length !== 5 || questions.some(question => !question)) {
    showToast('Today’s challenge questions are unavailable. Please try again later.', 'warning');
    return;
  }
  if (!recordQuizStart()) return;
  if (timerId) window.clearInterval(timerId);
  activeQuiz = {
    id: 'daily-challenge',
    title: 'Daily Challenge',
    category: 'challenge',
    difficulty: 'Mixed',
    duration: 0,
    premium: false,
    description: 'Five questions picked for today. Everyone gets the same challenge.',
    metadata: {}
  };
  quizSession = {
    questions: questions.map((question, index) => ({ ...question, challengeIndex: index })),
    current: 0,
    selected: null,
    answers: [],
    feedbackAnnounced: [],
    remaining: 0,
    finished: false,
    timerEnabled: false,
    startedAt: Date.now(),
    clientAttemptId: createQuizAttemptId(),
    dailyChallenge: true,
    challengeDate: date,
    showHints: true
  };
  navigate('quiz');
}
function createQuizAttemptId() {
  return globalThis.crypto?.randomUUID?.() || `attempt-${Date.now()}-${Math.random().toString(36).slice(2, 12)}`;
}
function ensurePendingAccountValidations() {
  const pendingIds = new Set(state.pendingValidatedAttempts.map(item => item.clientId));
  for (const entry of state.history) {
    if (entry.verified || pendingIds.has(entry.attemptId)) continue;
    const quiz = quizzes.find(item => item.id === entry.quizId && !item.premium);
    if (!quiz || !Array.isArray(entry.quizAnswers) || entry.quizAnswers.length !== quiz.questions.length) continue;
    if (entry.quizAnswers.some(answer => answer !== null && (!Number.isInteger(answer) || answer < 0 || answer > 3))) continue;
    const attempt = {
      clientId: entry.attemptId || createQuizAttemptId(),
      quizId: quiz.id,
      dailyChallenge: false,
      challengeDate: todayKey(new Date(entry.date)),
      answers: entry.quizAnswers,
      durationSeconds: entry.durationSeconds
    };
    entry.attemptId = attempt.clientId;
    state.pendingValidatedAttempts.push(attempt);
    pendingIds.add(attempt.clientId);
  }
  state.pendingValidatedAttempts = state.pendingValidatedAttempts.slice(-100);
}
function totalLearningSeconds(entries = state.history) {
  return entries.reduce((total, entry) =>
    total + (Number.isFinite(entry.durationSeconds) && entry.durationSeconds > 0 ? entry.durationSeconds : 0), 0);
}
function formatLearningDuration(seconds) {
  const minutes = Math.round(seconds / 60);
  if (minutes < 60) return `${minutes} min`;
  const hours = Math.floor(minutes / 60);
  const remainder = minutes % 60;
  return remainder ? `${hours} hr ${remainder} min` : `${hours} hr`;
}
function recordTopicCompletions(quiz, questions, answers, completedAt) {
  const metadata = quiz?.metadata;
  if (!metadata?.educationLevelId || !metadata?.gradeId) return;
  const availableSubjects = educationCatalogSubjects();
  const completions = new Map(state.topicCompletions.map(item => [item.contextKey, item]));
  const topicQuestions = new Map();
  questions.forEach((question, index) => {
    if (!question.subjectId || !question.topicId || !bankResponseComplete(answers[index]?.response)) return;
    const key = `${question.subjectId}|${question.topicId}`;
    topicQuestions.set(key, (topicQuestions.get(key) || 0) + 1);
  });
  for (const [topicKey, answeredCount] of topicQuestions) {
    const [subjectId, topicId] = topicKey.split('|');
    const questionCount = questions.filter(question => question.subjectId === subjectId && question.topicId === topicId).length;
    if (answeredCount !== questionCount) continue;
    const subject = availableSubjects.find(item => item.id === subjectId);
    if (!subject || !subject.topics.some(topic => topic.id === topicId)) continue;
    const contextKey = [
      metadata.countryId, metadata.curriculumId, metadata.educationLevelId, metadata.gradeId,
      subjectId, topicId
    ].join('|');
    if (completions.has(contextKey)) continue;
    completions.set(contextKey, {
      contextKey,
      countryId: metadata.countryId,
      curriculumId: metadata.curriculumId,
      educationLevelId: metadata.educationLevelId,
      gradeId: metadata.gradeId,
      subjectId,
      topicId,
      combinationId: metadata.combinationId || '',
      title: quiz.title,
      completedAt
    });
  }
  state.topicCompletions = [...completions.values()].slice(-1000);
}
function completionContextKey(countryId, curriculumId, levelId, gradeId, subjectId, topicId) {
  return [countryId, curriculumId, levelId, gradeId, subjectId, topicId].join('|');
}
function currentGradeTopicProgress() {
  const preference = educationPreferences();
  if (!preference.levelId || !preference.gradeId) return null;
  const subjects = educationCurrentItems();
  const topics = subjects.flatMap(subject => subject.topics.map(topic => ({ subject, topic })));
  if (!topics.length) return null;
  const completed = new Set(state.topicCompletions.map(item => item.contextKey));
  const completedCount = topics.filter(({ subject, topic }) =>
    completed.has(completionContextKey(preference.countryId, preference.curriculumId, preference.levelId, preference.gradeId, subject.id, topic.id))
  ).length;
  return { subjects, topics, completedCount, percent: Math.round(completedCount / topics.length * 100) };
}
function analyticsRecords() {
  const attempts = new Map(state.quizAttempts.map(attempt => [attempt.id, attempt]));
  const subjects = educationCatalogSubjects();
  return state.history.map(entry => {
    const attempt = attempts.get(entry.attemptId);
    const metadata = attempt?.metadata || {};
    const subject = subjects.find(item => item.id === metadata.subjectId);
    const topic = subject?.topics.find(item => item.id === metadata.topicId);
    const category = categoryFor(entry.category);
    return {
      ...entry,
      attempt,
      levelId: metadata.educationLevelId || '',
      subjectId: metadata.subjectId || entry.category || '',
      subjectName: subject?.name || category?.name || 'Other quiz',
      topicId: metadata.topicId || '',
      topicName: topic?.name || '',
      gradeId: metadata.gradeId || ''
    };
  });
}
function analyticsDateFilter(records, range) {
  if (range === 'all') return records;
  const days = Number(range);
  if (!Number.isFinite(days) || days <= 0) return records;
  const cutoff = Date.now() - days * 86400000;
  return records.filter(entry => Date.parse(entry.date) >= cutoff);
}
function filteredAnalyticsRecords(filters = analyticsFilters) {
  return analyticsDateFilter(analyticsRecords(), filters.range).filter(entry =>
    (filters.levelId === 'all' || entry.levelId === filters.levelId) &&
    (filters.subjectId === 'all' || entry.subjectId === filters.subjectId) &&
    (filters.topicId === 'all' || entry.topicId === filters.topicId ||
      entry.attempt?.questions?.some(question => question.topicId === filters.topicId))
  );
}
function analyticsSubjectRows(records) {
  const groups = new Map();
  for (const entry of records) {
    const id = entry.subjectId || entry.category || 'other';
    const row = groups.get(id) || { id, name: entry.subjectName, correct: 0, total: 0, attempts: 0 };
    row.correct += entry.correct;
    row.total += entry.total;
    row.attempts += 1;
    groups.set(id, row);
  }
  return [...groups.values()].map(row => ({ ...row, score: row.total ? Math.round(row.correct / row.total * 100) : null }))
    .sort((left, right) => right.score - left.score || right.attempts - left.attempts);
}
function analyticsTopicRows(range, filters) {
  const subjects = educationCatalogSubjects();
  const groups = new Map();
  for (const [key, entries] of Object.entries(state.topicPerformance)) {
    const [countryId, curriculumId, levelId, gradeId, subjectId, topicId] = key.split('|');
    if (!topicId || topicId === '*') continue;
    if (filters.levelId !== 'all' && levelId !== filters.levelId) continue;
    if (filters.subjectId !== 'all' && subjectId !== filters.subjectId) continue;
    if (filters.topicId !== 'all' && topicId !== filters.topicId) continue;
    const subject = subjects.find(item => item.id === subjectId);
    const topic = subject?.topics.find(item => item.id === topicId);
    if (!subject || !topic) continue;
    const keyId = `${levelId}|${gradeId}|${subjectId}|${topicId}`;
    const group = groups.get(keyId) || { key: keyId, countryId, curriculumId, levelId, gradeId, subjectId, topicId, subject: subject.name, topic: topic.name, correct: 0, total: 0 };
    const datedEntries = analyticsDateFilter(entries, range).filter(entry => entry.answered !== false);
    group.correct += datedEntries.filter(entry => entry.correct).length;
    group.total += datedEntries.length;
    groups.set(keyId, group);
  }
  return [...groups.values()].filter(item => item.total)
    .map(item => ({ ...item, score: Math.round(item.correct / item.total * 100) }))
    .sort((left, right) => right.total - left.total || right.score - left.score);
}
function activityTrend(records, dayCount = 7) {
  const days = [];
  for (let offset = dayCount - 1; offset >= 0; offset -= 1) {
    const date = new Date();
    date.setHours(0, 0, 0, 0);
    date.setDate(date.getDate() - offset);
    const key = todayKey(date);
    const sessions = records.filter(entry => todayKey(new Date(entry.date)) === key);
    const total = sessions.reduce((sum, entry) => sum + entry.total, 0);
    const correct = sessions.reduce((sum, entry) => sum + entry.correct, 0);
    days.push({
      key,
      label: date.toLocaleDateString(undefined, { weekday: 'short' }),
      sessions: sessions.length,
      score: total ? Math.round(correct / total * 100) : null
    });
  }
  return days;
}
function educationBreadcrumbs() {
  const preference = educationPreferences();
  const crumbs = [{ label: 'Education levels', stage: 'levels' }];
  const level = AtlasEducation.getById(AtlasEducation.levels, preference.levelId);
  if (level) crumbs.push({ label: level.shortName, stage: 'curricula' });
  if (preference.curriculumId) {
    const curriculum = AtlasEducation.getById(AtlasEducation.curricula, preference.curriculumId);
    if (curriculum) crumbs.push({ label: curriculum.name, stage: preference.levelId === 'secondary' ? 'secondary-structure' : preference.levelId === 'university' ? 'faculties' : 'grades' });
  }
  if (preference.levelId === 'secondary') {
    if (preference.pathwayId) {
      const pathway = AtlasEducation.getById(AtlasEducation.pathways, preference.pathwayId);
      if (pathway) crumbs.push({ label: pathway.name, stage: 'combinations' });
    }
    if (preference.combinationId) {
      const combination = AtlasEducation.pathways.flatMap(pathway => pathway.combinations).find(item => item.id === preference.combinationId);
      if (combination) crumbs.push({ label: combination.name, stage: 'senior-grades' });
    }
  }
  if (preference.levelId === 'university') {
    const faculty = AtlasEducation.faculties.find(item => item.id === preference.facultyId);
    const programme = AtlasEducation.getProgramme(preference.programmeId);
    if (faculty) crumbs.push({ label: faculty.name, stage: 'programmes' });
    if (programme) crumbs.push({ label: programme.name, stage: 'academic-years' });
    if (preference.academicYearId) crumbs.push({ label: educationLabel(preference.academicYearId, AtlasEducation.grades), stage: 'semesters' });
    if (preference.semesterId) crumbs.push({ label: `Semester ${preference.semesterId.slice(-1)}`, stage: 'units' });
  } else if (preference.gradeId) {
    const grade = AtlasEducation.getById(AtlasEducation.grades, preference.gradeId);
    if (grade) crumbs.push({ label: grade.name, stage: 'subjects' });
  }
  const selected = educationSelectedItem();
  if (selected) crumbs.push({ label: selected.name, stage: 'subject' });
  const topic = selected?.topics.find(item => item.id === preference.topicId);
  if (topic) crumbs.push({ label: topic.name, stage: 'topic' });
  return crumbs;
}
function educationBackButton(stage) {
  return `<button type="button" class="secondary-button education-back" data-education-back="${stage}">← Back</button>`;
}
function educationHeading(eyebrow, title, description, backStage = 'levels') {
  const crumbs = educationBreadcrumbs();
  const breadcrumbs = crumbs.map((crumb, index) =>
    `<button type="button" class="education-crumb ${index === crumbs.length - 1 ? 'current' : ''}" data-education-back="${crumb.stage}" ${index === crumbs.length - 1 ? 'aria-current="step"' : ''}>${escapeHTML(crumb.label)}</button>`
  ).join('<span aria-hidden="true">/</span>');
  return `${pageHeading(eyebrow, title, description, educationBackButton(backStage))}
    <nav class="education-breadcrumbs" aria-label="Education navigation">${breadcrumbs}</nav>`;
}
function educationCard(id, name, description, icon, dataAttribute) {
  return `<button type="button" class="education-card" ${dataAttribute}="${escapeHTML(id)}">
    <span class="education-card-icon" aria-hidden="true">${icon}</span><span class="education-card-copy"><strong>${escapeHTML(name)}</strong><small>${escapeHTML(description)}</small></span><span class="education-card-arrow" aria-hidden="true">→</span>
  </button>`;
}
function educationContentNotice() {
  return '<p class="education-sample-note"><strong>Sample learning content</strong> · These examples demonstrate navigation and are not verified official curriculum requirements.</p>';
}
function educationSubjectCards(items, unit = false) {
  const query = educationSearchQuery.trim().toLocaleLowerCase();
  const recentIds = new Set(educationPreferences().recentSubjectIds);
  const recent = educationPreferences().recentSubjectIds
    .map(id => AtlasEducation.subjects.find(item => item.id === id) || AtlasEducation.university.flatMap(faculty => faculty.programmes).flatMap(programme => programme.units).find(item => item.id === id))
    .filter(item => item && items.some(current => current.id === item.id) && (!query || `${item.name} ${item.description}`.toLocaleLowerCase().includes(query)));
  const filtered = items.filter(item =>
    (!recentIds.has(item.id) || query) && `${item.name} ${item.description}`.toLocaleLowerCase().includes(query));
  return `<label class="education-search" data-label="Search subjects">${icons.search}<input id="education-subject-search" type="search" value="${escapeHTML(educationSearchQuery)}" placeholder="Search subjects..." aria-label="Search subjects"></label>
    ${!query && recent.length ? `<section class="education-recent"><h3>Recently accessed</h3><div class="education-card-grid">${recent.map(item => educationCard(item.id, item.name, item.description, unit ? '📘' : AtlasEducation.subjects.find(subject => subject.id === item.id)?.icon || '📘', 'data-education-subject')).join('')}</div></section>` : ''}
    ${filtered.length
      ? `<div class="education-card-grid">${filtered.map(item => educationCard(item.id, item.name, item.description, unit ? '📘' : item.icon, 'data-education-subject')).join('')}</div>`
      : recent.length && !query ? '' : '<div class="empty-state"><div class="empty-icon">🔎</div><h3>No subjects found</h3><p>Try another subject name.</p></div>'}`;
}
function questionSetKey(levelId, subjectId) {
  return `${levelId}|${subjectId}`;
}
function educationTopicQuestions(selected, topic) {
  const preference = educationPreferences();
  const key = questionSetKey(preference.levelId, selected.id);
  const loaded = (loadedQuestionSets.get(key) || [])
    .filter(question => question.topic === topic.id)
    .map(question => AtlasQuestionContent.toBankQuestion(question, {
      curriculumId: preference.curriculumId,
      educationLevelId: preference.levelId,
      gradeId: preference.gradeId
    }));
  const legacy = AtlasQuestionBank.questions.filter(question =>
    question.subjectId === selected.id &&
    question.topicId === topic.id &&
    (!question.gradeId || question.gradeId === preference.gradeId)
  );
  return [...new Map([...legacy, ...loaded].map(question => [question.id, question])).values()];
}
function loadEducationQuestionData(selected) {
  const preference = educationPreferences();
  const levelId = preference.levelId;
  const key = questionSetKey(levelId, selected.id);
  if (!questionContentLoader?.hasDataset(levelId, selected.id) ||
    loadedQuestionSets.has(key) || questionContentLoading.has(key) || questionContentErrors.has(key)) return;
  questionContentLoading.add(key);
  questionContentErrors.delete(key);
  render();
  questionContentLoader.load(levelId, selected.id).then(questions => {
    loadedQuestionSets.set(key, questions);
    questionContentLoading.delete(key);
    if (activePage === 'learn' && educationSelectedItem()?.id === selected.id) render();
  }).catch(error => {
    questionContentLoading.delete(key);
    questionContentErrors.set(key, error?.message || 'Question data could not be loaded.');
    if (activePage === 'learn' && educationSelectedItem()?.id === selected.id) {
      showToast(questionContentErrors.get(key), 'warning');
      render();
    }
  });
}
function educationGradeTabs() {
  const preference = educationPreferences();
  let grades = AtlasEducation.getGrades(preference.levelId, preference.curriculumId);
  const selectedGrade = AtlasEducation.getById(AtlasEducation.grades, preference.gradeId);
  if (preference.levelId === 'primary' && selectedGrade) {
    const selectedNumber = Number(selectedGrade.name.replace(/\D/g, ''));
    grades = grades.filter(grade => {
      const number = Number(grade.name.replace(/\D/g, ''));
      return selectedNumber <= 3 ? number <= 3 : number >= 4;
    });
  }
  if (preference.levelId === 'secondary' && selectedGrade) {
    grades = grades.filter(grade => grade.stage === selectedGrade.stage);
  }
  if (preference.levelId === 'university') {
    grades = grades.filter(grade => AtlasEducation.getProgramme(preference.programmeId)?.units
      .some(unit => unit.academicYearId === grade.id));
  }
  return grades.length < 2 ? '' : `<nav class="education-grade-tabs" aria-label="Change learning grade or year">${grades.map(grade =>
    `<button type="button" class="filter-chip ${grade.id === preference.gradeId ? 'active' : ''}" data-education-grade-tab="${escapeHTML(grade.id)}" aria-pressed="${grade.id === preference.gradeId}">${escapeHTML(grade.name)}</button>`
  ).join('')}</nav>`;
}
function switchEducationGrade(gradeId) {
  const preference = educationPreferences();
  const current = educationSelectedItem();
  const grade = AtlasEducation.getById(AtlasEducation.grades, gradeId);
  if (!grade || !current) return;
  const combination = AtlasEducation.pathways.flatMap(pathway => pathway.combinations)
    .find(item => item.id === preference.combinationId);
  const candidates = preference.levelId === 'university'
    ? AtlasEducation.getUnits(preference.programmeId, gradeId, '')
    : AtlasEducation.getSubjectsForGrade(gradeId, combination?.subjectIds || []);
  const nextSubject = candidates.find(item => item.name === current.name);
  if (!saveEducationPreferences({
    gradeId,
    academicYearId: preference.levelId === 'university' ? gradeId : preference.academicYearId,
    semesterId: '',
    subjectId: nextSubject?.id || '',
    topicId: ''
  })) return;
  educationStage = nextSubject ? 'subject' : 'subjects';
  render();
  if (nextSubject) loadEducationQuestionData(nextSubject);
}
function educationTopicCard(selected, topic) {
  const questions = educationTopicQuestions(selected, topic);
  const readiness = AtlasSubjectLearning.topicReadiness(questions);
  const progress = AtlasSubjectLearning.topicProgress(questions, state.questionStats);
  const sublevels = AtlasSubjectLearning.getSublevelStatuses(questions, state.questionStats)
    .map(status => `${status.difficulty[0].toUpperCase()} ${status.attempts ? `${status.accuracy}%` : status.unlocked ? 'Ready' : status.available ? 'Jump ahead' : 'Coming soon'}`)
    .join(' · ');
  const bestScores = state.quizAttempts
    .filter(attempt => attempt.metadata?.topicId === topic.id && attempt.questions?.length && Array.isArray(attempt.answers))
    .map(attempt => Math.round(attempt.answers.filter(answer => answer?.correct).length / attempt.questions.length * 100));
  const bestScore = bestScores.length ? Math.max(...bestScores) : null;
  const status = AtlasSubjectLearning.topicAvailabilityLabel(readiness, questions.length);
  const review = questions.some(question => question.reviewed !== true)
    ? '<span class="education-review-badge">Under review</span>' : '';
  return `<button type="button" class="education-topic learning-topic-card" data-education-topic="${escapeHTML(topic.id)}">
    <span class="education-topic-number" aria-hidden="true">✦</span>
    <span class="education-topic-copy"><strong>${escapeHTML(topic.name)}</strong><small>${escapeHTML(topic.description)}</small><span class="education-topic-status">${status}</span><span class="education-topic-sublevels">${sublevels}</span><span class="education-topic-best">${bestScore === null ? 'No best score yet' : `Best ${bestScore}%`}</span>${review}</span>
    <span class="education-topic-progress" aria-label="${progress.attempts ? `${progress.accuracy}% accuracy` : 'No attempts yet'}" style="--progress:${progress.accuracy ?? 0}%"><span>${progress.accuracy === null ? '—' : `${progress.accuracy}%`}</span></span>
  </button>`;
}

function educationTextbookLevel(preference) {
  const grade = AtlasEducation.getById(AtlasEducation.grades, preference.gradeId);
  if (preference.levelId === 'pre-primary') return grade?.id === 'pp2' ? 'pp2' : 'pp1';
  if (preference.levelId === 'primary') return 'primary';
  if (preference.levelId === 'secondary') {
    if (preference.curriculumId === '844-kenya') return '8-4-4';
    return grade?.stage === 'Senior School' ? 'senior-secondary' : 'junior-secondary';
  }
  if (preference.levelId === 'university') return 'undergraduate';
  return '';
}
function educationTextbookSubject(selected) {
  if (!window.SubjectCatalogue?.allSubjects) return null;
  const level = educationTextbookLevel(educationPreferences());
  const normalize = value => String(value || '').toLocaleLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  const aliases = { 'mathematical activities': ['mathematical activities', 'mathematics'] };
  const names = [normalize(selected?.name), ...(aliases[normalize(selected?.name)] || [])];
  return SubjectCatalogue.allSubjects().find(item => item.level === level && names.includes(normalize(item.name)) && (item.specializations || []).some(area => (area.courses || []).some(course => (course.subtopics || []).length))) || null;
}

function educationFallbackTextbookPage(selected) {
  const topics = (selected.topics || []).filter(topic =>
    !educationTopicSearchQuery.trim() || (topic.name + ' ' + topic.description).toLocaleLowerCase().includes(educationTopicSearchQuery.trim().toLocaleLowerCase())
  );
  const groups = topics.reduce((all, topic) => {
    const firstWord = String(topic.name || 'Course topics').split(/\s+/)[0];
    const groupName = /^[A-Z]/.test(firstWord) ? 'Course topics' : 'Course topics';
    if (!all.length) all.push({ name: groupName, items: [] });
    all[0].items.push(topic);
    return all;
  }, []);
  return '<section class="textbook-subject-hero"><span class="structured-subject-icon">📘</span><div class="structured-subject-copy"><span class="eyebrow">ATLAS LEARN · DIGITAL TEXTBOOK</span><h2>' + escapeHTML(selected.name) + '</h2><p>' + escapeHTML(selected.description || 'Explore the chapters and topics in this subject.') + '</p><div class="structured-subject-stats"><span><strong>' + topics.length + '</strong> sections</span><span><strong>' + topics.reduce((n, topic) => n + educationTopicQuestions(selected, topic).length, 0) + '</strong> practice questions</span></div></div></section>' +
  '<div class="textbook-layout"><main class="textbook-main"><div class="textbook-toc-heading"><div><span class="eyebrow">TEXTBOOK CONTENTS</span><h2>Table of contents</h2><p>Choose a section to read its introduction and available learning material.</p></div><span class="textbook-total">' + topics.length + ' sections</span></div>' +
  '<label class="search-box library-search" data-label="Search textbook contents">' + icons.search + '<input id="education-topic-search" type="search" value="' + escapeHTML(educationTopicSearchQuery) + '" placeholder="Search chapters and sections..." aria-label="Search textbook contents"></label>' +
  (groups.length && topics.length ? '<section class="textbook-part"><header class="textbook-part-heading"><span class="textbook-part-number">CONTENTS</span><div><h3>' + groups[0].name + '</h3><p>Sections available in this selected subject.</p></div></header><details class="textbook-chapter" open><summary><span class="textbook-chapter-number">01</span><span class="textbook-chapter-copy"><strong>Chapter 1: ' + escapeHTML(selected.name) + '</strong><small>' + escapeHTML(selected.description || '') + '</small></span><span class="textbook-chapter-count">' + topics.length + ' sections</span><span class="textbook-chevron">⌄</span></summary><div class="textbook-section-list">' + topics.map((topic, index) => '<button type="button" class="textbook-section-row" data-education-topic="' + escapeHTML(topic.id) + '"><span class="textbook-section-number">1.' + (index + 1) + '</span><span class="textbook-section-copy"><strong>' + escapeHTML(topic.name) + '</strong><small>' + escapeHTML(topic.description || '') + '</small><em>' + educationTopicQuestions(selected, topic).length + ' practice questions</em></span><span class="textbook-section-open">Read →</span></button>').join('') + '</div></details></section>' : '<div class="empty-state"><h3>No matching sections</h3><p>Try another search term.</p></div>') +
  '</main><aside class="textbook-reference-rail"><section class="study-section"><h2>How to study</h2><p class="textbook-side-note">Open a section to read its topic introduction, learning objectives and available practice. All content stays inside Atlas Learn.</p></section></aside></div>';
}

function educationTextbookSubjectPage(selected, textbook) {
  const preference = educationPreferences();
  const areas = textbook.specializations || [];
  const chapters = areas.flatMap((area, areaIndex) => (area.courses || []).map((course, courseIndex) => ({
    area, areaIndex, course, number: areas.slice(0, areaIndex).reduce((sum, item) => sum + (item.courses || []).length, 0) + courseIndex + 1,
    sections: course.subtopics || []
  })));
  const sections = chapters.reduce((sum, chapter) => sum + chapter.sections.length, 0);
  const notes = chapters.reduce((sum, chapter) => sum + chapter.sections.reduce((n, section) => n + (section.lessons || []).length, 0), 0);
  const query = educationTopicSearchQuery.trim().toLocaleLowerCase();
  const visible = chapters.map(chapter => ({ ...chapter, sections: chapter.sections.filter(section =>
    !query || (chapter.course.name + ' ' + section.name + ' ' + section.description + ' ' + (section.lessons || []).map(lesson => lesson.title + ' ' + lesson.content).join(' ')).toLocaleLowerCase().includes(query)
  ) })).filter(chapter => chapter.sections.length);
  const grade = AtlasEducation.getById(AtlasEducation.grades, preference.gradeId);
  const bookmarked = SubjectCatalogue.isBookmarked(textbook.id, 'subject');
  const partMarkup = visible.map((chapter, index) => {
    const sectionMarkup = chapter.sections.map((section, sectionIndex) =>
      '<button type="button" class="textbook-section-row" data-education-catalogue-topic="' + escapeHTML(section.id) + '">' +
      '<span class="textbook-section-number">' + chapter.number + '.' + (sectionIndex + 1) + '</span>' +
      '<span class="textbook-section-copy"><strong>' + escapeHTML(section.name) + '</strong><small>' + escapeHTML(section.description || '') + '</small><em>' +
      (section.lessons || []).length + ' notes · ' + (section.practiceQuestions || []).length + ' practice questions</em></span><span class="textbook-section-open">Read →</span></button>'
    ).join('');
    return '<section class="textbook-part"><header class="textbook-part-heading"><span class="textbook-part-number">PART ' + String(chapter.areaIndex + 1).padStart(2, '0') + '</span><div><h3>' + escapeHTML(chapter.area.name) + '</h3><p>' + escapeHTML(chapter.area.description || '') + '</p></div></header><details class="textbook-chapter" ' + (index === 0 ? 'open' : '') + '><summary><span class="textbook-chapter-number">' + String(chapter.number).padStart(2, '0') + '</span><span class="textbook-chapter-copy"><strong>Chapter ' + chapter.number + ': ' + escapeHTML(chapter.course.name) + '</strong><small>' + escapeHTML(chapter.course.description || '') + '</small></span><span class="textbook-chapter-count">' + chapter.sections.length + ' sections</span><span class="textbook-chevron" aria-hidden="true">⌄</span></summary><div class="textbook-section-list">' + sectionMarkup + '</div></details></section>';
  }).join('');
  return '<section class="textbook-subject-hero"><span class="structured-subject-icon">' + escapeHTML(textbook.icon || '📘') + '</span><div class="structured-subject-copy"><span class="eyebrow">ATLAS LEARN · DIGITAL TEXTBOOK</span><h2>' + escapeHTML(selected.name) + '</h2><p>' + escapeHTML(textbook.description || selected.description || '') + '</p><div class="structured-subject-stats"><span><strong>' + chapters.length + '</strong> chapters</span><span><strong>' + sections + '</strong> sections</span><span><strong>' + notes + '</strong> notes</span></div><small class="textbook-context-label">' + escapeHTML(grade?.name || preference.levelId) + ' · ' + escapeHTML(AtlasEducation.getById(AtlasEducation.curricula, preference.curriculumId)?.name || 'Selected curriculum') + '</small></div><button type="button" class="secondary-button" data-toggle-textbook-bookmark="' + escapeHTML(textbook.id) + '">' + (bookmarked ? 'Unsave textbook' : 'Save textbook') + ' ' + icons.book + '</button></section>' +
  '<div class="textbook-layout"><main class="textbook-main"><div class="textbook-toc-heading"><div><span class="eyebrow">TEXTBOOK CONTENTS</span><h2>Table of contents</h2><p>Open a chapter to see its numbered sections. Select a section to read the lesson.</p></div><span class="textbook-total">' + chapters.length + ' chapters</span></div>' +
  '<label class="search-box library-search" data-label="Search textbook contents">' + icons.search + '<input id="education-topic-search" type="search" value="' + escapeHTML(educationTopicSearchQuery) + '" placeholder="Search chapters and sections..." aria-label="Search textbook contents"></label>' +
  (visible.length ? partMarkup : '<div class="empty-state"><h3>No matching sections</h3><p>Try another search term.</p></div>') +
  '</main><aside class="textbook-reference-rail"><section class="study-section"><div class="section-heading"><div><h2>How to study</h2><p>Follow the sections in order, read the notes and examples, then attempt the practice questions.</p></div></div><p class="textbook-side-note">All available content opens inside Atlas Learn. No external textbook page is required.</p></section></aside></div>';
}
function educationTextbookPracticePage(selected) {
  const topic = SubjectCatalogue.getTopic(educationCatalogueTopicId);
  if (!topic) return '<div class="empty-state"><h3>Section unavailable</h3><p>Return to the table of contents.</p></div>';
  const questions = topic.practiceQuestions || [];
  const questionMarkup = questions.length ? questions.map((question, index) => {
    const options = Array.isArray(question.options) ? question.options : [];
    return '<section class="textbook-question" data-textbook-question data-correct-answer="' + escapeHTML(question.answer) + '" data-answer-explanation="' + escapeHTML(question.explanation || '') + '"><div class="textbook-question-prompt"><span>Question ' + (index + 1) + '</span><strong>' + escapeHTML(question.prompt) + '</strong></div><div class="textbook-question-body">' +
      (options.length ? options.map((option, optionIndex) => '<label class="textbook-answer-option"><input type="radio" name="textbook-' + escapeHTML(question.id || (topic.id + '-' + index)) + '" value="' + escapeHTML(option) + '"><span>' + String.fromCharCode(65 + optionIndex) + '. ' + escapeHTML(option) + '</span></label>').join('') : '<p>Write your answer in your notebook, then reveal the worked answer below.</p>') +
      '<button type="button" class="secondary-button textbook-check-answer" data-textbook-check>Check answer</button><p class="textbook-feedback" data-textbook-feedback aria-live="polite" hidden></p><details class="textbook-answer"><summary>Show worked answer</summary><p><strong>Answer:</strong> ' + escapeHTML(question.answer) + '</p><p>' + escapeHTML(question.explanation || '') + '</p></details></div></section>';
  }).join('') : '<p>Practice questions for this section are not available yet.</p>';
  return '<article class="textbook-practice-page"><div class="textbook-reading-heading"><span class="textbook-reading-kicker">' + escapeHTML(selected.name) + '</span><h2>Practice questions</h2><p>' + escapeHTML(topic.name) + '</p></div><p class="textbook-practice-instructions">Answer each question, check your response and review the worked explanation.</p>' + questionMarkup + '<div class="textbook-practice-actions"><button type="button" class="secondary-button" data-back-to-textbook-notes>Back to notes</button><button type="button" class="primary-button" data-back-to-education-textbook>Back to table of contents</button></div></article>';
}
function educationTextbookTopicPage(selected, textbook) {
  const topic = SubjectCatalogue.getTopic(educationCatalogueTopicId);
  if (!topic) return '<div class="empty-state"><h3>Section unavailable</h3><p>Return to the table of contents and choose another section.</p></div>';
  const course = topic.course || {};
  const lessons = topic.lessons || [];
  const questions = topic.practiceQuestions || [];
  const questionMarkup = questions.length ? questions.map((question, index) => {
    const options = Array.isArray(question.options) ? question.options : [];
    return '<section class="textbook-question" data-textbook-question data-correct-answer="' + escapeHTML(question.answer) + '" data-answer-explanation="' + escapeHTML(question.explanation || '') + '"><div class="textbook-question-prompt"><span class="textbook-section-number">Q' + (index + 1) + '</span><strong>' + escapeHTML(question.prompt) + '</strong></div><div class="textbook-question-body">' +
      (options.length ? options.map((option, optionIndex) => '<label class="textbook-answer-option"><input type="radio" name="textbook-' + escapeHTML(question.id || (topic.id + '-' + index)) + '" value="' + escapeHTML(option) + '"><span>' + String.fromCharCode(65 + optionIndex) + '. ' + escapeHTML(option) + '</span></label>').join('') : '<p class="textbook-side-note">Write your answer in your notebook, then reveal the worked answer below.</p>') +
      '<button type="button" class="secondary-button textbook-check-answer" data-textbook-check>Check answer</button><p class="textbook-feedback" data-textbook-feedback aria-live="polite" hidden></p><details class="textbook-answer"><summary>Show worked answer</summary><p><strong>Answer:</strong> ' + escapeHTML(question.answer) + '</p><p>' + escapeHTML(question.explanation || '') + '</p></details></div></section>';
  }).join('') : '<p class="textbook-side-note">Practice questions have not yet been added to this section.</p>';
  const lessonMarkup = lessons.length ? lessons.map((lesson, index) =>
    '<section class="textbook-note-section"><span class="textbook-note-label">' + String(index + 1).padStart(2, '0') + ' · STUDY NOTE</span><h3>' + escapeHTML(lesson.title) + '</h3><p>' + escapeHTML(lesson.content) + '</p></section>'
  ).join('') : '<section class="textbook-note-section"><h3>Study notes</h3><p>Detailed notes for this section are still being prepared. The topic outline is available above.</p></section>';
  return '<article class="textbook-reading-page"><div class="study-note-meta"><span class="eyebrow">' + escapeHTML(course.name || 'TEXTBOOK SECTION') + '</span><span>' + (topic.verified === false ? 'Draft content' : 'Atlas Learn content') + '</span></div><div class="textbook-reading-heading"><span class="textbook-reading-kicker">' + escapeHTML(selected.name) + ' · ' + escapeHTML(textbook.name) + '</span><h2>' + escapeHTML(topic.name) + '</h2><p>' + escapeHTML(topic.description || '') + '</p></div><div class="textbook-reading-content"><section class="textbook-note-section"><span class="textbook-note-label">SECTION INTRODUCTION</span><h3>Understanding this topic</h3><p>' + escapeHTML(topic.description || 'Study the concepts and examples in this section.') + '</p></section>' + lessonMarkup + '<section class="textbook-note-section textbook-note-check"><h3>Summary</h3><p>' + escapeHTML(lessons.length ? lessons.length + ' study note(s) covered in this section. Review the explanations and examples before attempting the questions.' : topic.description || '') + '</p></section></div><section class="textbook-practice-invitation"><p>Have you finished studying this section?</p><button type="button" class="primary-button" data-open-textbook-practice>Continue to practice questions ' + icons.arrow + '</button></section><section class="study-note-next"><button type="button" class="secondary-button" data-back-to-education-textbook>Back to table of contents</button></section></article>';
}

function educationSubjectPage(selected) {
  const preference = educationPreferences();
  const textbook = educationTextbookSubject(selected);
  if (textbook) return educationTextbookSubjectPage(selected, textbook);
  return educationFallbackTextbookPage(selected);
  const topics = selected.topics.filter(topic => `${topic.name} ${topic.description}`.toLocaleLowerCase().includes(educationTopicSearchQuery.trim().toLocaleLowerCase()));
  const allQuestions = selected.topics.flatMap(topic => educationTopicQuestions(selected, topic));
  const overallProgress = AtlasSubjectLearning.topicProgress(allQuestions, state.questionStats);
  const unitProgressLabel = overallProgress.attempts ? `${overallProgress.accuracy}% accuracy` : 'Not started';
  const key = questionSetKey(preference.levelId, selected.id);
  const nextTopic = selected.topics.find(topic =>
    AtlasSubjectLearning.topicReadiness(educationTopicQuestions(selected, topic)).ready
  );
  const startButton = nextTopic
    ? `<button type="button" class="primary-button education-start-button" data-education-topic="${escapeHTML(nextTopic.id)}">Start quiz · ${escapeHTML(nextTopic.name)} ${icons.arrow}</button>`
    : '<div class="education-start-empty"><strong>Start your first quiz</strong><span>Question sets are being prepared for this subject. Browse a topic to see what is available.</span></div>';
  const loadNotice = questionContentLoading.has(key)
    ? '<div class="education-content-status" role="status"><span>Loading this subject’s question set…</span><div class="education-skeleton" aria-hidden="true"><i></i><i></i><i></i></div></div>'
    : questionContentErrors.has(key)
      ? `<div class="education-content-error" role="alert"><span>${escapeHTML(questionContentErrors.get(key))}</span><button type="button" class="secondary-button" data-retry-question-content>Retry loading questions</button></div>`
      : '';
  return `${educationGradeTabs()}
    <section class="education-detail-card"><span class="education-card-icon">${AtlasEducation.subjects.find(item => item.id === selected.id)?.icon || '📘'}</span><div><span class="education-detail-kicker">${preference.levelId === 'university' ? 'ACADEMIC UNIT' : 'SUBJECT · SAMPLE CONTENT'}</span><h2>${escapeHTML(selected.name)}</h2><p>${escapeHTML(selected.description)}</p></div></section>
    <section class="education-subject-start"><div><span class="eyebrow">YOUR NEXT STEP</span><h2>${nextTopic ? 'Ready to practise?' : 'A clear place to begin'}</h2><p>${nextTopic ? 'Continue with a focused topic quiz, then explore the other learning areas.' : 'Choose a topic below. We’ll show you clearly whether practice questions are available.'}</p></div>${startButton}</section>
    ${loadNotice}
    <div class="education-topic-heading"><div><h2>Units and topics</h2><p>${topics.length ? 'Choose one topic at a time. Topics without a reviewed-sized question set are marked Coming soon.' : 'No topics match this search.'}</p></div><label class="education-search" data-label="Search topics">${icons.search}<input id="education-topic-search" type="search" value="${escapeHTML(educationTopicSearchQuery)}" placeholder="Search topics..." aria-label="Search topics"></label></div>
    ${topics.length ? `<details class="education-unit" open><summary><span>Course topics</span><span>${topics.length} topic${topics.length === 1 ? '' : 's'} · ${unitProgressLabel}</span></summary><div class="education-topic-list">${topics.map(topic => educationTopicCard(selected, topic)).join('')}</div></details>` : '<div class="empty-state"><div class="empty-icon">🔎</div><h3>No topics found</h3><p>Try another topic name.</p></div>'}
    ${topics.length ? '<section class="education-exam-practice"><h3>Exam practice</h3><p>Timed assessments and past-paper-style practice will appear when reviewed question sets are available.</p><span class="education-coming-soon">Past-paper style · Coming soon</span></section>' : ''}
    ${educationContentNotice()}`;
}
function educationTopicPage(selected) {
  const topic = selected?.topics.find(item => item.id === educationPreferences().topicId);
  if (!topic) return '<div class="empty-state"><h3>Topic unavailable</h3><p>Choose a topic from the selected subject.</p></div>';
  const preference = educationPreferences();
  const key = questionSetKey(preference.levelId, selected.id);
  const questions = educationTopicQuestions(selected, topic);
  const readiness = AtlasSubjectLearning.topicReadiness(questions);
  const statuses = AtlasSubjectLearning.getSublevelStatuses(questions, state.questionStats);
  const selectedQuestions = AtlasSubjectLearning.questionsForSublevel(questions, topic.id, selectedTopicDifficulty);
  const reviewDue = AtlasReviewScheduler.dueReviews(state.questionStats)
    .filter(item => questions.some(question => question.id === item.questionId)).length;
  const loadNotice = questionContentLoading.has(key)
    ? '<div class="education-content-status" role="status"><span>Loading this topic’s questions…</span><div class="education-skeleton" aria-hidden="true"><i></i><i></i><i></i></div></div>'
    : questionContentErrors.has(key)
      ? `<div class="education-content-error" role="alert"><span>${escapeHTML(questionContentErrors.get(key))}</span><button type="button" class="secondary-button" data-retry-question-content>Retry loading questions</button></div>`
      : '';
  const readinessNotice = readiness.ready
    ? `<p class="education-topic-ready">${questions.length} questions across three sub-levels${questions.some(question => question.reviewed !== true) ? ' · Some content is under review' : ''}</p>`
    : '<section class="education-coming-state"><strong>More practice is coming soon</strong><p>This topic does not yet have the minimum 20 questions across Beginner, Intermediate, and Advanced. You can still read the topic overview.</p></section>';
  const sublevels = statuses.map(status => `<button type="button" class="education-sublevel-card ${status.unlocked ? '' : 'locked'} ${status.difficulty === selectedTopicDifficulty ? 'selected' : ''}" data-topic-sublevel="${status.difficulty}" aria-pressed="${status.difficulty === selectedTopicDifficulty}" ${status.available ? '' : 'disabled'}>
    <strong>${status.difficulty[0].toUpperCase()}${status.difficulty.slice(1)}</strong><span>${status.attempts ? `${status.accuracy}% accuracy` : 'Not tried yet'}</span><small>${status.unlocked ? 'Ready to try' : 'Build 70% accuracy on the previous level, or jump ahead'}</small>
  </button>`).join('');
  const modes = readiness.ready ? `<div class="education-mode-grid">
    <button type="button" class="education-mode-card" data-start-topic-quiz="${escapeHTML(topic.id)}" data-topic-mode="quick10" ${selectedQuestions.length < 10 ? 'disabled' : ''}><strong>Quick 10</strong><span>10 ${selectedTopicDifficulty} questions · one topic</span></button>
    <button type="button" class="education-mode-card" data-start-topic-quiz="${escapeHTML(topic.id)}" data-topic-mode="endless"><strong>Endless practice</strong><span>Cycle through this topic’s ${selectedTopicDifficulty} questions</span></button>
    <button type="button" class="education-mode-card" data-start-topic-quiz="${escapeHTML(topic.id)}" data-topic-mode="timed" ${selectedQuestions.length < 5 ? 'disabled' : ''}><strong>Timed test</strong><span>10 minutes · feedback after submission</span></button>
    <button type="button" class="education-mode-card disabled" disabled><strong>Past-paper style</strong><span>Coming soon · no verified past papers yet</span></button>
  </div>` : '<div class="education-mode-grid"><button type="button" class="education-mode-card disabled" disabled><strong>Quick 10</strong><span>Coming soon until the full question set is ready</span></button><button type="button" class="education-mode-card disabled" disabled><strong>Endless practice</strong><span>Coming soon until the full question set is ready</span></button><button type="button" class="education-mode-card disabled" disabled><strong>Timed test</strong><span>Coming soon until the full question set is ready</span></button><button type="button" class="education-mode-card disabled" disabled><strong>Past-paper style</strong><span>Coming soon · no verified past papers yet</span></button></div>';
  const whatToPractice = readiness.ready
    ? `<section class="education-question-preview"><h3>What you’ll practise</h3><p>${escapeHTML([...new Set(questions.filter(item => item.difficulty === selectedTopicDifficulty).map(item => item.subtopic))].join(' · '))}</p>${questions.some(item => item.reviewed !== true) ? '<span class="education-review-badge">Under review · content is not yet human-approved</span>' : ''}</section>`
    : '';
  return `${educationGradeTabs()}
    <article class="education-topic-detail"><span class="education-detail-kicker">ONE TOPIC · ${escapeHTML(preference.levelId.toUpperCase())}</span><h2>${escapeHTML(topic.name)}</h2><p>${escapeHTML(topic.description)}</p>
      <div class="education-topic-overview"><div><strong>Subject</strong><span>${escapeHTML(selected.name)}</span></div><div><strong>Sub-level</strong><span>${selectedTopicDifficulty[0].toUpperCase()}${selectedTopicDifficulty.slice(1)}</span></div></div>
      ${loadNotice}${readinessNotice}
      <section class="education-sublevels"><div class="section-heading"><div><h3>Choose a sub-level</h3><p>You can jump ahead at any time; progress helps guide the next step.</p></div></div><div class="education-sublevel-grid">${sublevels}</div></section>
      ${modes}${whatToPractice}
      ${reviewDue ? `<button type="button" class="secondary-button education-review-button" data-review-topic="${escapeHTML(topic.id)}">Review ${reviewDue} mistake${reviewDue === 1 ? '' : 's'} due today</button>` : ''}
      <div class="education-detail-actions">${educationBackButton('subject')}</div>
    </article>${educationContentNotice()}`;
}
function educationPage() {
  const preference = educationPreferences();
  if (!educationStage) educationStage = educationInitialStage();
  const level = AtlasEducation.getById(AtlasEducation.levels, preference.levelId);
  const curriculum = AtlasEducation.getById(AtlasEducation.curricula, preference.curriculumId);
  const grade = AtlasEducation.getById(AtlasEducation.grades, preference.gradeId);
  const pathway = AtlasEducation.getById(AtlasEducation.pathways, preference.pathwayId);
  const programme = AtlasEducation.getProgramme(preference.programmeId);
  const selected = educationSelectedItem();
  const header = (eyebrow, title, description, back = 'levels') => educationHeading(eyebrow, title, description, back);
  if (educationStage === 'levels') {
    const recent = preference.recentSubjectIds.map(id =>
      AtlasEducation.subjects.find(item => item.id === id) ||
      AtlasEducation.university.flatMap(faculty => faculty.programmes).flatMap(item => item.units).find(item => item.id === id)
    ).filter(Boolean);
    return `${pageHeading('YOUR LEARNING LIBRARY', 'Choose your education level', 'Start with a learning level, then browse the curriculum, grade, subjects and topics that fit.', '<div class="heading-actions"><button type="button" class="secondary-button" data-page="quiz-builder">Quiz studio</button><button type="button" class="secondary-button" data-page="settings">Learning preferences</button></div>')}
      <div class="education-level-grid">
        ${[
          ['lower-primary', 'Lower Primary · Grades 1–3', 'Build confidence with foundational reading, number skills, and discovery.', '🎒'],
          ['upper-primary', 'Upper Primary · Grades 4–6', 'Explore deeper concepts across core subjects and learning areas.', '📚'],
          ['junior-secondary', 'Junior Secondary · Grades 7–9', 'Connect ideas across subjects and develop practical skills.', '🔬'],
          ['senior-secondary', 'Senior Secondary · Grades 10–12', 'Choose a pathway and explore its subjects and topics.', '🎓'],
          ['college-tvet', 'College / TVET / Diploma', 'Structured course collections are being prepared.', '🛠️'],
          ['university', 'University · Years 1–4', 'Browse faculties, programmes, academic years, and units.', '🏛️']
        ].map(([id, name, description, icon]) => `<button type="button" class="education-card" data-learning-stage="${id}"><span class="education-card-icon" aria-hidden="true">${icon}</span><span class="education-card-copy"><strong>${name}</strong><small>${description}</small></span><span class="education-card-arrow" aria-hidden="true">→</span></button>`).join('')}
      </div>
      <details class="education-alternative-levels"><summary>Other learning paths</summary><div class="education-card-grid">
        <button type="button" class="education-card" data-learning-stage="pre-primary"><span class="education-card-icon" aria-hidden="true">🧸</span><span class="education-card-copy"><strong>Pre-primary · PP1–PP2</strong><small>Playful foundations in language, early maths, movement, and discovery.</small></span><span class="education-card-arrow" aria-hidden="true">→</span></button>
        <button type="button" class="education-card" data-learning-stage="844-secondary"><span class="education-card-icon" aria-hidden="true">📘</span><span class="education-card-copy"><strong>8-4-4 · Forms 1–4</strong><small>Browse sample secondary subjects using the 8-4-4 structure.</small></span><span class="education-card-arrow" aria-hidden="true">→</span></button>
      </div></details>
      ${recent.length ? `<section class="education-recent education-home-recent"><h2>Recently accessed subjects</h2><div class="education-card-grid">${recent.map(item => educationCard(item.id, item.name, item.description, '📘', 'data-recent-subject')).join('')}</div></section>` : ''}
      ${educationContentNotice()}`;
  }
  if (educationStage === 'coming-soon') {
    return `${header('COMING SOON', 'College / TVET / Diploma', 'We are preparing structured courses and topics for college, TVET, and diploma learners.', 'levels')}
      <section class="education-coming-state"><strong>We’re building this learning path carefully.</strong><p>For now, explore the available primary, secondary, or university sample content. Your learning progress remains saved.</p><button type="button" class="primary-button" data-education-back="levels">Choose another level</button></section>`;
  }
  if (educationStage === 'curricula') {
    const options = AtlasEducation.getCurricula(preference.levelId);
    return `${header('YOUR LEARNING LIBRARY', 'Choose a curriculum', `Select the curriculum for ${level?.name || 'this education level'}.`, 'levels')}
      <div class="education-card-grid">${options.map(item => educationCard(item.id, item.name, `Browse sample ${level?.shortName || ''} learning content for ${item.name}.`, '📚', 'data-education-curriculum')).join('')}</div>${educationContentNotice()}`;
  }
  if (educationStage === 'secondary-structure') {
    const juniorGrades = AtlasEducation.getGrades('secondary', 'cbc-kenya').filter(item => item.stage === 'Junior School');
    const seniorPathways = AtlasEducation.pathways;
    return `${header('CBC PATHWAY', 'Choose a learning stage', 'Junior School is organised by grade. Senior School sample content is grouped by pathway and subject combination.', 'curricula')}
      <section class="education-section"><h2>Junior School</h2><div class="education-card-grid">${juniorGrades.map(item => educationCard(item.id, item.name, 'Junior School · sample subjects and topics', '🧭', 'data-education-grade')).join('')}</div></section>
      <section class="education-section"><h2>Senior School pathways</h2><div class="education-card-grid">${seniorPathways.map(item => educationCard(item.id, item.name, item.description, '🛤️', 'data-education-pathway')).join('')}</div></section>
      ${educationContentNotice()}`;
  }
  if (educationStage === 'senior-pathways') {
    return `${header('CBC SENIOR SCHOOL', 'Choose a pathway', 'Select a senior-school pathway, then a subject combination and grade.', 'levels')}
      <div class="education-card-grid">${AtlasEducation.pathways.map(item => educationCard(item.id, item.name, item.description, '🛤️', 'data-education-pathway')).join('')}</div>${educationContentNotice()}`;
  }
  if (educationStage === 'combinations') {
    return `${header('CBC SENIOR SCHOOL', `${pathway?.name || 'Pathway'} subject combinations`, 'Choose a sample combination to see the Grades 10–12 subject collection.', 'secondary-structure')}
      <div class="education-card-grid">${(pathway?.combinations || []).map(item => educationCard(item.id, item.name, `${item.subjectIds.length} sample subjects · Choose to browse available senior grades.`, '🧩', 'data-education-combination')).join('')}</div>${educationContentNotice()}`;
  }
  if (educationStage === 'senior-grades') {
    return `${header('CBC SENIOR SCHOOL', `${pathway?.name || 'Senior School'} · ${AtlasEducation.pathways.flatMap(item => item.combinations).find(item => item.id === preference.combinationId)?.name || ''}`, 'Choose an academic grade to browse its pathway-specific subjects.', 'combinations')}
      <div class="education-card-grid">${AtlasEducation.getGrades('secondary', 'cbc-kenya').filter(item => item.stage === 'Senior School').map(item => educationCard(item.id, item.name, 'Senior School · sample pathway and combination subjects', '🎓', 'data-education-grade')).join('')}</div>${educationContentNotice()}`;
  }
  if (educationStage === 'grades') {
    const grades = AtlasEducation.getGrades(preference.levelId, preference.curriculumId);
    return `${header('CHOOSE YOUR GRADE', `${level?.name || 'Education'} grades`, 'Select a grade to see only the subjects available in this sample catalog.', 'curricula')}
      <div class="education-card-grid">${grades.map(item => educationCard(item.id, item.name, item.stage, '📘', 'data-education-grade')).join('')}</div>
      ${educationContentNotice()}`;
  }
  if (educationStage === 'faculties') {
    return `${header('UNIVERSITY STUDIES', 'Choose a faculty or school', 'Explore the sample academic programmes organised by faculty or school.', 'curricula')}
      <div class="education-card-grid">${AtlasEducation.university.map(item => educationCard(item.id, item.name, `${item.programmes.length} sample programmes`, item.icon, 'data-education-faculty')).join('')}</div>${educationContentNotice()}`;
  }
  if (educationStage === 'programmes') {
    const faculty = AtlasEducation.university.find(item => item.id === preference.facultyId);
    return `${header('UNIVERSITY STUDIES', faculty?.name || 'Academic programmes', 'Choose a programme to explore its sample units.', 'faculties')}
      <div class="education-card-grid">${(faculty?.programmes || []).map(item => educationCard(item.id, item.name, item.description, '🎓', 'data-education-programme')).join('')}</div>${educationContentNotice()}`;
  }
  if (educationStage === 'academic-years') {
    const years = [...new Set(programme?.units.map(item => item.academicYearId) || [])]
      .map(id => AtlasEducation.getById(AtlasEducation.grades, id)).filter(Boolean);
    return `${header('UNIVERSITY STUDIES', programme?.name || 'Academic years', 'Choose an academic year for this sample programme.', 'programmes')}
      <div class="education-card-grid">${years.map(item => educationCard(item.id, item.name, 'Browse semesters and units', '📆', 'data-education-year')).join('')}</div>${educationContentNotice()}`;
  }
  if (educationStage === 'semesters') {
    const semesters = [...new Set(programme?.units.filter(item => item.academicYearId === preference.academicYearId).map(item => item.semesterId) || [])];
    return `${header('UNIVERSITY STUDIES', `${programme?.name || 'Programme'} · ${grade?.name || 'Academic year'}`, 'Choose a semester to browse its sample academic units.', 'academic-years')}
      <div class="education-card-grid">${semesters.map(id => educationCard(id, `Semester ${id.slice(-1)}`, 'Explore the units in this semester', '🗓️', 'data-education-semester')).join('')}</div>${educationContentNotice()}`;
  }
  if (educationStage === 'units') {
    const items = educationCurrentItems();
    return `${header('UNIVERSITY STUDIES', `${programme?.name || 'Programme'} · ${grade?.name || ''} · Semester ${preference.semesterId.slice(-1)}`, 'Choose a unit to view its topics.', 'semesters')}
      ${educationSubjectCards(items, true)}${educationContentNotice()}`;
  }
  if (educationStage === 'subjects') {
    const subjectItems = educationCurrentItems();
    const eyebrow = preference.levelId === 'secondary' ? `${curriculum?.name || 'SECONDARY'} · ${grade?.stage || ''}` : `${level?.shortName || 'LEARNING'} · ${grade?.name || ''}`;
    return `${header(eyebrow, `${grade?.name || 'Grade'} subjects`, 'Choose a subject to explore its sample topics.', preference.levelId === 'secondary' ? preference.curriculumId === 'cbc-kenya' ? (grade?.stage === 'Senior School' ? 'senior-grades' : 'secondary-structure') : 'secondary-structure' : 'grades')}
      ${educationSubjectCards(subjectItems)}${educationContentNotice()}`;
  }
  if (educationStage === 'subject') {
    return `${header(preference.levelId === 'university' ? 'ACADEMIC UNIT' : 'SUBJECT', selected?.name || 'Subject', 'Browse sample topics or search within this subject.', preference.levelId === 'university' ? 'units' : 'subjects')}
      ${selected ? educationSubjectPage(selected) : '<div class="empty-state"><h3>Subject unavailable</h3><p>Choose an available subject to continue.</p></div>'}`;
  }
  if (educationStage === 'topic') {
    return `${header('TOPIC', selected?.topics.find(item => item.id === preference.topicId)?.name || 'Learning topic', 'Explore this sample topic within the selected subject.', 'subject')}
      ${educationTopicPage(selected)}`;
  }
  if (educationStage === 'catalogue-practice') {
    const topic = SubjectCatalogue.getTopic(educationCatalogueTopicId);
    return `${header('PRACTICE', 'Practice questions', topic?.name || 'Textbook section', 'subject')}
      ${educationTextbookPracticePage(selected)}`;
  }
  if (educationStage === 'catalogue-topic') {
    const textbook = educationTextbookSubject(selected);
    const topic = SubjectCatalogue.getTopic(educationCatalogueTopicId);
    return `${header('TEXTBOOK SECTION', topic?.name || 'Learning section', 'Read the lesson notes and practise inside Atlas Learn.', 'subject')}
      ${textbook ? educationTextbookTopicPage(selected, textbook) : '<div class="empty-state"><h3>Textbook unavailable</h3><p>Return to the subject contents.</p></div>'}`;
  }
  educationStage = educationInitialStage();
  return educationPage();
}
function selectEducationLevel(id) {
  const level = AtlasEducation.getById(AtlasEducation.levels, id);
  if (!level) return;
  educationSearchQuery = '';
  educationTopicSearchQuery = '';
  saveEducationPreferences({
    levelId: id, curriculumId: '', gradeId: '', preferredSubjectIds: [],
    pathwayId: '', combinationId: '', facultyId: '', programmeId: '',
    academicYearId: '', semesterId: '', subjectId: '', topicId: ''
  });
  educationStage = 'curricula';
  render();
}
function selectLearningStage(stageId) {
  const stages = {
    'lower-primary': { levelId: 'primary', curriculumId: 'cbc-kenya', gradeId: 'primary-grade-1', stage: 'subjects' },
    'upper-primary': { levelId: 'primary', curriculumId: 'cbc-kenya', gradeId: 'primary-grade-4', stage: 'subjects' },
    'junior-secondary': { levelId: 'secondary', curriculumId: 'cbc-kenya', gradeId: 'cbc-grade-7', stage: 'subjects' },
    'senior-secondary': { levelId: 'secondary', curriculumId: 'cbc-kenya', gradeId: '', stage: 'senior-pathways' },
    'university': { levelId: 'university', curriculumId: 'university-studies', gradeId: '', stage: 'faculties' },
    'pre-primary': { levelId: 'pre-primary', curriculumId: 'cbc-kenya', gradeId: 'pp1', stage: 'subjects' },
    '844-secondary': { levelId: 'secondary', curriculumId: '844-kenya', gradeId: '', stage: 'grades' }
  };
  if (stageId === 'college-tvet') {
    if (!saveEducationPreferences({
      levelId: '',
      curriculumId: '',
      gradeId: '',
      academicYearId: '',
      pathwayId: '',
      combinationId: '',
      facultyId: '',
      programmeId: '',
      semesterId: '',
      subjectId: '',
      topicId: '',
      preferredSubjectIds: []
    })) return;
    educationStage = 'coming-soon';
    render();
    return;
  }
  const selection = stages[stageId];
  if (!selection) return;
  if (!saveEducationPreferences({
    countryId: 'KE',
    countryName: 'Kenya',
    levelId: selection.levelId,
    curriculumId: selection.curriculumId,
    gradeId: selection.gradeId,
    academicYearId: '',
    pathwayId: '',
    combinationId: '',
    facultyId: '',
    programmeId: '',
    semesterId: '',
    subjectId: '',
    topicId: '',
    preferredSubjectIds: []
  })) return;
  educationSearchQuery = '';
  educationTopicSearchQuery = '';
  educationStage = selection.stage;
  render();
}
function selectEducationCurriculum(id) {
  if (!AtlasEducation.getCurricula(educationPreferences().levelId).some(item => item.id === id)) return;
  saveEducationPreferences({
    curriculumId: id, gradeId: '', pathwayId: '', combinationId: '', facultyId: '',
    programmeId: '', academicYearId: '', semesterId: '', subjectId: '', topicId: '', preferredSubjectIds: []
  });
  const levelId = educationPreferences().levelId;
  educationStage = levelId === 'secondary' ? (id === 'cbc-kenya' ? 'secondary-structure' : 'grades') : levelId === 'university' ? 'faculties' : 'grades';
  render();
}
function selectEducationGrade(id) {
  const preference = educationPreferences();
  if (!AtlasEducation.getGrades(preference.levelId, preference.curriculumId).some(item => item.id === id)) return;
  const yearId = preference.levelId === 'university' ? id : '';
  const combination = AtlasEducation.pathways.flatMap(pathway => pathway.combinations).find(item => item.id === preference.combinationId);
  const availableSubjects = preference.levelId === 'university'
    ? AtlasEducation.getUnits(preference.programmeId, yearId, '').map(item => item.id)
    : AtlasEducation.getSubjectsForGrade(id, combination?.subjectIds || []).map(item => item.id);
  saveEducationPreferences({
    gradeId: id, academicYearId: yearId, semesterId: '', subjectId: '', topicId: '',
    preferredSubjectIds: preference.preferredSubjectIds.filter(subjectId => availableSubjects.includes(subjectId))
  });
  educationSearchQuery = '';
  educationStage = preference.levelId === 'university' ? 'semesters' : 'subjects';
  render();
}
function openEducationSubject(id) {
  const item = educationCurrentItems().find(subject => subject.id === id);
  if (!item) return;
  const recentSubjectIds = [id, ...educationPreferences().recentSubjectIds.filter(recentId => recentId !== id)].slice(0, 6);
  if (!saveEducationPreferences({ subjectId: id, topicId: '', recentSubjectIds })) return;
  educationTopicSearchQuery = '';
  educationStage = 'subject';
  render();
  loadEducationQuestionData(item);
}
function openRecentEducationSubject(id) {
  const universityProgramme = AtlasEducation.university.flatMap(faculty => faculty.programmes)
    .find(item => item.units.some(unit => unit.id === id));
  if (universityProgramme) {
    const unit = universityProgramme.units.find(item => item.id === id);
    const faculty = AtlasEducation.university.find(item => item.programmes.some(programme => programme.id === universityProgramme.id));
    saveEducationPreferences({
      levelId: 'university', curriculumId: 'university-studies', facultyId: faculty.id, programmeId: universityProgramme.id,
      academicYearId: unit.academicYearId, gradeId: unit.academicYearId, semesterId: unit.semesterId, subjectId: id, topicId: ''
    });
  } else {
    const item = AtlasEducation.subjects.find(subject => subject.id === id);
    if (!item) return;
    const gradeId = item.gradeIds[0];
    const grade = AtlasEducation.getById(AtlasEducation.grades, gradeId);
    const pathway = AtlasEducation.pathways.find(path => path.combinations.some(combination => combination.subjectIds.includes(id)));
    const combination = pathway?.combinations.find(candidate => candidate.subjectIds.includes(id));
    saveEducationPreferences({
      levelId: grade.levelId, curriculumId: grade.curriculumId, gradeId,
      pathwayId: pathway?.id || '', combinationId: combination?.id || '', subjectId: id, topicId: ''
    });
  }
  educationStage = 'subject';
  render();
  const selected = educationSelectedItem();
  if (selected) loadEducationQuestionData(selected);
}
function backEducation(stage) {
  if (stage === 'levels') {
    educationStage = 'levels';
    render();
    return;
  }
  const preference = educationPreferences();
  const reset = {
    topic: { topicId: '' },
    subject: { topicId: '' },
    subjects: { subjectId: '', topicId: '' },
    units: { subjectId: '', topicId: '' },
    semesters: { semesterId: '', subjectId: '', topicId: '' },
    'academic-years': { academicYearId: '', gradeId: '', semesterId: '', subjectId: '', topicId: '' },
    programmes: { programmeId: '', academicYearId: '', gradeId: '', semesterId: '', subjectId: '', topicId: '' },
    faculties: { facultyId: '', programmeId: '', academicYearId: '', gradeId: '', semesterId: '', subjectId: '', topicId: '' },
    combinations: { combinationId: '', gradeId: '', subjectId: '', topicId: '' },
    'senior-grades': { gradeId: '', subjectId: '', topicId: '' },
    'secondary-structure': { pathwayId: '', combinationId: '', gradeId: '', subjectId: '', topicId: '' },
    grades: { gradeId: '', subjectId: '', topicId: '' },
    curricula: { curriculumId: '', pathwayId: '', combinationId: '', gradeId: '', facultyId: '', programmeId: '', academicYearId: '', semesterId: '', subjectId: '', topicId: '' }
  }[stage];
  if (!reset) return;
  saveEducationPreferences(reset);
  educationStage = stage;
  render();
}
function selectEducationPathway(id) {
  if (!AtlasEducation.pathways.some(item => item.id === id)) return;
  saveEducationPreferences({ pathwayId: id, combinationId: '', gradeId: '', subjectId: '', topicId: '', preferredSubjectIds: [] });
  educationStage = 'combinations';
  render();
}
function selectEducationCombination(id) {
  const pathway = AtlasEducation.getById(AtlasEducation.pathways, educationPreferences().pathwayId);
  if (!pathway?.combinations.some(item => item.id === id)) return;
  saveEducationPreferences({
    combinationId: id, gradeId: '', subjectId: '', topicId: '',
    preferredSubjectIds: educationPreferences().preferredSubjectIds.filter(subjectId => pathway.combinations.find(item => item.id === id).subjectIds.includes(subjectId))
  });
  educationStage = 'senior-grades';
  render();
}
function selectEducationFaculty(id) {
  if (!AtlasEducation.university.some(item => item.id === id)) return;
  saveEducationPreferences({ facultyId: id, programmeId: '', academicYearId: '', gradeId: '', semesterId: '', subjectId: '', topicId: '', preferredSubjectIds: [] });
  educationStage = 'programmes';
  render();
}
function selectEducationProgramme(id) {
  const faculty = AtlasEducation.university.find(item => item.id === educationPreferences().facultyId);
  if (!faculty?.programmes.some(item => item.id === id)) return;
  saveEducationPreferences({ programmeId: id, academicYearId: '', gradeId: '', semesterId: '', subjectId: '', topicId: '', preferredSubjectIds: [] });
  educationStage = 'academic-years';
  render();
}
function selectEducationSemester(id) {
  const preference = educationPreferences();
  const units = AtlasEducation.getUnits(preference.programmeId, preference.academicYearId, id);
  if (!units.length) return;
  saveEducationPreferences({
    semesterId: id, subjectId: '', topicId: '',
    preferredSubjectIds: preference.preferredSubjectIds.filter(subjectId => units.some(item => item.id === subjectId))
  });
  educationSearchQuery = '';
  educationStage = 'units';
  render();
}
function openEducationTopic(id) {
  const selected = educationSelectedItem();
  if (!selected?.topics.some(item => item.id === id)) return;
  if (!saveEducationPreferences({ topicId: id })) return;
  selectedTopicDifficulty = 'beginner';
  educationStage = 'topic';
  render();
  loadEducationQuestionData(selected);
}
function educationPreferenceSelect(name, label, options, current, required = false) {
  const selectableOptions = options.filter(option => String(option.id || ''));
  if (selectableOptions.length >= 6) {
    const inputId = `education-${name}-search`;
    const listId = `education-${name}-options`;
    const selected = selectableOptions.find(option => option.id === current);
    const optionMarkup = selectableOptions.map((option, index) => `<div id="${listId}-${index}" role="option" aria-selected="${option.id === current}" data-combobox-option data-value="${escapeHTML(option.id)}">${escapeHTML(option.name)}</div>`).join('');
    return `<div class="field searchable-select" data-combobox data-combobox-options="${escapeHTML(JSON.stringify(selectableOptions))}"><label for="${inputId}">${label}</label><input id="${inputId}" type="text" role="combobox" aria-autocomplete="list" aria-haspopup="listbox" aria-expanded="false" aria-controls="${listId}" autocomplete="off" value="${escapeHTML(selected?.name || '')}" ${required ? 'required aria-required="true"' : ''} data-combobox-input><input type="hidden" id="education-${name}" name="${name}" value="${escapeHTML(current || '')}" data-combobox-value><div id="${listId}" class="combobox-options" role="listbox" hidden>${optionMarkup}</div><span class="combobox-empty" role="status" hidden>No results found.</span></div>`;
  }
  return `<div class="field"><label for="education-${name}">${label}</label><select id="education-${name}" name="${name}" ${required ? 'required' : ''}>${options.map(option => `<option value="${escapeHTML(option.id)}" ${option.id === current ? 'selected' : ''}>${escapeHTML(option.name)}</option>`).join('')}</select></div>`;
}
function educationPreferenceForm() {
  const preference = educationSettingsDraft || state.profile.education;
  const level = AtlasEducation.getById(AtlasEducation.levels, preference.levelId);
  const curricula = preference.levelId ? AtlasEducation.getCurricula(preference.levelId) : AtlasEducation.curricula;
  let grades = preference.levelId && preference.curriculumId ? AtlasEducation.getGrades(preference.levelId, preference.curriculumId) : [];
  const pathways = preference.levelId === 'secondary' && preference.curriculumId === 'cbc-kenya' ? AtlasEducation.pathways : [];
  const selectedPathway = AtlasEducation.getById(pathways, preference.pathwayId);
  if (selectedPathway && preference.combinationId) grades = grades.filter(item => item.stage === 'Senior School');
  const faculty = AtlasEducation.university.find(item => item.id === preference.facultyId);
  const programmes = preference.levelId === 'university' ? (faculty?.programmes || []) : [];
  const programme = AtlasEducation.getProgramme(preference.programmeId);
  const years = preference.levelId === 'university' && programme
    ? [...new Set(programme.units.map(item => item.academicYearId))].map(id => AtlasEducation.getById(AtlasEducation.grades, id)).filter(Boolean) : grades;
  const combination = selectedPathway?.combinations.find(item => item.id === preference.combinationId);
  const universityUnits = programme?.units || faculty?.programmes.flatMap(item => item.units) || [];
  const subjectOptions = preference.levelId === 'university'
    ? universityUnits.filter(item => (!preference.academicYearId || item.academicYearId === preference.academicYearId) && (!preference.semesterId || item.semesterId === preference.semesterId))
    : preference.levelId && preference.curriculumId
      ? (preference.levelId === 'secondary' && combination
        ? AtlasEducation.subjects.filter(item => combination.subjectIds.includes(item.id) && (!preference.gradeId || item.gradeIds.includes(preference.gradeId)))
        : grades.filter(item => !preference.gradeId || item.id === preference.gradeId)
          .flatMap(item => AtlasEducation.getSubjectsForGrade(item.id)))
      : [];
  const uniqueSubjects = [...new Map(subjectOptions.map(item => [item.id, item])).values()];
  const selectedSubjects = new Set(preference.preferredSubjectIds || []);
  const selectedCountry = preference.countryId === 'KE' ? 'KE' : 'OTHER';
  const countryOptions = [{ id: 'KE', name: 'Kenya' }, { id: 'OTHER', name: 'Other country' }];
  return `<form class="settings-card education-preferences-form ${educationSettingsDraft ? 'is-dirty' : ''}" id="education-preferences-form" data-settings-form>
    <div class="settings-card-head"><span class="settings-card-icon">🎓</span><div><h3>Education preferences</h3><p>Choose a country, curriculum, level, grade and preferred subjects. Changing these choices never removes quiz results, achievements or certificates.</p></div></div>
    <div class="education-preference-grid">
      ${educationPreferenceSelect('country', 'Country', countryOptions, selectedCountry, true)}
      ${selectedCountry === 'OTHER' ? `<div class="field"><label for="education-country-name">Country name</label><input id="education-country-name" name="countryName" value="${escapeHTML(preference.countryName === 'Kenya' ? '' : preference.countryName)}" maxlength="80" placeholder="Enter country name" required></div>` : ''}
      ${selectedCountry === 'OTHER' ? '<p class="education-country-note">The current sample catalog covers Kenya. Your country choice is saved for future curriculum catalogs.</p>' : ''}
      ${educationPreferenceSelect('level', 'Education level', [{ id: '', name: 'Select a level' }, ...AtlasEducation.levels.map(item => ({ id: item.id, name: item.name }))], preference.levelId, true)}
      ${educationPreferenceSelect('curriculum', 'Curriculum', [{ id: '', name: 'Select a curriculum' }, ...curricula], preference.curriculumId, true)}
      ${level?.id === 'university' ? educationPreferenceSelect('faculty', 'Faculty or school', [{ id: '', name: 'Select a faculty' }, ...AtlasEducation.faculties], preference.facultyId) : ''}
      ${level?.id === 'university' && preference.facultyId ? educationPreferenceSelect('programme', 'Academic programme', [{ id: '', name: 'Select a programme' }, ...programmes], preference.programmeId) : ''}
      ${level?.id === 'university' && programme ? educationPreferenceSelect('grade', 'Academic year', [{ id: '', name: 'Select an academic year' }, ...years], preference.gradeId) : ''}
      ${level && level.id !== 'university' && preference.curriculumId ? educationPreferenceSelect('grade', 'Grade or year', [{ id: '', name: 'Select a grade or year' }, ...grades], preference.gradeId) : ''}
      ${pathways.length ? educationPreferenceSelect('pathway', 'Senior School pathway', [{ id: '', name: 'Select a pathway' }, ...pathways], preference.pathwayId) : ''}
      ${selectedPathway ? educationPreferenceSelect('combination', 'Subject combination', [{ id: '', name: 'Select a combination' }, ...selectedPathway.combinations], preference.combinationId) : ''}
      ${preference.levelId === 'university' && programme && preference.academicYearId ? educationPreferenceSelect('semester', 'Semester', [{ id: '', name: 'Select a semester' }, ...[...new Set(programme.units.filter(item => item.academicYearId === preference.academicYearId).map(item => item.semesterId))].map(id => ({ id, name: `Semester ${id.slice(-1)}` }))], preference.semesterId) : ''}
      <fieldset class="education-subject-preferences"><legend>Preferred subjects</legend><p>Select one or more from the sample catalog.</p>
        ${uniqueSubjects.length >= 6 ? `<label class="education-search" data-label="Filter preferred subjects">${icons.search}<input type="search" aria-label="Filter preferred subjects" data-preferred-subject-filter data-options="${escapeHTML(JSON.stringify(uniqueSubjects.map(item => ({ id: item.id, name: item.name }))))}"></label>` : ''}
        <div class="education-preferred-subjects">${uniqueSubjects.length ? uniqueSubjects.map(item => `<label data-preferred-subject-option="${escapeHTML(item.id)}"><input type="checkbox" name="preferredSubjectIds" value="${escapeHTML(item.id)}" ${selectedSubjects.has(item.id) ? 'checked' : ''}><span>${escapeHTML(item.name)}</span></label>`).join('') : '<span>Choose an education level, curriculum and grade or academic programme first.</span>'}</div>
        ${uniqueSubjects.length >= 6 ? '<span class="combobox-empty" hidden data-preferred-subject-empty>No subjects match.</span>' : ''}
      </fieldset>
    </div>
    <div class="form-actions settings-form-actions settings-save-bar"><span class="unsaved-message" role="status" ${educationSettingsDraft ? '' : 'hidden'} data-unsaved-message>Unsaved changes</span><button type="submit" class="primary-button">Save changes</button><span class="form-footnote">Saved locally with your learning profile.</span></div>
    ${educationContentNotice()}</form>`;
}

function getBuilderSubjects(levelId, curriculumId, gradeId) {
  if (!gradeId) return [];
  if (levelId === 'university') {
    return AtlasEducation.university.flatMap(faculty => faculty.programmes)
      .flatMap(programme => programme.units.filter(unit => unit.academicYearId === gradeId));
  }
  const grade = AtlasEducation.getById(AtlasEducation.grades, gradeId);
  if (!grade || grade.levelId !== levelId || grade.curriculumId !== curriculumId) return [];
  const selectedCombination = AtlasEducation.pathways.flatMap(pathway => pathway.combinations)
    .find(item => item.id === quizBuilderDraft?.combinationId);
  return AtlasEducation.getSubjectsForGrade(gradeId, selectedCombination?.subjectIds || grade.subjectIds);
}
function getBuilderTopics(subjectId, levelId, curriculumId, gradeId) {
  return getBuilderSubjects(levelId, curriculumId, gradeId).find(item => item.id === subjectId)?.topics || [];
}
function defaultBuilderSubject(subjects, gradeId) {
  const questionPool = [...AtlasQuestionBank.questions, ...state.customQuestions];
  const availableSubject = questionPool.find(question => question.gradeId === gradeId && question.countryId === 'KE' &&
    subjects.some(subject => subject.id === question.subjectId));
  return subjects.find(subject => subject.id === availableSubject?.subjectId) || subjects[0];
}
function builderQuestionLimit() {
  return null;
}
function builderConfigurationRequiresPremium(draft = quizBuilderDraft) {
  return Boolean(draft && (
    !['beginner', 'intermediate'].includes(draft.difficulty) ||
    draft.questionType !== 'multiple-choice' ||
    Number(draft.timeLimit) > 0 ||
    draft.mode !== 'practice'
  ));
}
function hasPremiumBuilderSettings(draft = quizBuilderDraft) {
  return !hasActivePremiumMembership() && builderConfigurationRequiresPremium(draft);
}
function normalizeFreeBuilderDraft() {
  if (hasActivePremiumMembership()) return;
  quizBuilderDraft.questionCount = Math.max(1, Number(quizBuilderDraft.questionCount) || 1);
  if (!['beginner', 'intermediate'].includes(quizBuilderDraft.difficulty)) quizBuilderDraft.difficulty = 'beginner';
  quizBuilderDraft.questionType = 'multiple-choice';
  quizBuilderDraft.timeLimit = 0;
  quizBuilderDraft.mode = 'practice';
}
function initializeQuizBuilder() {
  if (quizBuilderDraft) return;
  const preference = educationPreferences();
  const sample = AtlasQuestionBank.questions[0];
  const levelId = AtlasEducation.getById(AtlasEducation.levels, preference.levelId)?.id || sample.educationLevelId;
  const curriculumId = AtlasEducation.getCurricula(levelId).some(item => item.id === preference.curriculumId)
    ? preference.curriculumId : sample.curriculumId;
  const grades = AtlasEducation.getGrades(levelId, curriculumId);
  const gradeId = grades.some(item => item.id === preference.gradeId) ? preference.gradeId : (grades[0]?.id || '');
  const subjects = getBuilderSubjects(levelId, curriculumId, gradeId);
  const defaultSubject = defaultBuilderSubject(subjects, gradeId);
  quizBuilderDraft = {
    countryId: preference.countryId === 'KE' ? 'KE' : 'OTHER',
    levelId, curriculumId, gradeId,
    subjectId: subjects.some(item => item.id === preference.subjectId) ? preference.subjectId : (defaultSubject?.id || ''),
    topicId: '',
    difficulty: 'beginner', questionType: hasActivePremiumMembership() ? 'all' : 'multiple-choice', questionCount: 5, timeLimit: 0,
    mode: 'practice', immediateFeedback: true, combinationId: preference.combinationId || '', preview: false
  };
}
function builderQuestionPool() {
  initializeQuizBuilder();
  const draft = quizBuilderDraft;
  return [...AtlasQuestionBank.questions, ...state.customQuestions].filter(item => AtlasQuestionBank.matches(item, {
    countryId: draft.countryId === 'KE' ? 'KE' : 'NO-SAMPLE-CATALOG',
    curriculumId: draft.curriculumId,
    educationLevelId: draft.levelId,
    gradeId: draft.gradeId,
    subjectId: draft.subjectId,
    topicId: draft.topicId,
    difficulty: draft.difficulty === 'adaptive' ? undefined : draft.difficulty,
    type: draft.questionType === 'all' ? undefined : draft.questionType
  })).filter(item => hasActivePremiumMembership() ||
    (item.type === 'multiple-choice' && ['beginner', 'intermediate'].includes(item.difficulty)));
}
function adaptiveDifficulty(pool, draft) {
  if (draft.difficulty !== 'adaptive') return draft.difficulty;
  const context = `${draft.countryId}|${draft.curriculumId}|${draft.levelId}|${draft.gradeId}|${draft.subjectId}`;
  const key = `${context}|${draft.topicId || '*'}`;
  const recent = (state.topicPerformance[key] || []).filter(entry => entry.answered !== false).slice(-5);
  const score = recent.length ? recent.filter(entry => entry.correct).length / recent.length : null;
  const baseRank = score === null ? 0 : score >= .8 ? 1 : score <= .4 ? 0 : 1;
  const rank = score !== null && score >= .8 ? Math.min(2, baseRank + 1) : score !== null && score <= .4 ? Math.max(0, baseRank - 1) : baseRank;
  const desired = ['beginner', 'intermediate', 'advanced'][rank];
  const available = [...new Set(pool.map(question => question.difficulty))];
  return available.sort((left, right) =>
    Math.abs(AtlasQuestionBank.difficultyRank[left] - rank) - Math.abs(AtlasQuestionBank.difficultyRank[right] - rank) ||
    AtlasQuestionBank.difficultyRank[left] - AtlasQuestionBank.difficultyRank[right]
  )[0] || desired;
}
function builderSearchResults(query) {
  const term = query.trim().toLocaleLowerCase();
  if (!term) return [];
  const catalogItems = [...AtlasEducation.subjects, ...AtlasEducation.university.flatMap(faculty => faculty.programmes).flatMap(programme => programme.units)];
  const results = new Map();
  for (const subject of catalogItems) {
    const subjects = subject.gradeIds
      ? subject.gradeIds.map(gradeId => AtlasEducation.getById(AtlasEducation.grades, gradeId)).filter(Boolean)
      : AtlasEducation.grades.filter(grade => subject.academicYearId === grade.id);
    for (const grade of subjects) {
      const curriculumId = grade.curriculumId;
      const searchText = `${subject.name} ${subject.description} ${subject.topics.map(topic => `${topic.name} ${topic.description}`).join(' ')}`.toLocaleLowerCase();
      if (!searchText.includes(term)) continue;
      for (const topic of subject.topics) {
        const topicText = `${topic.name} ${topic.description} ${subject.name}`.toLocaleLowerCase();
        if (!topicText.includes(term) && !subject.name.toLocaleLowerCase().includes(term)) continue;
        const contextQuestions = [...AtlasQuestionBank.questions, ...state.customQuestions].filter(question =>
          question.gradeId === grade.id && question.subjectId === subject.id && question.topicId === topic.id);
        const resultId = `${grade.id}|${subject.id}|${topic.id}`;
        results.set(resultId, { grade, curriculumId, subject, topic, questions: contextQuestions });
      }
    }
  }
  for (const question of [...AtlasQuestionBank.questions, ...state.customQuestions]) {
    const subject = catalogItems.find(item => item.id === question.subjectId);
    const grade = AtlasEducation.getById(AtlasEducation.grades, question.gradeId);
    if (!subject || !grade || !`${question.prompt} ${question.instructions} ${question.keywords.join(' ')}`.toLocaleLowerCase().includes(term)) continue;
    const topic = subject.topics.find(item => item.id === question.topicId);
    if (!topic) continue;
    results.set(`${grade.id}|${subject.id}|${topic.id}`, { grade, curriculumId: question.curriculumId, subject, topic, questions: [...AtlasQuestionBank.questions, ...state.customQuestions].filter(item => item.gradeId === grade.id && item.subjectId === subject.id && item.topicId === topic.id) });
  }
  return [...results.values()].slice(0, 24);
}
function quizBuilderPage() {
  initializeQuizBuilder();
  normalizeFreeBuilderDraft();
  const draft = quizBuilderDraft;
  const isPremium = hasActivePremiumMembership();
  const curricula = AtlasEducation.getCurricula(draft.levelId);
  const grades = AtlasEducation.getGrades(draft.levelId, draft.curriculumId);
  const subjects = getBuilderSubjects(draft.levelId, draft.curriculumId, draft.gradeId);
  const topics = getBuilderTopics(draft.subjectId, draft.levelId, draft.curriculumId, draft.gradeId);
  const pool = builderQuestionPool();
  const matchingCount = pool.length;
  const count = Math.max(1, Number(draft.questionCount) || 1);
  const selectedDifficulty = adaptiveDifficulty(pool, draft);
  const eligiblePool = pool.filter(item => item.difficulty === selectedDifficulty);
  const requestedQuestions = draft.preview && quizBuilderPreviewQuestions.length
    ? quizBuilderPreviewQuestions : eligiblePool.slice(0, count);
  const queryResults = builderSearchResults(quizBuilderSearch);
  const selectedSubject = subjects.find(item => item.id === draft.subjectId);
  const builderSelect = (key, label, options, value, disabled = false) => `<label class="field"><span>${label}</span><select data-builder-select="${key}" ${disabled ? 'disabled' : ''}>${options.map(option => `<option value="${escapeHTML(option.id)}" ${option.id === value ? 'selected' : ''}>${escapeHTML(option.name)}</option>`).join('')}</select></label>`;
  const countAvailability = count > eligiblePool.length
    ? `You requested ${count}, but only ${eligiblePool.length} question${eligiblePool.length === 1 ? '' : 's'} match this selection.`
    : `${count} question${count === 1 ? '' : 's'} can be used from this selection.`;
  const availableLevelQuestions = !matchingCount
    ? 'No questions match this exact selection yet.'
    : `${matchingCount} matching sample question${matchingCount === 1 ? '' : 's'} available${eligiblePool.length !== matchingCount ? ` · ${eligiblePool.length} at ${selectedDifficulty} difficulty` : ''} · ${countAvailability}`;
  return `${pageHeading('BUILD A FOCUSED SESSION', 'Quiz studio', 'Choose the exact learning context, preview matching sample questions, then practice or take an assessment.', '<button type="button" class="secondary-button" data-page="learn">Browse learning library</button>')}
    <div class="quiz-studio-layout">
      <section class="form-card quiz-builder-card"><h2>Quiz settings</h2><p>Only questions tagged for your selected country, curriculum, level, grade, subject and topic can be included.</p>
        <div class="quiz-builder-grid">
          ${builderSelect('countryId', 'Country', [{ id: 'KE', name: 'Kenya (sample content)' }, { id: 'OTHER', name: 'Other country (no sample bank yet)' }], draft.countryId)}
          ${builderSelect('levelId', 'Education level', AtlasEducation.levels.map(item => ({ id: item.id, name: item.name })), draft.levelId)}
          ${builderSelect('curriculumId', 'Curriculum', curricula, draft.curriculumId, !curricula.length)}
          ${builderSelect('gradeId', draft.levelId === 'university' ? 'Academic year' : 'Grade', grades, draft.gradeId, !grades.length)}
          ${builderSelect('subjectId', draft.levelId === 'university' ? 'Unit' : 'Subject', subjects, draft.subjectId, !subjects.length)}
          ${builderSelect('topicId', 'Topic', [{ id: '', name: 'All topics' }, ...topics], draft.topicId, !topics.length)}
          ${builderSelect('difficulty', 'Difficulty', [{ id: 'beginner', name: 'Beginner' }, { id: 'intermediate', name: 'Intermediate' }, ...(isPremium ? [{ id: 'advanced', name: 'Advanced' }, { id: 'adaptive', name: 'Adaptive practice' }] : [])], draft.difficulty)}
          ${builderSelect('questionType', 'Question format', isPremium ? [{ id: 'all', name: 'All available formats' }, ...AtlasQuestionBank.questionTypes.map(id => ({ id, name: ({ 'multiple-choice': 'Multiple choice', 'true-false': 'True or False', 'multiple-answer': 'Multiple answer', 'short-answer': 'Short answer', numerical: 'Numerical' })[id] }))] : [{ id: 'multiple-choice', name: 'Multiple choice' }], draft.questionType)}
          <label class="field"><span>Number of questions</span><input type="number" min="1" inputmode="numeric" value="${count}" data-builder-number="questionCount" aria-describedby="question-count-help"><small id="question-count-help">Enter any positive number. The available pool and provider limits determine what can be created.</small><button type="button" class="text-button builder-all-questions" data-use-all-questions ${eligiblePool.length ? '' : 'disabled'}>Use all available questions</button></label>
          <label class="field"><span>Time limit</span><select data-builder-select="timeLimit"><option value="0" ${draft.timeLimit === 0 ? 'selected' : ''}>No timer</option>${isPremium ? [5, 10, 15, 20, 30].map(minutes => `<option value="${minutes}" ${Number(draft.timeLimit) === minutes ? 'selected' : ''}>${minutes} minutes</option>`).join('') : ''}</select></label>
          ${builderSelect('mode', 'Session mode', isPremium ? [{ id: 'practice', name: 'Practice' }, { id: 'assessment', name: 'Assessment' }] : [{ id: 'practice', name: 'Practice' }], draft.mode)}
        </div>
        ${!isPremium ? `<div class="membership-builder-lock"><div><strong>Free practice is ready</strong><span>Choose any positive question count supported by the matching question pool. Premium adds more formats, difficulty levels and timed assessments.</span></div><button type="button" class="text-button" data-membership-feature="advancedQuizStudio">Explore Premium ${icons.arrow}</button></div>` : ''}
        ${draft.mode === 'practice' ? `<label class="quiz-feedback-toggle"><input type="checkbox" data-builder-feedback ${draft.immediateFeedback ? 'checked' : ''}> Show feedback after each practice answer</label>` : '<p class="form-footnote">Assessment feedback and explanations appear after you submit.</p>'}
        <div class="quiz-bank-availability ${eligiblePool.length ? '' : 'is-empty'}" role="status">${escapeHTML(availableLevelQuestions)}${draft.difficulty === 'adaptive' ? ` · Adaptive difficulty: ${escapeHTML(selectedDifficulty)}` : ''}</div>
        <div class="form-actions"><button type="button" class="secondary-button" data-preview-generated ${count > eligiblePool.length ? 'disabled' : ''}>Preview quiz</button><button type="button" class="primary-button" data-start-generated ${eligiblePool.length && draft.preview && count <= eligiblePool.length ? '' : 'disabled'}>Start ${draft.mode === 'assessment' ? 'assessment' : 'practice'} ${icons.arrow}</button></div>
        ${draft.preview ? `<section class="quiz-preview" aria-live="polite"><h3>Quiz preview</h3><p>${requestedQuestions.length} question${requestedQuestions.length === 1 ? '' : 's'} · ${escapeHTML(draft.mode)} · ${draft.timeLimit ? `${draft.timeLimit} minute timer` : 'untimed'} · ${draft.difficulty === 'adaptive' ? `adaptive (${escapeHTML(selectedDifficulty)})` : escapeHTML(draft.difficulty)}</p>${requestedQuestions.length ? `<ol>${requestedQuestions.map(item => `<li>${escapeHTML(item.prompt)} <small>${escapeHTML(item.type.replaceAll('-', ' '))} · ${escapeHTML(item.difficulty)}</small></li>`).join('')}</ol>` : '<p>No matching questions are available to preview. Try another subject, topic or difficulty.</p>'}</section>` : ''}
      </section>
      <aside class="quiz-search-panel"><h2>Discover learning content</h2><p>Search subjects, topics, concepts and available practice questions.</p><label class="search-box" data-label="Search learning content">${icons.search}<input type="search" id="builder-search" value="${escapeHTML(quizBuilderSearch)}" placeholder="e.g. fractions, cells, variables" aria-label="Search subjects, topics, concepts and questions"></label>
        ${quizBuilderSearch.trim() ? queryResults.length ? `<div class="quiz-search-results">${queryResults.map(result => `<article class="quiz-search-result"><span class="eyebrow">${escapeHTML(result.grade.name)} · ${escapeHTML(result.subject.name)}</span><strong>${escapeHTML(result.topic.name)}</strong><p>${escapeHTML(result.topic.description)}</p><small>${result.questions.length} matching sample question${result.questions.length === 1 ? '' : 's'}</small><button type="button" class="text-button" data-search-result="${escapeHTML(result.grade.id)}|${escapeHTML(result.subject.id)}|${escapeHTML(result.topic.id)}">Use this topic ${icons.arrow}</button></article>`).join('')}</div>` : '<div class="empty-state"><p>No matching sample subjects or topics. Try another search.</p></div>' : '<div class="quiz-search-hint">Results are drawn from the sample learning catalog and question bank.</div>'}
      </aside>
    </div>
    ${isPremium ? `<details class="question-manager" ${bankQuestionManagerOpen || bankQuestionEditId ? 'open' : ''}><summary>Manage question bank</summary><p>Add or edit local sample questions, or remove your custom entries. Built-in questions cannot be overwritten. Use a pipe (|) to enter multiple accepted short answers.</p>
      ${questionBankManagerForm()}
      <div class="question-manager-list">${state.customQuestions.length ? state.customQuestions.map(item => `<article class="question-manager-row"><div><strong>${escapeHTML(item.prompt)}</strong><span>${escapeHTML(item.gradeId)} · ${escapeHTML(item.subjectId)} · ${escapeHTML(item.topicId)} · ${escapeHTML(item.difficulty)} · ${escapeHTML(item.type)}</span></div><div><button type="button" class="text-button" data-edit-bank-question="${escapeHTML(item.id)}">Edit</button><button type="button" class="text-button danger-text" data-delete-bank-question="${escapeHTML(item.id)}">Remove</button></div></article>`).join('') : '<p>No custom questions have been added.</p>'}</div>
    </details>` : `<section class="question-manager-locked"><strong>Want to build your own practice bank?</strong><p>Premium includes the full sample question bank and local question management.</p><button type="button" class="secondary-button" data-membership-feature="fullQuestionBank">Explore Premium ${icons.arrow}</button></section>`}
    ${educationContentNotice()}`;
}
function questionBankManagerForm() {
  const editing = state.customQuestions.find(item => item.id === bankQuestionEditId);
  const source = editing || {};
  const levelId = source.educationLevelId || 'primary';
  const curriculumId = source.curriculumId || AtlasEducation.getCurricula(levelId)[0]?.id || '';
  const gradeOptions = AtlasEducation.getGrades(levelId, curriculumId);
  const gradeId = source.gradeId || gradeOptions[0]?.id || '';
  const subjectOptions = levelId === 'university'
    ? AtlasEducation.university.flatMap(faculty => faculty.programmes).flatMap(programme => programme.units).filter(item => item.academicYearId === gradeId)
    : AtlasEducation.getSubjectsForGrade(gradeId, AtlasEducation.getById(AtlasEducation.grades, gradeId)?.subjectIds || []);
  const subjectId = source.subjectId || subjectOptions[0]?.id || '';
  const topicOptions = subjectOptions.find(item => item.id === subjectId)?.topics || [];
  const field = (name, label, options, value) => `<label class="field"><span>${label}</span><select name="${name}" required>${options.map(item => `<option value="${escapeHTML(item.id)}" ${item.id === value ? 'selected' : ''}>${escapeHTML(item.name)}</option>`).join('')}</select></label>`;
  const answerValue = Array.isArray(source.correctAnswer) ? source.correctAnswer.join(' | ') : source.correctAnswer ?? '';
  return `<form id="bank-question-form" class="question-manager-form">
    <input type="hidden" name="id" value="${escapeHTML(source.id || '')}">
    <label class="field"><span>Country code</span><input name="countryId" value="${escapeHTML(source.countryId || 'KE')}" maxlength="8" required></label>
    ${field('educationLevelId', 'Education level', AtlasEducation.levels, levelId)}
    ${field('curriculumId', 'Curriculum', AtlasEducation.getCurricula(levelId), curriculumId)}
    ${field('gradeId', levelId === 'university' ? 'Academic year' : 'Grade', gradeOptions, gradeId)}
    ${field('subjectId', levelId === 'university' ? 'Unit' : 'Subject', subjectOptions, subjectId)}
    ${field('topicId', 'Topic', topicOptions, source.topicId || topicOptions[0]?.id || '')}
    ${field('difficulty', 'Difficulty', [{ id: 'beginner', name: 'Beginner' }, { id: 'intermediate', name: 'Intermediate' }, { id: 'advanced', name: 'Advanced' }], source.difficulty || 'beginner')}
    ${field('type', 'Question format', AtlasQuestionBank.questionTypes.map(id => ({ id, name: id.replaceAll('-', ' ') })), source.type || 'multiple-choice')}
    <label class="field manager-wide"><span>Question</span><textarea name="prompt" maxlength="1000" required>${escapeHTML(source.prompt || '')}</textarea></label>
    <label class="field manager-wide"><span>Instructions</span><input name="instructions" maxlength="300" required value="${escapeHTML(source.instructions || 'Choose the best answer.')}"></label>
    <label class="field manager-wide"><span>Answer options (one per line; leave empty for typed answers)</span><textarea name="options" rows="4">${escapeHTML((source.options || []).join('\n'))}</textarea></label>
    <label class="field manager-wide"><span>Correct answer(s) (use | between multiple accepted answers)</span><input name="correctAnswer" required value="${escapeHTML(answerValue)}"></label>
    <label class="field"><span>Numerical tolerance (optional)</span><input name="tolerance" type="number" min="0" step="any" value="${escapeHTML(source.tolerance ?? 0)}"></label>
    <label class="field manager-wide"><span>Explanation</span><textarea name="explanation" maxlength="2000" required>${escapeHTML(source.explanation || '')}</textarea></label>
    <label class="field manager-wide"><span>Search keywords (comma separated)</span><input name="keywords" value="${escapeHTML((source.keywords || []).join(', '))}"></label>
    <div class="form-actions manager-wide"><button type="submit" class="primary-button">${editing ? 'Save question' : 'Add question'}</button>${editing ? '<button type="button" class="secondary-button" data-cancel-bank-edit>Cancel edit</button>' : ''}</div>
  </form>`;
}
function startGeneratedQuiz() {
  if (hasPremiumBuilderSettings()) {
    openMembershipGate(quizBuilderDraft.questionType !== 'multiple-choice' ? 'fullQuestionBank' : 'advancedQuizStudio');
    return;
  }
  const pool = builderQuestionPool();
  if (!pool.length) {
    showToast('No questions match this exact learning selection yet. Try another topic or difficulty.', 'warning');
    return;
  }
  const difficulty = adaptiveDifficulty(pool, quizBuilderDraft);
  const eligible = pool.filter(item => item.difficulty === difficulty);
  if (!eligible.length) {
    showToast(`No ${difficulty} questions are available for this exact learning selection yet.`, 'warning');
    return;
  }
  const count = Math.max(1, Number(quizBuilderDraft.questionCount) || 1);
  if (count > eligible.length) {
    showToast(`You requested ${count} questions, but only ${eligible.length} are available for this selection.`, 'warning');
    return;
  }
  const chosen = quizBuilderPreviewQuestions.filter(question => eligible.some(item => item.id === question.id));
  if (!quizBuilderDraft.preview || chosen.length !== count) {
    showToast('Preview the current quiz selection before starting.', 'warning');
    return;
  }
  if (!recordQuizStart()) return;
  const level = AtlasEducation.getById(AtlasEducation.levels, quizBuilderDraft.levelId);
  const grade = AtlasEducation.getById(AtlasEducation.grades, quizBuilderDraft.gradeId);
  const subject = getBuilderSubjects(quizBuilderDraft.levelId, quizBuilderDraft.curriculumId, quizBuilderDraft.gradeId).find(item => item.id === quizBuilderDraft.subjectId);
  const topic = subject?.topics.find(item => item.id === quizBuilderDraft.topicId);
  activeQuiz = {
    id: `custom-${Date.now()}`, title: `${subject?.name || 'Learning'}${topic ? ` · ${topic.name}` : ''}`,
    category: 'learning', difficulty, premium: false, description: `${level?.name || ''} · ${grade?.name || ''}`,
    membershipRequired: builderConfigurationRequiresPremium(quizBuilderDraft),
    duration: Number(quizBuilderDraft.timeLimit) || 0,
    metadata: {
      countryId: quizBuilderDraft.countryId, curriculumId: quizBuilderDraft.curriculumId,
      educationLevelId: quizBuilderDraft.levelId, gradeId: quizBuilderDraft.gradeId,
      subjectId: quizBuilderDraft.subjectId, topicId: quizBuilderDraft.topicId,
      combinationId: quizBuilderDraft.combinationId,
      facultyId: educationPreferences().facultyId, programmeId: educationPreferences().programmeId,
      mode: quizBuilderDraft.mode
    }
  };
  quizSession = {
    kind: 'bank', questions: chosen, current: 0, selected: null, answers: [],
    responses: [], review: [], feedbackAnnounced: [], remaining: activeQuiz.duration * 60, finished: false,
    timerEnabled: activeQuiz.duration > 0, immediateFeedback: quizBuilderDraft.mode === 'practice' && quizBuilderDraft.immediateFeedback,
    mode: quizBuilderDraft.mode, confirming: false, savedAttemptId: '', startedAt: Date.now(),
    showHints: !state.settings.quizHintsDismissed
  };
  quizBuilderDraft.preview = false;
  quizBuilderPreviewQuestions = [];
  navigate('quiz');
}

function startQuiz(quizId) {
  const quiz = quizzes.find(item => item.id === quizId);
  if (!quiz) { showToast('That quiz could not be found.', 'warning'); return; }
  if (quiz.premium && !openMembershipGate('premiumQuiz')) return;
  if (!recordQuizStart()) return;
  if (timerId) window.clearInterval(timerId);
  activeQuiz = quiz;
  const questions = quiz.questions.map((question, index) => ({ ...question, originalIndex: index }));
  for (let index = questions.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [questions[index], questions[swapIndex]] = [questions[swapIndex], questions[index]];
  }
  quizSession = {
    questions, current: 0, selected: null, answers: [], feedbackAnnounced: [],
    remaining: 0, finished: false, timerEnabled: true, startedAt: Date.now(),
    clientAttemptId: createQuizAttemptId(), showHints: !state.settings.quizHintsDismissed
  };
  navigate('quiz');
}
function practiceQuestionPool() {
  const legacyQuestions = quizzes.filter(quiz => !quiz.premium).flatMap(quiz =>
    quiz.questions.map((question, index) => ({
      id: `legacy:${quiz.id}:${index}`,
      subjectId: quiz.category,
      topicId: quiz.id,
      difficulty: ({ easy: 'beginner', medium: 'intermediate', hard: 'advanced' })[quiz.difficulty.toLowerCase()] || 'beginner',
      type: 'multiple-choice',
      instructions: 'Choose the best answer.',
      prompt: question.prompt,
      options: question.options,
      correctAnswer: question.options[question.answer],
      explanation: question.explanation
    }))
  );
  return [...AtlasQuestionBank.questions, ...state.customQuestions, ...legacyQuestions];
}
function startBankPractice(questions, title, {
  unlimited = false, loopState = null, loopPool = questions, metadata = null,
  mode = 'practice', duration = 0, difficulty = 'Mixed', description = null
} = {}) {
  if (!questions.length) {
    showToast('There are not enough questions available to start this practice session.', 'warning');
    return;
  }
  if (!recordQuizStart()) return;
  if (timerId) window.clearInterval(timerId);
  activeQuiz = {
    id: metadata?.topicId ? `topic-${metadata.topicId}-${Date.now()}` : unlimited ? 'endless-practice' : 'quick-10',
    title,
    category: 'learning',
    difficulty,
    duration,
    premium: false,
    description: description || (unlimited ? 'Questions repeat only after the full practice bank has been seen.' : 'A short mix from the available question bank.'),
    metadata: metadata || {
      countryId: '', curriculumId: '', educationLevelId: '', gradeId: '', subjectId: '', topicId: ''
    }
  };
  quizSession = {
    kind: 'bank',
    questions: [...questions],
    current: 0,
    selected: null,
    answers: [],
    responses: questions.map(() => null),
    review: [],
    feedbackAnnounced: [],
    remaining: duration * 60,
    finished: false,
    timerEnabled: duration > 0,
    immediateFeedback: mode === 'practice',
    mode,
    confirming: false,
    savedAttemptId: '',
    startedAt: Date.now(),
    clientAttemptId: createQuizAttemptId(),
    showHints: !state.settings.quizHintsDismissed,
    unlimited,
    loopPool: [...loopPool],
    loopState,
    loopQuestionStats: structuredClone(state.questionStats),
    loopQuestionStatsLocal: structuredClone(state.questionStatsLocal)
  };
  navigate('quiz');
}
function startQuickTen() {
  const questions = AtlasQuizEngine.quickTen(practiceQuestionPool());
  if (questions.length < 10) {
    showToast('Quick 10 needs at least ten questions. Try a subject quiz instead.', 'warning');
    return;
  }
  startBankPractice(questions, 'Quick 10');
}
function startEndlessPractice() {
  const pool = practiceQuestionPool();
  const first = AtlasQuizEngine.nextEndlessQuestion(pool, state.questionStats);
  if (!first.question) {
    showToast('No practice questions are available yet.', 'warning');
    return;
  }
  startBankPractice([first.question], 'Endless practice', {
    unlimited: true,
    loopPool: pool,
    loopState: first.state
  });
}
function topicQuizMetadata(selected, topic, mode) {
  const preference = educationPreferences();
  return {
    countryId: preference.countryId === 'KE' ? 'KE' : 'OTHER',
    curriculumId: preference.curriculumId,
    educationLevelId: preference.levelId,
    gradeId: preference.gradeId,
    subjectId: selected.id,
    topicId: topic.id,
    combinationId: preference.combinationId || '',
    facultyId: preference.facultyId || '',
    programmeId: preference.programmeId || '',
    mode
  };
}
function startTopicQuiz(topicId, mode = 'quick10') {
  const selected = educationSelectedItem();
  const topic = selected?.topics.find(item => item.id === topicId);
  if (!selected || !topic) {
    showToast('This topic is no longer available in the selected learning level.', 'warning');
    return;
  }
  const questions = educationTopicQuestions(selected, topic);
  if (!AtlasSubjectLearning.topicReadiness(questions).ready) {
    showToast('This topic is marked Coming soon until its question set is complete.', 'warning');
    return;
  }
  const pool = AtlasSubjectLearning.questionsForSublevel(questions, topic.id, selectedTopicDifficulty);
  const title = `${selected.name} · ${topic.name} · ${selectedTopicDifficulty}`;
  const metadata = topicQuizMetadata(selected, topic, mode === 'timed' ? 'assessment' : 'practice');
  if (mode === 'endless') {
    const first = AtlasQuizEngine.nextEndlessQuestion(pool, state.questionStats);
    if (!first.question) {
      showToast(`There are no ${selectedTopicDifficulty} questions available for this topic yet.`, 'warning');
      return;
    }
    startBankPractice([first.question], title, {
      unlimited: true,
      loopPool: pool,
      loopState: first.state,
      metadata,
      difficulty: selectedTopicDifficulty,
      description: `${topic.name} · ${selectedTopicDifficulty} · one topic only`
    });
    return;
  }
  const chosen = mode === 'quick10'
    ? AtlasQuizEngine.quickTen(pool)
    : pool.slice(0, Math.min(10, pool.length));
  const minimum = mode === 'quick10' ? 10 : 5;
  if (chosen.length < minimum) {
    showToast(`${mode === 'quick10' ? 'Quick 10 needs ten' : 'A timed test needs at least five'} questions at this sub-level.`, 'warning');
    return;
  }
  startBankPractice(chosen, title, {
    metadata,
    mode: mode === 'timed' ? 'assessment' : 'practice',
    duration: mode === 'timed' ? 10 : 0,
    difficulty: selectedTopicDifficulty,
    description: `${topic.name} · ${selectedTopicDifficulty} · one topic only`
  });
}
function startTopicReview(topicId) {
  const selected = educationSelectedItem();
  const topic = selected?.topics.find(item => item.id === topicId);
  if (!selected || !topic) return;
  const dueIds = new Set(AtlasReviewScheduler.dueReviews(state.questionStats).map(item => item.questionId));
  const dueQuestions = educationTopicQuestions(selected, topic).filter(question => dueIds.has(question.id));
  if (!dueQuestions.length) {
    showToast('No mistakes from this topic are due for review today.', 'success');
    return;
  }
  startBankPractice(dueQuestions, `${topic.name} · Review mistakes`, {
    metadata: topicQuizMetadata(selected, topic, 'practice'),
    difficulty: 'Review',
    description: `Review due questions from ${topic.name}.`
  });
}
function startMistakeRetry() {
  if (!activeQuiz || !quizSession) return;
  const missed = quizSession.answers.filter(answer => answer && !answer.correct).map(answer => {
    if (answer.question) return answer.question;
    return {
      id: `retry:${activeQuiz.id}:${answer.prompt}`,
      subjectId: activeQuiz.category || '',
      topicId: activeQuiz.id,
      difficulty: 'beginner',
      type: 'multiple-choice',
      instructions: 'Choose the best answer.',
      prompt: answer.prompt,
      options: answer.options,
      correctAnswer: answer.options[answer.answer],
      explanation: answer.explanation
    };
  });
  if (!missed.length) {
    showToast('There are no missed questions to retry.', 'warning');
    return;
  }
  startBankPractice(missed, 'Retry mistakes');
}
async function shareQuizResult() {
  const correct = quizSession?.answers?.filter(answer => answer?.correct).length || 0;
  const total = quizSession?.questions?.length || 0;
  const text = `I scored ${correct}/${total} (${Math.round(correct / Math.max(1, total) * 100)}%) in ${activeQuiz?.title || 'Atlas Learn'}!`;
  try {
    if (navigator.share) {
      await navigator.share({ title: 'My Atlas Learn result', text });
      return;
    }
    if (!navigator.clipboard?.writeText) throw new Error('Clipboard sharing is unavailable in this browser.');
    await navigator.clipboard.writeText(text);
    showToast('Result copied. Share it with a friend!', 'success');
  } catch (error) {
    if (error?.name === 'AbortError') return;
    showToast(error?.message || 'Could not share this result.', 'warning');
  }
}
function bankResponseComplete(response) {
  return Array.isArray(response) ? response.length > 0 : response !== null && response !== undefined && String(response).trim() !== '';
}
function updateBankResponse(response) {
  if (!quizSession || quizSession.kind !== 'bank') return;
  const index = quizSession.current;
  const question = quizSession.questions[index];
  quizSession.responses[index] = response;
  quizSession.answers[index] = {
    question,
    response,
    correct: AtlasQuestionBank.gradeAnswer(question, response)
  };
  if (!quizSession.feedbackAnnounced) quizSession.feedbackAnnounced = [];
  if (quizSession.immediateFeedback && bankResponseComplete(response) && !quizSession.feedbackAnnounced[index]) {
    quizSession.feedbackAnnounced[index] = true;
    announceQuizFeedback(quizSession.answers[index].correct);
    if (state.settings.sound && !state.settings.feedbackMuted) playFeedback(quizSession.answers[index].correct);
  }
}
function recordEndlessAnswer() {
  if (!quizSession?.unlimited || quizSession.kind !== 'bank' || quizSession.recordedStats?.has(quizSession.current)) return;
  const question = quizSession.questions[quizSession.current];
  const response = quizSession.responses[quizSession.current];
  if (!question || !bankResponseComplete(response)) return;
  if (!quizSession.recordedStats) quizSession.recordedStats = new Set();
  quizSession.recordedStats.add(quizSession.current);
  quizSession.loopQuestionStats = AtlasQuizEngine.recordQuestionStats(
    quizSession.loopQuestionStats || state.questionStats,
    [{ question, response, correct: AtlasQuestionBank.gradeAnswer(question, response), answered: true }]
  );
  quizSession.loopQuestionStatsLocal = AtlasQuizEngine.recordQuestionStats(
    quizSession.loopQuestionStatsLocal || state.questionStatsLocal,
    [{ question, response, correct: AtlasQuestionBank.gradeAnswer(question, response), answered: true }]
  );
}
function bankQuizPage() {
  return AtlasQuizUI.bankQuestion({
    activeQuiz,
    session: quizSession,
    settings: state.settings,
    icons,
    formatTimer,
    responseComplete: bankResponseComplete
  });
}
function quizPage() {
  if (!activeQuiz || !quizSession) return explorePage();
  if (quizSession.finished) return resultPage();
  if (quizSession.kind === 'bank') return bankQuizPage();
  return AtlasQuizUI.standardQuestion({
    activeQuiz,
    session: quizSession,
    settings: state.settings,
    icons,
    formatTimer,
    categories,
    quizzes,
    premiumQuizAccessAllowed
  });
}
function formatTimer(seconds) {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
}
function startTimer() {
  if (timerId) window.clearInterval(timerId);
  if (!quizSession || quizSession.finished || !quizSession.timerEnabled) return;
  if (!quizSession.remaining) quizSession.remaining = activeQuiz.duration * 60;
  timerId = window.setInterval(() => {
    if (!quizSession || quizSession.finished || !quizSession.timerEnabled) return;
    quizSession.remaining -= 1;
    const timer = document.getElementById('quiz-timer');
    if (timer) {
      timer.classList.toggle('urgent', quizSession.remaining <= 15);
      timer.querySelector('span').textContent = formatTimer(quizSession.remaining);
    }
    if (quizSession.remaining <= 0) {
      window.clearInterval(timerId);
      quizSession.timerEnabled = false;
      finishQuiz(quizSession.kind === 'bank');
      showToast('Time is up. Your answers have been saved.', 'warning');
    }
  }, 1000);
}
function resultPage() {
  if (!activeQuiz || !quizSession) return explorePage();
  const options = {
    activeQuiz,
    session: quizSession,
    icons,
    educationItemName,
    responseComplete: bankResponseComplete
  };
  return quizSession.kind === 'bank'
    ? AtlasQuizUI.bankResult(options)
    : AtlasQuizUI.standardResult(options);
}
function educationItemName(id) {
  const subject = AtlasEducation.subjects.find(item => item.id === id) ||
    AtlasEducation.university.flatMap(faculty => faculty.programmes).flatMap(programme => programme.units).find(item => item.id === id);
  if (subject) return subject.name;
  const topic = [...AtlasEducation.subjects, ...AtlasEducation.university.flatMap(faculty => faculty.programmes).flatMap(programme => programme.units)].flatMap(item => item.topics).find(item => item.id === id);
  return topic?.name || categories.find(item => item.id === id)?.name || quizzes.find(item => item.id === id)?.title || id;
}
function answerQuestion(index) {
  if (!quizSession || quizSession.selected !== null) return;
  quizSession.selected = index;
  const question = quizSession.questions[quizSession.current];
  const isCorrect = index === question.answer;
  quizSession.answers[quizSession.current] = { ...question, selected: index, correct: isCorrect };
  if (!quizSession.feedbackAnnounced) quizSession.feedbackAnnounced = [];
  if (!quizSession.feedbackAnnounced[quizSession.current]) {
    quizSession.feedbackAnnounced[quizSession.current] = true;
    announceQuizFeedback(isCorrect);
  }
  if (state.settings.sound && !state.settings.feedbackMuted) playFeedback(isCorrect);
  render();
}
function announceQuizFeedback(correct) {
  if (!state.settings.voiceFeedback || state.settings.feedbackMuted || typeof window === 'undefined' || !('speechSynthesis' in window) || !window.SpeechSynthesisUtterance) return;
  if (!quizSession) return;
  const key = `${quizSession.startedAt}:${quizSession.current}:${correct}`;
  if (quizSession.voiceAnnouncementKey === key) return;
  quizSession.voiceAnnouncementKey = key;
  try {
    if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
      window.speechSynthesis.cancel();
    }
    const phrase = correct
      ? "Correct! Excellent work. Keep it up!"
      : "Not quite right. Try again!";
    const utterance = new SpeechSynthesisUtterance(phrase);
    utterance.lang = 'en-US';
    utterance.rate = 1.0;
    utterance.pitch = 1.0;
    utterance.volume = 1.0;
    const voices = window.speechSynthesis.getVoices();
    utterance.voice = voices.find(voice => /^en(-|_)/i.test(voice.lang) && /google|microsoft|samantha|alex|natural|daniel|karen/i.test(voice.name))
      || voices.find(voice => /^en(-|_)/i.test(voice.lang)) || null;
    window.speechSynthesis.speak(utterance);
  } catch (error) {
    console.warn('Spoken quiz feedback is unavailable in this browser.', error);
  }
}
function playFeedback(correct) {
  try {
    const audio = new AudioContext();
    const oscillator = audio.createOscillator();
    const gain = audio.createGain();
    oscillator.type = 'sine';
    oscillator.frequency.value = correct ? 660 : 240;
    gain.gain.setValueAtTime(.055, audio.currentTime);
    gain.gain.exponentialRampToValueAtTime(.001, audio.currentTime + .13);
    oscillator.connect(gain); gain.connect(audio.destination);
    oscillator.start(); oscillator.stop(audio.currentTime + .13);
    oscillator.onended = () => audio.close();
  } catch (error) {
    console.warn('Audio feedback is unavailable in this browser.', error);
  }
}
function finishQuiz(force = false) {
  if (!activeQuiz || !quizSession || quizSession.finished) return;
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
  if (quizSession.kind === 'bank' && !force) {
    quizSession.confirming = true;
    render();
    return;
  }
  if (!quizAccessAllowed(activeQuiz)) {
    if (timerId) window.clearInterval(timerId);
    timerId = null;
    activeQuiz = null;
    quizSession = null;
    navigate('plus');
    showToast('Atlas Plus access expired before the quiz was completed. No quiz result or reward was recorded.', 'warning');
    return;
  }
  const earnedBefore = new Set(achievements().filter(item => item.earned).map(item => item.id));
  if (quizSession.kind === 'bank') {
    if (quizSession.unlimited) {
      recordEndlessAnswer();
      state.questionStats = quizSession.loopQuestionStats || state.questionStats;
      state.questionStatsLocal = quizSession.loopQuestionStatsLocal || state.questionStatsLocal;
    }
    quizSession.answers = quizSession.questions.map((question, index) => {
      const response = quizSession.responses[index] ?? null;
      return { question, response, correct: AtlasQuestionBank.gradeAnswer(question, response) };
    });
    if (!quizSession.unlimited) {
      state.questionStats = AtlasQuizEngine.recordQuestionStats(state.questionStats, quizSession.answers.map(answer => ({
        question: answer.question,
        response: answer.response,
        correct: answer.correct,
        answered: bankResponseComplete(answer.response)
      })));
      state.questionStatsLocal = AtlasQuizEngine.recordQuestionStats(state.questionStatsLocal, quizSession.answers.map(answer => ({
        question: answer.question,
        response: answer.response,
        correct: answer.correct,
        answered: bankResponseComplete(answer.response)
      })));
    }
  } else {
    const statsAnswers = quizSession.questions.map((question, index) => {
      const answer = quizSession.answers[index];
      const questionId = question.engagementId || `${activeQuiz.id}:${question.originalIndex ?? index}`;
      return {
        question: { ...question, id: questionId },
        response: answer?.selected ?? null,
        correct: Boolean(answer?.correct),
        answered: answer?.selected !== undefined && answer?.selected !== null
      };
    });
    state.questionStats = AtlasQuizEngine.recordQuestionStats(state.questionStats, statsAnswers);
    state.questionStatsLocal = AtlasQuizEngine.recordQuestionStats(state.questionStatsLocal, statsAnswers);
  }
  quizSession.finished = true;
  if (timerId) window.clearInterval(timerId);
  const correct = quizSession.answers.filter(answer => answer?.correct).length;
  const xp = 25 + correct * 10;
  quizSession.answers = quizSession.questions.map((question, index) => quizSession.answers[index] || { ...question, selected: null, correct: false });
  quizSession.xpEarned = xp;
  state.stats.xp += xp;
  state.stats.points += correct * 10;
  state.stats.quizzes += 1;
  state.stats.correct += correct;
  const now = new Date();
  const today = todayKey();
  if (!state.stats.activeDates.includes(today)) {
    state.stats.activeDates.push(today);
  }
  if (!cloudSession?.user || !cloudSyncReady) {
    const streak = AtlasStreaks.calculateStreaks(state.stats.activeDates, now, state.streakFreezeWeeks);
    state.stats.streak = streak.current;
    if (streak.freezeApplied) {
      state.streakFreezeWeeks.push(AtlasStreaks.weekKey(today));
      if (!state.stats.activeDates.includes(streak.freezeDate)) state.stats.activeDates.push(streak.freezeDate);
      state.stats.activeDates.sort();
      showToast('A streak freeze protected your progress today. You have one free freeze each week.', 'success');
    }
  } else {
    state.stats.streak = Number(state.engagementSummary?.current) || 0;
  }
  state.stats.lastActiveDate = today;
  state.stats.activeDates = state.stats.activeDates.slice(-60);
  for (const answer of quizSession.answers) {
    const question = answer.question || answer;
    const questionId = question.id || question.engagementId;
    const response = answer.response !== undefined ? answer.response : answer.selected;
    const answered = answer.response !== undefined ? bankResponseComplete(response) : response !== undefined && response !== null;
    if (!questionId || !answered) continue;
    const previous = state.reviewSchedule[questionId] || {};
    const schedule = AtlasReviewScheduler.scheduleReview(
      previous.correct_streak ?? previous.correctStreak ?? 0,
      Boolean(answer.correct),
      now
    );
    state.reviewSchedule[questionId] = {
      correct_streak: schedule.correctStreak,
      interval_days: schedule.intervalDays,
      last_answered_at: now.toISOString(),
      next_review_at: schedule.nextReviewAt
    };
  }
  const historyEntry = {
    quizId: activeQuiz.id, title: activeQuiz.title, category: activeQuiz.category, correct,
    total: quizSession.questions.length, xp, premiumQuiz: Boolean(activeQuiz.premium), date: now.toISOString(),
    durationSeconds: Number.isFinite(quizSession.startedAt) ? Math.max(0, Math.round((Date.now() - quizSession.startedAt) / 1000)) : null,
    attemptId: quizSession.clientAttemptId || createQuizAttemptId(),
    answeredCount: quizSession.answers.filter(answer =>
      answer?.response !== undefined
        ? bankResponseComplete(answer.response)
        : answer?.selected !== undefined && answer?.selected !== null
    ).length,
    quizAnswers: !quizSession.dailyChallenge && quizzes.some(quiz => quiz.id === activeQuiz.id)
      ? (() => {
          const answers = Array.from({ length: activeQuiz.questions.length }, () => null);
          quizSession.questions.forEach((question, index) => {
            answers[question.originalIndex] = quizSession.answers[index]?.selected ?? null;
          });
          return answers;
        })()
      : undefined,
    verified: false
  };
  if (quizSession.kind === 'bank') {
    const attempt = {
      id: historyEntry.attemptId,
      title: activeQuiz.title, mode: quizSession.mode, completedAt: now.toISOString(),
      metadata: activeQuiz.metadata, questions: quizSession.questions,
      answers: quizSession.answers.map(({ response, correct: isCorrect }) => ({ response, correct: isCorrect }))
    };
    state.quizAttempts.unshift(attempt);
    state.quizAttempts = state.quizAttempts.slice(0, 50);
    historyEntry.attemptId = attempt.id;
    quizSession.savedAttemptId = attempt.id;
    recordTopicCompletions(activeQuiz, quizSession.questions, quizSession.answers, now.toISOString());
    for (const answer of quizSession.answers) {
      const question = answer.question;
      const metadata = activeQuiz.metadata;
      const context = `${metadata.countryId}|${metadata.curriculumId}|${metadata.educationLevelId}|${metadata.gradeId}|${question.subjectId}`;
      const subjectKey = `${context}|*`;
      const topicKey = `${context}|${question.topicId}`;
      const entry = { difficulty: question.difficulty, correct: answer.correct, answered: bankResponseComplete(answer.response), date: now.toISOString() };
      for (const key of [subjectKey, topicKey]) {
        state.topicPerformance[key] = [...(state.topicPerformance[key] || []), entry].slice(-20);
      }
    }
  }
  if (quizSession.dailyChallenge) {
    state.dailyChallengeAttempts.push({
      date: quizSession.challengeDate,
      score: correct,
      total: quizSession.questions.length,
      completedAt: now.toISOString(),
      verified: false
    });
    state.dailyChallengeAttempts = state.dailyChallengeAttempts.slice(-100);
  }
  state.history.unshift(historyEntry);
  state.history = state.history.slice(0, 100);
  if (!cloudSession?.user || !cloudSyncReady) ensureLocalBadges();
  if (quizSession.dailyChallenge || (quizzes.some(quiz => quiz.id === activeQuiz.id) && !activeQuiz.premium)) {
    const answers = quizSession.dailyChallenge
      ? quizSession.questions.map((question, index) => quizSession.answers[index]?.selected ?? null)
      : historyEntry.quizAnswers;
    state.pendingValidatedAttempts.push({
      clientId: historyEntry.attemptId,
      quizId: activeQuiz.id,
      dailyChallenge: Boolean(quizSession.dailyChallenge),
      challengeDate: quizSession.challengeDate || today,
      answers,
      durationSeconds: historyEntry.durationSeconds
    });
    state.pendingValidatedAttempts = [...new Map(state.pendingValidatedAttempts.map(item => [item.clientId, item])).values()].slice(-100);
  }
  const challengeRewards = [];
  if (completedInCurrentWeek() >= 3) challengeRewards.push({ id: `weekly-${todayKey(startOfWeek())}`, xp: 50 });
  if (completedInCurrentMonth() >= 10) challengeRewards.push({ id: `monthly-${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`, xp: 150 });
  if (activeQuiz.premium) {
    premiumChallenges().filter(challenge => challenge.progress >= challenge.target)
      .forEach(challenge => challengeRewards.push({ id: challenge.id, xp: challenge.xp }));
  }
  let bonusXp = 0;
  for (const challenge of challengeRewards) {
    if (state.stats.completedChallenges.includes(challenge.id)) continue;
    state.stats.completedChallenges.push(challenge.id);
    bonusXp += challenge.xp;
  }
  if (bonusXp) {
    quizSession.xpEarned += bonusXp;
    state.stats.xp += bonusXp;
    historyEntry.xp += bonusXp;
  }
  persist();
  navigate('quiz');
  if (cloudSession?.user && cloudSyncReady) void verifyPendingAttempts();
  if (bonusXp) showToast(`Challenge complete! You earned ${xp + bonusXp} XP, including a ${bonusXp} XP bonus.`, 'success');
  else {
    const newlyEarned = achievements().filter(item => item.earned && !earnedBefore.has(item.id));
    if (newlyEarned.length && state.settings.automationBadges !== false) showToast(`Achievement unlocked: ${newlyEarned.map(item => item.name).join(', ')}!`, 'success');
    else showToast(`Quiz complete — ${xp} XP added to your progress.`, 'success');
  }
}

function rewardsPage() {
  const level = levelInfo();
  const weekCount = completedInCurrentWeek();
  const monthCount = completedInCurrentMonth();
  const weeklyDone = weekCount >= 3;
  const monthlyDone = monthCount >= 10;
  const achievementItems = achievements();
  return `${pageHeading('SMALL STEPS. REAL PROGRESS.', 'Your rewards', 'Every badge and XP point comes from a quiz you completed.')}
    <section class="rewards-hero"><div class="level-card"><div class="level-top"><div><div class="eyebrow" style="color:var(--smoke-300)">YOUR CURRENT LEVEL</div><div class="level-number">Level ${level.level}</div></div><span class="level-badge">✦</span></div><h3>Curious Explorer</h3><p>${level.next - level.current} XP to your next level</p><div class="xp-track"><span style="width:${level.current / level.next * 100}%"></span></div><div class="xp-label"><span>${level.current} XP</span><span>${level.next} XP</span></div></div>
      <div class="challenge-panel"><h3>This week, this month</h3><p>Choose a little challenge and make learning part of your rhythm.</p>
        <div class="challenge-item"><span class="challenge-icon">📅</span><div class="challenge-copy"><strong>Weekly Wonder</strong><span>${weeklyDone ? 'Completed this week!' : `${Math.min(weekCount, 3)} of 3 quizzes this week`}</span></div><span class="challenge-reward">${weeklyDone ? '✓ Done' : `+${3 - Math.min(weekCount, 3)} to go`}</span></div>
        <div class="challenge-item"><span class="challenge-icon">🌙</span><div class="challenge-copy"><strong>Monthly Explorer</strong><span>${monthlyDone ? 'Completed this month!' : `${Math.min(monthCount, 10)} of 10 quizzes this month`}</span></div><span class="challenge-reward">${monthlyDone ? '✓ Done' : `+${10 - Math.min(monthCount, 10)} to go`}</span></div>
      </div>
    </section>
    <div class="section-heading" style="margin-top:24px"><div><h2>Your achievement collection</h2><p>${achievementItems.filter(item => item.earned).length ? `${achievementItems.filter(item => item.earned).length} earned` : 'Every badge starts with a small, meaningful step.'}${cloudSession?.user && cloudSyncReady ? ' Earned from server-validated quiz activity.' : ' Guest badges stay on this device.'}</p></div></div>
    <div class="badge-grid">${achievementItems.map(item => `<article class="badge-card ${item.earned ? '' : 'locked'} ${item.premium ? 'premium-achievement' : ''}"><span class="badge-icon" aria-hidden="true">${item.earned ? item.icon : '🔒'}</span><strong>${escapeHTML(item.name)}${item.premium ? ' · Plus' : ''}</strong><p>${item.earned ? item.description : `Locked · ${item.description}`}</p>${item.earnedAt ? `<small class="achievement-date">Earned ${formatDate(item.earnedAt)}</small>` : ''}</article>`).join('')}</div>
    <div class="demo-warning" style="margin-top:17px">Badges and challenge XP are earned through completed quiz activity. Atlas Plus badges require verified Atlas Plus results; demo membership does not grant them.</div>`;
}

const demoPlayers = [
  { name: 'Jordan Lee', weekly: 450, monthly: 1680, global: 4820, badges: 8, category: 'code' },
  { name: 'Sam Rivera', weekly: 390, monthly: 1400, global: 4250, badges: 7, category: 'science' },
  { name: 'Taylor Chen', weekly: 320, monthly: 1270, global: 3990, badges: 6, category: 'math' },
  { name: 'Morgan Patel', weekly: 280, monthly: 1090, global: 3410, badges: 6, category: 'history' },
  { name: 'Casey Brooks', weekly: 220, monthly: 860, global: 2940, badges: 5, category: 'code' },
  { name: 'Avery Kim', weekly: 180, monthly: 720, global: 2380, badges: 4, category: 'science' },
  { name: 'Riley James', weekly: 150, monthly: 560, global: 2050, badges: 4, category: 'math' }
];
function leaderboardPage() {
  const periodKey = leaderboardPeriod === 'weekly' ? 'weekly' : leaderboardPeriod === 'monthly' ? 'monthly' : 'global';
  const allPlayers = [...demoPlayers];
  if (state.stats.xp > 0) allPlayers.push({ name: state.profile.name, weekly: totalXpForPeriod('weekly'), monthly: totalXpForPeriod('monthly'), global: state.stats.xp, badges: achievements().filter(item => item.earned).length, category: null, isYou: true });
  let players = allPlayers.filter(player => leaderboardCategory === 'all' || player.category === leaderboardCategory || player.isYou);
  players.sort((left, right) => right[periodKey] - left[periodKey]);
  const userIndex = players.findIndex(player => player.isYou);
  return `${pageHeading('A LITTLE FRIENDLY MOTIVATION', 'Leaderboard', 'Compare learning progress — no contact details are shown.', `<div class="leaderboard-tabs" role="tablist" aria-label="Leaderboard period">${[['weekly','This week'],['monthly','This month'],['global','All time']].map(([key,label]) => `<button type="button" role="tab" aria-selected="${leaderboardPeriod === key}" class="${leaderboardPeriod === key ? 'active' : ''}" data-leader-period="${key}">${label}</button>`).join('')}</div>`)}
    <div class="filter-bar"><span style="color:var(--muted);font-size:.76rem">Topic:</span><select id="leaderboard-category" aria-label="Filter leaderboard by category" class="filter-chip"><option value="all">All categories</option>${categories.map(category => `<option value="${category.id}" ${leaderboardCategory === category.id ? 'selected' : ''}>${category.name}</option>`).join('')}</select></div>
    ${userIndex >= 0 ? `<div class="your-rank-note">You’re at <strong>#${userIndex + 1}</strong> on this ${leaderboardPeriod === 'global' ? 'all-time' : leaderboardPeriod} board with <strong>${players[userIndex][periodKey]} XP</strong>. Demo names and scores are sample data.</div>` : '<div class="your-rank-note">Complete your first quiz to see your personal score here. Sample entries are for demonstration only.</div>'}
    <section class="leaderboard-panel" aria-label="Leaderboard rankings"><div class="leaderboard-header"><span>RANK</span><span>LEARNER</span><span>XP</span><span>BADGES</span></div>
    ${players.map((player, index) => `<div class="leaderboard-row"><span class="rank-number ${index < 3 ? `top-${index + 1}` : ''}">${index === 0 ? '♛' : `#${index + 1}`}</span><div class="rank-user"><span class="rank-avatar">${escapeHTML(initials(player.name))}</span><div><strong>${escapeHTML(player.name)}${player.isYou ? ' (you)' : ''}</strong><small>${player.isYou ? 'Your demo profile' : `${categoryFor(player.category)?.name || 'Curious learner'} · Demo sample`}</small></div></div><span class="rank-xp">${player[periodKey].toLocaleString()}</span><span class="rank-badges">✦ ${player.badges}</span></div>`).join('')}
    </section><p class="leaderboard-disclaimer">Sample learner names and scores are fictional demonstration entries; they are not live global rankings. A real shared leaderboard requires backend accounts and consent.</p>`;
}

function quizAttemptsMarkup() {
  if (!state.quizAttempts.length) return '<div class="recent-empty">Custom quiz reviews will appear here after you complete a session.</div>';
  return `<div class="saved-attempt-list">${state.quizAttempts.slice(0, 10).map(attempt => {
    const correct = attempt.answers.filter(answer => answer.correct).length;
    return `<article class="saved-attempt-row"><div><strong>${escapeHTML(attempt.title)}</strong><span>${formatDate(attempt.completedAt)} · ${correct}/${attempt.questions.length} correct · ${escapeHTML(attempt.mode)}</span></div><button type="button" class="secondary-button" data-open-attempt="${escapeHTML(attempt.id)}">Review</button></article>`;
  }).join('')}</div>`;
}
function openSavedAttempt(id) {
  const attempt = state.quizAttempts.find(item => item.id === id);
  if (!attempt) {
    showToast('That completed quiz review could not be found.', 'warning');
    return;
  }
  activeQuiz = {
    id: attempt.id, title: attempt.title, category: 'learning', premium: false, duration: 0,
    description: 'Saved completed quiz review', metadata: attempt.metadata
  };
  quizSession = {
    kind: 'bank', questions: attempt.questions, current: 0, selected: null,
    answers: attempt.questions.map((question, index) => ({
      question, response: attempt.answers[index]?.response ?? null, correct: Boolean(attempt.answers[index]?.correct)
    })),
    responses: attempt.answers.map(answer => answer.response ?? null),
    review: [], remaining: 0, finished: true, mode: attempt.mode, xpEarned: 0, savedAttemptId: attempt.id
  };
  navigate('quiz');
}
function profilePage() {
  const name = escapeHTML(state.profile.name);
  const email = escapeHTML(state.profile.email || '');
  const earned = achievements().filter(item => item.earned);
  const membershipLabel = membershipStatusLabel();
  const membership = membershipStatus();
  const connectedAccount = Boolean(cloudSession?.user);
  const syncStatus = cloudSyncReady ? 'Your progress is synced to your Atlas Learn account. A local cache is kept for offline use.' : 'Your guest progress is kept on this device until cloud sync is confirmed.';
  return `${pageHeading('YOUR LEARNING, YOUR WAY', 'My profile', connectedAccount ? 'Your profile and learning progress are connected to your account.' : 'A personal snapshot of your progress on this device.', '<button type="button" class="secondary-button" data-page="settings">Learning preferences</button>')}
    <section class="profile-hero"><div class="profile-avatar-large">${escapeHTML(initials(state.profile.name))}</div><div class="profile-info"><h2>${name}</h2><p>${email || 'No email added'} · ${connectedAccount ? 'Atlas Learn account' : 'Guest profile'}</p><span class="profile-tag ${membership.isActive ? 'premium-profile-tag' : ''}">${membership.isActive ? '♛' : '✦'} ${membershipLabel}</span></div><button type="button" class="secondary-button" data-page="premium">Manage membership</button><button type="button" class="secondary-button" data-scroll-edit>Edit profile</button></section>
    <section class="membership-management ${membership.isExpired ? 'expired' : ''}" aria-label="Membership details"><div><span class="eyebrow">${membership.isExpired ? 'PREVIOUS DEMO MEMBERSHIP EXPIRED' : 'CURRENT MEMBERSHIP'}</span><h2>${membership.isActive ? `Atlas Plus ${membership.plan === 'yearly' ? 'Yearly' : 'Monthly'}` : membership.isExpired ? `Free · Previous Atlas Plus ${membership.plan === 'yearly' ? 'Yearly' : 'Monthly'}` : 'Free membership'}</h2><p>${membership.isActive || membership.isExpired ? `Started ${formatMembershipDate(membership.startedAt)} · ${membership.isExpired ? 'Expired' : 'Access ends'} ${formatMembershipDate(membership.expiresAt)}` : `${freeQuizAttemptsUsed()} of ${membershipConfig.freeMonthlyQuizLimit} Free quiz starts used this month. Your learning progress stays saved if you change plans.`}</p></div><button type="button" class="${membership.isExpired ? 'primary-button premium-button' : 'secondary-button'}" data-page="premium">${membership.isActive ? 'Manage plan' : membership.isExpired ? 'Choose a plan again' : 'Compare plans'} ${icons.arrow}</button></section>
    <div class="profile-stats"><div class="profile-stat"><strong>${state.stats.quizzes}</strong><span>Quizzes completed</span></div><div class="profile-stat"><strong>${state.stats.points}</strong><span>Learning points</span></div><div class="profile-stat"><strong>${earned.length}</strong><span>Badges earned</span></div></div>
    ${connectedAccount ? `<section class="form-card account-sync-card" aria-label="Account synchronization"><h3>Account sync</h3><p>${escapeHTML(syncStatus)}</p>${cloudSyncReady ? '' : '<button type="button" class="secondary-button" data-retry-account-sync>Retry sync</button>'}<button type="button" class="danger-button" data-delete-my-data>Delete my Atlas Learn data</button></section>` : ''}
    <section class="form-card" id="profile-edit"><h3>Profile details</h3><p>${connectedAccount ? 'Your changes sync to your Supabase account.' : 'Guest profile details are saved on this device only.'}</p><form id="profile-form" data-profile-form><div class="form-grid"><div class="field"><label for="profile-name">Display name</label><input id="profile-name" name="name" value="${name}" maxlength="40" required autocomplete="nickname"></div><div class="field"><label for="profile-email">Email (optional)</label><input id="profile-email" name="email" type="email" value="${email}" maxlength="120" autocomplete="email"></div></div><div class="form-actions"><button type="submit" class="primary-button">Save changes</button><span class="form-footnote">No password or authentication credentials are stored in Atlas Learn.</span></div></form></section>
    <section class="form-card" style="margin-top:15px"><div class="section-heading"><div><h3>Recent quiz activity</h3><p>Your recent sessions and earned experience.</p></div><button class="text-button" type="button" data-page="rewards">View rewards</button></div>${historyMarkup(8)}</section>
    <section class="form-card saved-attempts-card"><div class="section-heading"><div><h3>Completed custom quizzes</h3><p>Review saved answers, scores and explanations.</p></div><button class="text-button" type="button" data-page="quiz-builder">Create quiz</button></div>${quizAttemptsMarkup()}</section>
    <div class="danger-zone"><div><strong>${connectedAccount ? 'Sign out of Atlas Learn' : 'Continue as a guest learner'}</strong><span>${connectedAccount ? 'Your confirmed progress remains with your account.' : 'Guest progress stays on this device until you sign in and confirm a sync.'}</span></div><button type="button" class="danger-button" data-sign-out>${connectedAccount ? 'Sign out' : 'Continue as guest'}</button></div>`;
}
function analyticsPage() {
  const isPremium = hasActivePremiumMembership();
  const allRecords = analyticsRecords();
  const filters = isPremium ? analyticsFilters : { levelId: 'all', subjectId: 'all', topicId: 'all', range: 'all' };
  const records = isPremium ? filteredAnalyticsRecords(filters) : allRecords;
  const questionCount = records.reduce((sum, item) => sum + item.total, 0);
  const correctCount = records.reduce((sum, item) => sum + item.correct, 0);
  const average = questionCount ? Math.round(correctCount / questionCount * 100) : null;
  const totalTime = totalLearningSeconds(records);
  const trend = activityTrend(records);
  const hasTrend = trend.some(item => item.sessions);
  const trendMarkup = trend.map(day => {
    const height = day.score ?? 0;
    return `<div class="learning-trend-day" title="${day.key}: ${day.sessions ? `${day.score}% average across ${day.sessions} quiz${day.sessions === 1 ? '' : 'zes'}` : 'No quizzes recorded'}">
      <div class="learning-trend-bar-wrap"><span class="learning-trend-bar ${day.sessions ? '' : 'no-activity'}" style="height:${height}%"></span></div>
      <span>${day.label}</span>${day.sessions ? `<small>${day.score}%</small>` : '<small>—</small>'}
    </div>`;
  }).join('');
  const levelOptions = AtlasEducation.levels.map(level =>
    `<option value="${escapeHTML(level.id)}" ${filters.levelId === level.id ? 'selected' : ''}>${escapeHTML(level.name)}</option>`
  ).join('');
  const subjectOptions = [...new Map(analyticsRecords()
    .filter(item => filters.levelId === 'all' || item.levelId === filters.levelId)
    .map(item => [item.subjectId, { id: item.subjectId, name: item.subjectName }])).values()]
    .map(subject => `<option value="${escapeHTML(subject.id)}" ${filters.subjectId === subject.id ? 'selected' : ''}>${escapeHTML(subject.name)}</option>`).join('');
  const topicOptions = [...new Map(Object.keys(state.topicPerformance).map(key => {
    const [countryId, curriculumId, levelId, gradeId, subjectId, topicId] = key.split('|');
    const subject = educationCatalogSubjects().find(item => item.id === subjectId);
    const topic = subject?.topics.find(item => item.id === topicId);
    return topic ? [topicId, { id: topicId, name: topic.name, levelId, subjectId }] : null;
  }).filter(Boolean).filter(([, topic]) =>
    (filters.levelId === 'all' || topic.levelId === filters.levelId) &&
    (filters.subjectId === 'all' || topic.subjectId === filters.subjectId)
  )).values()].map(topic =>
    `<option value="${escapeHTML(topic.id)}" ${filters.topicId === topic.id ? 'selected' : ''}>${escapeHTML(topic.name)}</option>`
  ).join('');
  const subjectRows = analyticsSubjectRows(records);
  const topicRows = isPremium ? analyticsTopicRows(filters.range, filters) : [];
  const bestSubject = subjectRows.filter(item => item.total >= 5).sort((a, b) => b.score - a.score)[0];
  const focusSubject = subjectRows.filter(item => item.total >= 5).sort((a, b) => a.score - b.score)[0];
  const historyRows = records.slice(0, 20).map(entry => `<div class="analytics-history-row">
    <span class="analytics-history-date">${formatDate(entry.date)}</span>
    <div><strong>${escapeHTML(entry.title)}</strong><small>${escapeHTML(entry.subjectName)}${entry.topicName ? ` · ${escapeHTML(entry.topicName)}` : ''}</small></div>
    <span class="analytics-history-score">${entry.correct}/${entry.total}<small>${Math.round(entry.correct / entry.total * 100)}%</small></span>
  </div>`).join('');
  return `${pageHeading('YOUR PROGRESS, IN CONTEXT', 'Learning analytics', 'Understand your quiz results and use them to choose a helpful next step.', '<button type="button" class="secondary-button" data-page="home">Back to dashboard</button>')}
    <section class="analytics-summary-grid" aria-label="Analytics overview">
      <article><span>Average score</span><strong>${average === null ? '—' : `${average}%`}</strong><small>${questionCount ? `${questionCount} recorded answers` : 'No recorded quiz scores yet'}</small></article>
      <article><span>Quiz attempts</span><strong>${records.length}</strong><small>${isPremium ? `${filters.range === 'all' ? 'All recorded' : `Last ${filters.range} days`} sessions` : 'Recorded completed sessions'}</small></article>
      <article><span>Questions correct</span><strong>${questionCount ? `${correctCount}/${questionCount}` : '—'}</strong><small>${questionCount ? 'From saved quiz results' : 'Results appear after a quiz'}</small></article>
      <article><span>Learning time</span><strong>${totalTime ? formatLearningDuration(totalTime) : '—'}</strong><small>${totalTime ? 'Elapsed time in completed sessions' : 'Tracked from newly started sessions'}</small></article>
    </section>
    ${isPremium ? `<section class="analytics-filter-panel" aria-label="Filter learning analytics">
      <div><strong>Filter your report</strong><span>Filters are based on saved quiz activity.</span></div>
      <label><span>Education level</span><select data-analytics-filter="levelId"><option value="all">All levels</option>${levelOptions}</select></label>
      <label><span>Subject</span><select data-analytics-filter="subjectId"><option value="all">All subjects</option>${subjectOptions}</select></label>
      <label><span>Topic</span><select data-analytics-filter="topicId"><option value="all">All topics</option>${topicOptions}</select></label>
      <label><span>Date range</span><select data-analytics-filter="range">${[['7','Last 7 days'],['30','Last 30 days'],['90','Last 90 days'],['all','All recorded activity']].map(([value,label]) => `<option value="${value}" ${filters.range === value ? 'selected' : ''}>${label}</option>`).join('')}</select></label>
    </section>` : ''}
    <section class="analytics-main-grid">
      <article class="section-card analytics-trend-card"><div class="section-heading"><div><h2>Performance over time</h2><p>Average score by day · last seven days</p></div></div>
        ${hasTrend ? `<div class="learning-trend-chart analytics-chart" role="img" aria-label="Daily average quiz scores over the last seven days">${trendMarkup}</div>${records.length < 2 ? '<p class="analytics-footnote">One completed quiz is not enough to establish a performance trend yet.</p>' : ''}` : `<div class="analytics-empty"><strong>No quiz results in this period</strong><span>Complete a quiz to begin building your performance history.</span><button type="button" class="primary-button" data-page="explore">Explore free quizzes ${icons.arrow}</button></div>`}
      </article>
      <article class="section-card analytics-history-card"><div class="section-heading"><div><h2>Quiz attempt history</h2><p>Recent saved scores, newest first</p></div></div>
        ${historyRows ? `<div class="analytics-history-list">${historyRows}</div>` : '<div class="analytics-empty compact"><span>No quiz activity matches this filter.</span></div>'}
      </article>
    </section>
    ${isPremium ? `<section class="analytics-detail-grid">
      <article class="section-card"><div class="section-heading"><div><h2>Subject performance</h2><p>Scores from your recorded quizzes</p></div></div>
        ${subjectRows.length ? `<div class="analytics-subject-list" role="table" aria-label="Subject progress"><div class="analytics-subject-row" role="row"><strong role="columnheader">Subject</strong><strong role="columnheader">Accuracy</strong><strong role="columnheader">Progress</strong></div>${subjectRows.map(item => `<div class="analytics-subject-row" role="row"><div role="cell"><strong>${escapeHTML(item.name)}</strong><span>${item.attempts} quiz${item.attempts === 1 ? '' : 'zes'} · ${item.correct}/${item.total} correct</span></div><strong role="cell">${item.score}%</strong><div class="dashboard-progress-track" role="progressbar" aria-label="${escapeHTML(item.name)} performance" aria-valuenow="${item.score}" aria-valuemin="0" aria-valuemax="100"><span style="width:${item.score}%"></span></div></div>`).join('')}</div>` : '<div class="analytics-empty compact"><span>No subject scores are available for this filter.</span></div>'}
        ${bestSubject && subjectRows.filter(item => item.total >= 5).length > 1 ? `<div class="analytics-insights"><span>Strongest subject <strong>${escapeHTML(bestSubject.name)} · ${bestSubject.score}%</strong></span><span>Most to revisit <strong>${escapeHTML(focusSubject.name)} · ${focusSubject.score}%</strong></span></div>` : '<p class="analytics-footnote">Strongest and focus subjects appear after at least five recorded answers per subject.</p>'}
      </article>
      <article class="section-card"><div class="section-heading"><div><h2>Topic accuracy</h2><p>Correct answers from saved topic-level practice</p></div></div>
        ${topicRows.length ? `<div class="analytics-topic-list">${topicRows.slice(0, 10).map(item => `<div class="analytics-topic-row"><div><strong>${escapeHTML(item.topic)}</strong><span>${escapeHTML(item.subject)} · ${item.total} answered</span></div><strong>${item.score}%</strong></div>`).join('')}</div>` : '<div class="analytics-empty compact"><strong>No topic-level results yet</strong><span>Topic accuracy is recorded when you complete a Quiz Studio practice session.</span><button type="button" class="secondary-button" data-page="quiz-builder">Build a topic quiz</button></div>'}
      </article>
    </section>` : `<section class="analytics-premium-lock"><span class="analytics-lock-icon" aria-hidden="true">♛</span><div><div class="eyebrow">PREMIUM REPORTING</div><h2>See which subjects and topics need your attention.</h2><p>Your Free dashboard still includes quiz scores, activity history and learning progress. Premium adds filtered subject and topic reports.</p></div><button type="button" class="primary-button premium-button" data-membership-feature="advancedAnalytics">Explore Premium analytics ${icons.arrow}</button></section>`}
    <p class="analytics-data-note">Reports reflect quiz results stored in this browser. Curriculum topics appear after topic-based Quiz Studio sessions; no learning activity or score is inferred.</p>`;
}
function membershipStatusLabel() {
  const membership = membershipStatus();
  if (membership.isActive) return `Atlas Plus ${membership.plan === 'yearly' ? 'Yearly' : 'Monthly'} · Demo`;
  if (membership.isExpired) return `Free member · Atlas Plus ${membership.plan === 'yearly' ? 'Yearly' : 'Monthly'} expired`;
  return 'Free member';
}
function formatMembershipPrice(price) {
  return new Intl.NumberFormat(undefined, {
    style: 'currency', currency: membershipConfig.currency, maximumFractionDigits: 2
  }).format(price);
}

function settingsPage() {
  const signedIn = Boolean(cloudSession?.user && cloudSyncReady);
  const freezeUsed = signedIn
    ? Boolean(state.engagementSummary?.freeze_used_this_week)
    : state.streakFreezeWeeks.includes(AtlasStreaks.weekKey(todayKey()));
  const freezeStatus = signedIn && !state.engagementSummary
    ? 'Checking account activity…'
    : freezeUsed
      ? 'Used this week; it resets on Monday.'
      : 'Available; it applies automatically when needed.';
  return `${pageHeading('MAKE IT FEEL LIKE YOURS', 'Settings', cloudSyncReady ? 'Personalize your learning space. Changes sync to your account.' : 'Personalize your learning space. Guest changes save on this device.')}
    <div class="settings-layout">
      <form class="settings-card" id="settings-profile-form" data-profile-form data-settings-form>
        <div class="settings-card-head"><span class="settings-card-icon">${icons.profile}</span><div><h3>Profile</h3><p>${signedIn ? 'Your display name and email are attached to your Atlas Learn account.' : 'Personalize this guest profile on your device.'}</p></div></div>
        <div class="form-grid">
          <div class="field"><label for="settings-profile-name">Display name</label><input id="settings-profile-name" name="name" value="${escapeHTML(state.profile.name)}" maxlength="40" autocomplete="nickname" required></div>
          <div class="field"><label for="settings-profile-email">Email</label><input id="settings-profile-email" name="email" type="email" value="${escapeHTML(state.profile.email || '')}" maxlength="120" autocomplete="email"></div>
        </div>
        <div class="settings-form-actions settings-save-bar"><span class="unsaved-message" role="status" hidden data-unsaved-message>Unsaved changes</span><button type="submit" class="primary-button">Save changes</button></div>
      </form>
      ${educationPreferenceForm()}
      <section class="settings-card"><div class="settings-card-head"><span class="settings-card-icon">${icons.explore}</span><div><h3>Appearance</h3><p>Choose a comfortable look for every session.</p></div></div>
        <div class="setting-row"><div><label for="setting-theme"><strong>Color theme</strong></label><p>Follow your device, or choose a theme for Atlas Learn.</p></div><select id="setting-theme" aria-label="Color theme"><option value="system" ${state.settings.theme === 'system' ? 'selected' : ''}>Use device setting</option><option value="light" ${state.settings.theme === 'light' ? 'selected' : ''}>Light</option><option value="dark" ${state.settings.theme === 'dark' ? 'selected' : ''}>Dark</option></select></div>
        <div class="setting-row"><div><strong>Typeface</strong><p>System UI keeps the same familiar, fast-loading font across the app.</p></div><span class="setting-value">System UI</span></div>
        <div class="setting-row"><div><label for="setting-font-size"><strong>Interface text size</strong></label><p>Fine-tune text size to your preference.</p></div><div class="font-size-control"><input type="range" id="setting-font-size" min="14" max="18" value="${state.settings.fontSize}" aria-label="Interface text size"><span class="font-size-value" id="font-size-value">${state.settings.fontSize}px</span></div></div>
      </section>
      <section class="settings-card"><div class="settings-card-head"><span class="settings-card-icon">${icons.settings}</span><div><h3>Learning preferences</h3><p>Adjust helpful cues and motion in the interface.</p></div></div>
        <div class="setting-row"><div><strong>Learning reminders</strong><p>Preference only; no notifications are sent yet.</p></div><button class="switch" type="button" role="switch" aria-checked="${state.settings.notifications}" aria-label="Learning reminders" data-setting-toggle="notifications"></button></div>
         <div class="setting-row"><div><strong>Answer sound</strong><p>Play a subtle tone after you answer a question.</p></div><button class="switch" type="button" role="switch" aria-checked="${state.settings.sound}" aria-label="Answer sound" data-setting-toggle="sound"></button></div>
         <div class="setting-row"><div><strong>Spoken quiz feedback</strong><p>Use browser text-to-speech for short, encouraging answer feedback.</p></div><button class="switch" type="button" role="switch" aria-checked="${state.settings.voiceFeedback}" aria-label="Spoken quiz feedback" data-setting-toggle="voiceFeedback"></button></div>
         <div class="setting-row"><div><strong>Mute quiz feedback</strong><p>Silence both answer tones and spoken feedback.</p></div><button class="switch" type="button" role="switch" aria-checked="${state.settings.feedbackMuted}" aria-label="Mute quiz feedback" data-setting-toggle="feedbackMuted"></button></div>
        <div class="setting-row"><div><strong>Reduce animations</strong><p>Limit transitions and animation, including the welcome intro.</p></div><button class="switch" type="button" role="switch" aria-checked="${state.settings.reducedMotion}" aria-label="Reduce animations" data-setting-toggle="reducedMotion"></button></div>
      </section>
      <form class="settings-card engagement-settings-card" id="engagement-settings-form" data-settings-form>
        <div class="settings-card-head"><span class="settings-card-icon">${icons.target}</span><div><h3>Engagement and reminders</h3><p>Keep only the learning helpers you find useful. Push and email delivery are not active yet.</p></div></div>
        <div class="setting-row"><div><label for="setting-daily-goal"><strong>Daily question goal</strong></label><p>Choose a target between 5 and 50 questions.</p></div><input id="setting-daily-goal" name="dailyGoal" type="number" min="5" max="50" step="1" value="${AtlasGoals.normalizeGoal(state.settings.dailyGoal)}"></div>
        <div class="setting-row"><div><strong>Streak freeze</strong><p>One free freeze is available each week and is applied automatically.</p></div><span class="setting-value" aria-live="polite">${freezeStatus}</span></div>
        <div class="setting-row"><div><label for="setting-reminder-time"><strong>Reminder time</strong></label><p>Africa/Nairobi time. Reminders are off by default.</p></div><input id="setting-reminder-time" name="reminderTime" type="time" value="${escapeHTML(state.settings.reminderTime || '18:00')}"></div>
        <div class="setting-row"><div><label for="setting-quiet-start"><strong>Quiet hours begin</strong></label><p>Do not schedule reminders during these hours.</p></div><input id="setting-quiet-start" name="quietStart" type="time" value="${escapeHTML(state.settings.quietStart || '21:00')}"></div>
        <div class="setting-row"><div><label for="setting-quiet-end"><strong>Quiet hours end</strong></label><p>Your quiet window ends at this Nairobi time.</p></div><input id="setting-quiet-end" name="quietEnd" type="time" value="${escapeHTML(state.settings.quietEnd || '08:00')}"></div>
        <div class="setting-row"><div><strong>In-app reminders</strong><p>Show gentle reminders inside Atlas Learn.</p></div><button class="switch" type="button" role="switch" aria-checked="${state.settings.inAppNotifications !== false}" aria-label="In-app reminders" data-setting-toggle="inAppNotifications"></button></div>
        <div class="setting-row"><div><strong>Push notifications</strong><p>Prepared for a future release; no push is sent.</p></div><button class="switch" type="button" role="switch" aria-checked="${Boolean(state.settings.pushNotifications)}" aria-label="Push notifications" data-setting-toggle="pushNotifications"></button></div>
        <div class="setting-row"><div><strong>Email notifications</strong><p>Prepared for a future release; no email is sent.</p></div><button class="switch" type="button" role="switch" aria-checked="${Boolean(state.settings.emailNotifications)}" aria-label="Email notifications" data-setting-toggle="emailNotifications"></button></div>
        <div class="engagement-toggle-list" aria-label="Personalize dashboard automations">
          ${[
            ['automationContinue', 'Continue learning card'],
            ['automationGoal', 'Daily goal card'],
            ['automationStreak', 'Streak and freeze card'],
            ['automationChallenge', 'Daily challenge card'],
            ['automationReview', 'Smart review card'],
            ['automationRecommendation', 'Quiz recommendations'],
            ['automationWeekly', 'Weekly summary'],
            ['automationExam', 'Exam planner card'],
            ['automationBadges', 'Badge unlock messages', 'Show a friendly message when you earn a badge.']
          ].map(([key, label, description]) => `<div class="setting-row"><div><strong>${label}</strong><p>${description || 'Show this learning helper on the Home dashboard.'}</p></div><button class="switch" type="button" role="switch" aria-checked="${state.settings[key] !== false}" aria-label="${label}" data-setting-toggle="${key}"></button></div>`).join('')}
        </div>
        <div class="settings-form-actions settings-save-bar"><span class="unsaved-message" role="status" hidden data-unsaved-message>Unsaved changes</span><button type="submit" class="primary-button">Save changes</button></div>
      </form>
      <form class="settings-card exam-settings-card" id="exam-plan-form" data-settings-form>
        <div class="settings-card-head"><span class="settings-card-icon">${icons.clock}</span><div><h3>Exam planner</h3><p>Set an exam date and subject for a practical daily pace.</p></div></div>
        <div class="form-grid">
          <div class="field"><label for="exam-subject">Subject</label><input id="exam-subject" name="subject" maxlength="120" value="${escapeHTML(state.examPlan?.subject || '')}" placeholder="For example, Biology"></div>
          <div class="field"><label for="exam-date">Exam date</label><input id="exam-date" name="examDate" type="date" min="${todayKey()}" value="${escapeHTML(state.examPlan?.examDate || '')}"></div>
          <div class="field"><label for="exam-target">Questions to prepare</label><input id="exam-target" name="targetQuestions" type="number" min="5" max="2000" step="5" value="${Math.max(5, Number(state.examPlan?.targetQuestions) || 100)}"></div>
          <div class="field"><label for="exam-daily-target">Daily question target</label><input id="exam-daily-target" name="dailyTarget" type="number" min="5" max="50" value="${AtlasGoals.normalizeGoal(state.examPlan?.dailyTarget || state.settings.dailyGoal)}"></div>
        </div>
        <div class="settings-form-actions settings-save-bar"><span class="unsaved-message" role="status" hidden data-unsaved-message>Unsaved changes</span><button type="submit" class="primary-button">Save changes</button>${state.examPlan ? '<button type="button" class="text-button" data-clear-exam-plan>Remove exam plan</button>' : ''}</div>
      </form>
      <section class="settings-card account-tools-card">
        <div class="settings-card-head"><span class="settings-card-icon">${icons.profile}</span><div><h3>Account and data</h3><p>Export a copy or manage saved learning data.</p></div></div>
        <div class="settings-form-actions"><button type="button" class="secondary-button" data-export-my-data>Export my data</button>${cloudSession?.user ? '<button type="button" class="danger-button" data-delete-my-data>Delete my data</button><button type="button" class="text-button" data-sign-out>Sign out</button>' : '<button type="button" class="danger-button" data-delete-my-data>Delete local learning data</button><button type="button" class="text-button" data-sign-out>Continue as guest</button>'}</div>
      </section>
      ${cloudSession?.user ? `<div class="demo-warning">${cloudSyncReady ? 'Signed-in progress syncs to your Supabase account. This browser also keeps an offline cache.' : 'Your account is signed in, but progress sync is waiting for confirmation. Your guest copy has not been removed.'}</div>` : '<div class="demo-warning">Guest mode: settings and quiz activity are stored on this device. Sign in to sync your progress. Never enter a password unless secure account mode is available.</div>'}
    </div>`;
}

function authPage() {
  const cloudAuth = window.AtlasCloud?.isConfigured?.();
  const showNameField = !cloudAuth || authMode === 'signup';
  return `${pageHeading('A FRESH PAGE, A FRESH START', cloudAuth ? (authMode === 'signup' ? 'Create your account' : 'Sign in to Atlas Learn') : 'Your learning profile', cloudAuth ? 'Sign in to sync your quiz history, learning progress, and profile across devices.' : 'Save a display name for this browser and make the experience yours.')}
    <section class="sign-in-panel"><div class="demo-warning" style="margin-bottom:18px"><strong>${cloudAuth ? 'Secure account mode.' : 'Guest mode.'}</strong> ${cloudAuth ? 'Supabase handles your password; Atlas Learn never stores it.' : 'No secure authentication service is configured. Do not enter a password or sensitive information.'}</div>
    <h2>${cloudAuth ? (authMode === 'signup' ? 'Create your Atlas Learn account' : 'Welcome back, learner') : (authMode === 'signup' ? 'Set up your guest profile' : 'Welcome back, learner')}</h2><p>${cloudAuth ? (authMode === 'signup' ? 'Register with a display name and email to sync your learning journey.' : 'Sign in to sync saved quizzes and progress. Your guest progress will remain on this device until the sync is confirmed.') : 'This creates a local display profile only. Sign in when you want to sync progress across devices.'}</p>
    <form id="demo-profile-form">
      ${showNameField ? `<div class="field"><label for="demo-name">Display name</label><input id="demo-name" name="name" maxlength="40" autocomplete="nickname" value="${escapeHTML(state.profile.name && state.profile.name !== 'Guest learner' ? state.profile.name : '')}" required placeholder="What should we call you?"></div>` : ''}
      <div class="field"><label for="demo-email">Email ${cloudAuth ? '' : '(optional)'}</label><input id="demo-email" name="email" type="email" maxlength="120" autocomplete="email" value="${escapeHTML(state.profile.email || '')}" ${cloudAuth ? 'required' : ''} placeholder="you@example.com"></div>
      ${cloudAuth ? `<div class="field"><label for="demo-password">Password</label><input id="demo-password" name="password" type="password" minlength="8" autocomplete="${authMode === 'signup' ? 'new-password' : 'current-password'}" required placeholder="At least 8 characters"></div>` : ''}
      <button type="submit" class="primary-button">${cloudAuth ? (authMode === 'signup' ? 'Create secure account' : 'Sign in securely') : (authMode === 'signup' ? 'Create local demo profile' : 'Continue in demo mode')} ${icons.arrow}</button></form>
    ${cloudAuth ? `<div class="auth-divider"><span>or</span></div><button type="button" class="secondary-button auth-provider-button" data-magic-link>Send me a magic link</button><button type="button" class="secondary-button auth-provider-button" data-google-signin>Continue with Google</button><button type="button" class="secondary-button auth-provider-button" data-github-signin>Continue with GitHub</button>` : ''}
    <div class="auth-switch">${authMode === 'signup' ? 'Already have an account?' : 'New to Atlas Learn?'} <button type="button" data-auth-switch>${authMode === 'signup' ? 'Sign in' : 'Create an account'}</button></div>
    <div class="auth-switch"><button type="button" data-forgot-password>Forgot password?</button> ${cloudAuth ? 'We will email a secure reset link.' : 'Password recovery requires a secure account provider.'}</div>
    <div class="auth-switch"><button type="button" data-page="home">Continue as guest</button></div></section>`;
}

const pageLabels = { home: 'Home', learn: 'Learn by level', 'explore-subjects': 'Explore Subjects', explore: 'Quizzes', search: 'Search', topic: 'Study topic', 'ai-chat': 'AI Tutor', analytics: 'My Progress', rewards: 'Achievements', certificates: 'Certificates', premium: 'Premium', settings: 'Settings', help: 'Help & Support', categories: 'Categories', 'quiz-builder': 'Quiz studio', plus: 'Atlas Plus', leaderboard: 'Leaderboard', profile: 'My profile', auth: 'Demo profile', quiz: 'Quiz session', verify: 'Certificate verification' };
function navigate(page) {
  if (activePage === 'settings' && page !== 'settings' &&
      document.querySelector('[data-settings-form].is-dirty') &&
      !window.confirm('You have unsaved changes. Leave settings without saving?')) return;
  if (timerId && page !== 'quiz') window.clearInterval(timerId);
  if (page !== 'quiz' && typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
  if (activePage === 'premium' && page !== 'premium') membershipReturnPage = null;
  if (page === 'settings' && activePage !== 'settings') educationSettingsDraft = null;
  activePage = page;
  if (location.hash !== `#${page}`) history.replaceState(null, '', `#${page}`);
  render();
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('mobile-scrim').classList.remove('visible');
  document.getElementById('mobile-menu').setAttribute('aria-expanded', 'false');
  if (page === 'quiz' && quizSession && !quizSession.finished && quizSession.timerEnabled) startTimer();
  if (!reducedMotionQuery.matches && document.activeElement?.closest?.('.sidebar')) main.focus({ preventScroll: true });
}
function prefersReducedMotion() {
  return state.settings.reducedMotion || reducedMotionQuery.matches;
}
function welcomeIntroMarkup() {
  let context = null;
  let key = '';
  if (activePage === 'learn' && educationStage === 'subject') {
    context = educationSelectedItem();
    key = `learn-subject:${educationPreferences().levelId}:${context?.id || ''}`;
  } else if (activePage === 'learn' && educationStage === 'topic') {
    context = educationSelectedItem()?.topics.find(topic => topic.id === educationPreferences().topicId);
    key = `learn-topic:${educationPreferences().topicId}`;
  } else if (activePage === 'explore-subjects' && activeSubjectId) {
    context = SubjectCatalogue.getSubject(activeSubjectId);
    key = `catalogue-subject:${activeSubjectId}`;
  } else if (activePage === 'topic') {
    context = SubjectCatalogue.getTopic(activeTopicId);
    key = `catalogue-topic:${activeTopicId}`;
  }
  if (!context || !key) {
    activeWelcomeKey = '';
    return '';
  }
  const alreadySeen = welcomeSeenPages.has(key);
  if (alreadySeen && activeWelcomeKey !== key) {
    activeWelcomeKey = '';
    return '';
  }
  welcomeSeenPages.add(key);
  activeWelcomeKey = key;
  const examDate = state.examPlan?.examDate ? new Date(`${state.examPlan.examDate}T00:00:00`) : null;
  const examDays = examDate && Number.isFinite(examDate.getTime())
    ? Math.max(0, Math.ceil((examDate.getTime() - new Date().setHours(0, 0, 0, 0)) / 86400000))
    : null;
  const message = AtlasWelcomeMessages.welcomeMessage({
    name: state.profile.name,
    subject: context.name,
    streak: state.engagementSummary?.currentStreak || state.stats.streak,
    goalTarget: state.settings.dailyGoal,
    examDays
  });
  const streak = Math.max(0, Number(state.engagementSummary?.currentStreak || state.stats.streak) || 0);
  const goal = Math.max(1, Number(state.settings.dailyGoal) || 10);
  return `<section class="welcome-intro" data-welcome-intro data-welcome-complete="${alreadySeen}" data-message="${escapeHTML(message)}" tabindex="0" aria-label="Welcome message">
    <span class="welcome-shape welcome-shape-one" aria-hidden="true"></span><span class="welcome-shape welcome-shape-two" aria-hidden="true"></span><span class="welcome-shape welcome-shape-three" aria-hidden="true"></span>
    <div class="welcome-intro-copy"><span class="eyebrow">YOUR LEARNING SPACE</span><p class="welcome-typed" data-welcome-typed aria-hidden="true"></p><span class="sr-only">${escapeHTML(message)}</span></div>
    <div class="welcome-intro-stats"><span><strong>${streak ? `${streak} day${streak === 1 ? '' : 's'}` : 'Start today'}</strong><small>streak</small></span><span><strong>${goal} questions</strong><small>daily goal</small></span></div>
    <button type="button" class="welcome-skip" data-welcome-skip aria-label="Skip welcome animation">Skip</button>
  </section>`;
}
function animateDashboardSystemIntro() {
  const section = document.querySelector('.dashboard-system-intro');
  if (!section || section.dataset.played === 'true') return;
  section.dataset.played = 'true';
  const reducedMotion = prefersReducedMotion();
  const lines = [...section.querySelectorAll('[data-system-line]')];
  const welcome = section.querySelector('[data-system-welcome]');
  const tagline = section.querySelector('[data-system-tagline]');
  const sleep = ms => new Promise(resolve => window.setTimeout(resolve, ms));

  if (reducedMotion) {
    lines.forEach(line => { line.textContent = line.dataset.text || ''; });
    section.classList.add('system-intro-complete');
    return;
  }

  (async () => {
    for (const line of lines) {
      const message = line.dataset.text || '';
      line.textContent = '';
      for (let i = 0; i < message.length; i += 1) {
        if (!section.isConnected) return;
        line.textContent += message[i];
        await sleep(13);
      }
      await sleep(110);
    }
    if (!section.isConnected) return;
    section.classList.add('system-intro-complete');
    if (welcome) welcome.classList.add('is-visible');
    if (tagline) tagline.classList.add('is-visible');
  })();
}

function animateWelcomeIntro() {
  const element = document.querySelector('[data-welcome-intro]');
  if (!element) return;
  const typed = element.querySelector('[data-welcome-typed]');
  const message = element.dataset.message || '';
  if (element.dataset.welcomeComplete === 'true') {
    typed.textContent = message;
    element.classList.add('complete');
    return;
  }
  let position = 0;
  let timer = null;
  const finish = () => {
    if (timer) window.clearInterval(timer);
    typed.textContent = message;
    element.classList.add('complete');
    element.removeEventListener('click', finish);
    element.removeEventListener('keydown', handleKey);
  };
  const handleKey = event => {
    if (event.key === 'Escape' || event.key === 'Enter') {
      event.preventDefault();
      finish();
    }
  };
  element.addEventListener('click', finish);
  element.addEventListener('keydown', handleKey);
  if (prefersReducedMotion()) {
    finish();
    return;
  }
  timer = window.setInterval(() => {
    if (!element.isConnected) {
      finish();
      return;
    }
    position = Math.min(message.length, position + 2);
    typed.textContent = message.slice(0, position);
    if (position === message.length) finish();
  }, 24);
}
function applyPreferences() {
  const darkTheme = state.settings.theme === 'dark' ||
    (state.settings.theme === 'system' && systemThemeQuery.matches);
  const reduceMotion = prefersReducedMotion();
  document.documentElement.classList.toggle('theme-dark', darkTheme);
  document.documentElement.classList.toggle('theme-light', !darkTheme);
  document.documentElement.style.setProperty('--base-size', `${state.settings.fontSize}px`);
  document.documentElement.style.scrollBehavior = reduceMotion ? 'auto' : 'smooth';
  document.documentElement.classList.toggle('reduce-motion', reduceMotion);
  const themeColor = document.querySelector('meta[name="theme-color"]');
  if (themeColor) themeColor.content = darkTheme ? '#0B0B0D' : '#F4F4F5';
}
function render() {
  applyPreferences();
  renderNav();
  renderUser();
  document.getElementById('current-page-label').textContent = pageLabels[activePage] || 'Home';
  const page = {
    home: dashboardPage, explore: explorePage, categories: categoriesPage, learn: educationPage, 'quiz-builder': quizBuilderPage, analytics: analyticsPage, premium: premiumPage, plus: plusDashboardPage,
    rewards: rewardsPage, leaderboard: leaderboardPage, profile: profilePage, settings: settingsPage,
    auth: authPage, quiz: quizPage, verify: verifyCertificatePage, 'explore-subjects': exploreSubjectsPage, search: searchPage, topic: topicPage, 'ai-chat': aiChatPage, certificates: certificatesPage, help: helpPage
  }[activePage] || dashboardPage;
  const content = page();
  const welcome = welcomeIntroMarkup();
  main.innerHTML = `${welcome}${content}`;
  if (welcome) animateWelcomeIntro();
  if (activePage === 'home') animateDashboardSystemIntro();
  document.getElementById('globe-dots')?.insertAdjacentHTML('beforeend', globeDots());
  bindPageInteractions();
  if (activePage === 'learn' && ['subject', 'topic'].includes(educationStage)) {
    const selected = educationSelectedItem();
    if (selected) loadEducationQuestionData(selected);
  }
  if (activePage === 'ai-chat' && !aiCloudConversationsLoaded && !aiCloudLoading) loadAIConversations();
  if (activePage === 'ai-chat' && (aiConversation.length || aiPending)) {
    const messages = document.getElementById('ai-chat-messages');
    if (messages) messages.scrollTop = messages.scrollHeight;
  }
  document.title = `${pageLabels[activePage] || 'Home'} · Atlas Learn`;
  scheduleMembershipExpiry();
}

function downloadDataFile(filename, data) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
async function exportLearningData() {
  let exported = { source: 'local', exportedAt: new Date().toISOString(), learning: structuredClone(state) };
  if (cloudSession?.user) {
    if (!cloudSyncReady) {
      showToast('Wait for account sync to finish before exporting your account data.', 'warning');
      return;
    }
    let response;
    try { response = await window.AtlasCloud.exportMyData(cloudSession.user.id); }
    catch (error) {
      showToast(error?.message || 'Your account data could not be exported. Check your connection and retry.', 'warning');
      return;
    }
    if (response?.error) {
      showToast(response.error.message || 'Your account data could not be exported.', 'warning');
      return;
    }
    exported = {
      source: 'supabase-account',
      exportedAt: new Date().toISOString(),
      account: response.data,
      localOfflineCache: structuredClone(state)
    };
  }
  try {
    downloadDataFile(`atlas-learn-data-${todayKey()}.json`, exported);
    showToast('Your learning data export has been prepared.', 'success');
  } catch (error) {
    console.error('Atlas Learn could not prepare the data export.', error);
    showToast('Your data export could not be prepared in this browser.', 'warning');
  }
}
async function saveExamPlanFromForm(form) {
  const values = new FormData(form);
  const subject = String(values.get('subject') || '').trim().slice(0, 120);
  const examDate = String(values.get('examDate') || '');
  const targetQuestions = Math.min(2000, Math.max(5, Math.round(Number(values.get('targetQuestions')) || 100)));
  const dailyTarget = AtlasGoals.normalizeGoal(values.get('dailyTarget'));
  if (!subject || !/^\d{4}-\d{2}-\d{2}$/.test(examDate) || examDate < todayKey()) {
    showToast('Enter a subject and an exam date today or later.', 'warning');
    return;
  }
  const previous = state.examPlan;
  state.examPlan = { subject, examDate, targetQuestions, dailyTarget, startsOn: previous?.startsOn || todayKey() };
  if (!persist()) {
    state.examPlan = previous;
    return;
  }
  if (cloudSession?.user && cloudSyncReady) {
    try {
      const response = await window.AtlasCloud.saveExamPlan(state.examPlan, cloudSession.user.id);
      if (response?.error) throw new Error(response.error.message || 'The exam plan could not be synced.');
    } catch (error) {
      showToast(`Your exam plan is saved on this device. Cloud sync failed: ${error.message}`, 'warning');
      render();
      return;
    }
  }
  render();
  showToast('Your exam plan is saved. Your daily pace will adjust if you fall behind.', 'success');
}
async function clearExamPlan() {
  if (!state.examPlan) return;
  const previous = state.examPlan;
  state.examPlan = null;
  if (!persist()) {
    state.examPlan = previous;
    return;
  }
  if (cloudSession?.user && cloudSyncReady) {
    try {
      const response = await window.AtlasCloud.saveExamPlan(null, cloudSession.user.id);
      if (response?.error) throw new Error(response.error.message || 'The exam plan could not be removed from your account.');
    } catch (error) {
      state.examPlan = previous;
      persist();
      showToast(error?.message || 'Your exam plan could not be removed.', 'warning');
      render();
      return;
    }
  }
  render();
  showToast('Your exam plan has been removed.', 'success');
}
async function saveEngagementSettings(form) {
  const values = new FormData(form);
  const dailyGoalInput = form.querySelector('[name="dailyGoal"]');
  const dailyGoal = Number(values.get('dailyGoal'));
  if (!Number.isInteger(dailyGoal) || dailyGoal < 5 || dailyGoal > 50) {
    dailyGoalInput?.focus();
    showToast('Choose a daily goal between 5 and 50 questions.', 'warning');
    return;
  }
  const previous = structuredClone(state.settings);
  state.settings.dailyGoal = dailyGoal;
  state.settings.reminderTime = String(values.get('reminderTime') || '18:00');
  state.settings.quietStart = String(values.get('quietStart') || '21:00');
  state.settings.quietEnd = String(values.get('quietEnd') || '08:00');
  if (!persist()) {
    state.settings = previous;
    return;
  }
  if (cloudSession?.user && cloudSyncReady) {
    form.setAttribute('aria-busy', 'true');
    try {
      const response = await window.AtlasCloud.saveEngagementPreferences(
        window.AtlasAccountSync.makeNotificationPreferences(state),
        cloudSession.user.id
      );
      if (response?.error) throw new Error(response.error.message || 'Your preferences could not be synced.');
    } catch (error) {
      form.removeAttribute('aria-busy');
      showToast(`Your settings are saved on this device. Cloud sync failed: ${error.message}`, 'warning');
      render();
      return;
    }
    form.removeAttribute('aria-busy');
  }
  render();
  showToast('Your engagement settings are saved.', 'success');
}

function plusDashboardPage() {
  const membership = membershipStatus();
  const premiumQuizzes = quizzes.filter(quiz => quiz.premium);
  const plusHistory = premiumQuizHistory();
  const plusXp = plusHistory.reduce((total, entry) => total + entry.xp, 0);
  const perfectScores = plusHistory.filter(entry => entry.total > 0 && entry.correct === entry.total).length;
  const challenges = premiumChallenges();
  const earnedPlusBadges = achievements().filter(item => item.premium && item.earned);
  if (!membership.isActive) {
    return `${pageHeading('YOUR NEXT LEVEL', 'Atlas Plus dashboard', 'A preview of exclusive study sessions, member challenges, and earned rewards.', '<button type="button" class="secondary-button" data-page="premium">Compare plans</button>')}
      <section class="plus-locked-panel"><div class="plus-lock-emblem">♛</div><div class="eyebrow">${membership.isExpired ? 'YOUR LAST DEMO PLAN EXPIRED' : 'MEMBER PREVIEW'}</div><h2>Make room for deeper learning.</h2><p>Atlas Plus unlocks advanced quizzes, member challenges, detailed Plus statistics, and exclusive achievement badges.</p>
        <div class="plus-preview-grid">${premiumQuizzes.map(quiz => `<article class="plus-preview-card"><span class="plus-preview-icon">${quizMark(quiz.category)}</span><strong>${escapeHTML(quiz.title)}</strong><span>${escapeHTML(quiz.difficulty)} · ${quiz.questions.length} questions</span><span class="plus-preview-lock">${icons.lock} Member access</span></article>`).join('')}</div>
        <div class="plus-challenge-preview">${challenges.map(challenge => `<div><span class="plus-challenge-icon">✦</span><div><strong>${escapeHTML(challenge.title)}</strong><span>${escapeHTML(challenge.description)}</span></div><b>+${challenge.xp} XP</b></div>`).join('')}</div>
        <button type="button" class="primary-button premium-button" data-page="premium">${membership.isExpired ? 'Choose a new Atlas Plus plan' : 'Explore Atlas Plus plans'} ${icons.arrow}</button>
        <div class="demo-payment-note"><strong>Demo only.</strong> Activating a plan locally does not make a payment or provide a secure subscription.</div>
      </section>`;
  }
  return `${pageHeading('EXCLUSIVE TO ATLAS PLUS', 'Your Plus learning space', 'Advanced sessions, member-only challenges, and progress earned through your own quiz results.', '<button type="button" class="secondary-button" data-page="premium">Manage membership</button>')}
    <section class="plus-member-banner"><span class="plus-lock-emblem" aria-hidden="true">♛</span><div><span class="plus-member-chip">ATLAS PLUS MEMBER · DEMO</span><h2>Welcome to your next level.</h2><p>${escapeHTML(membershipStatusLabel())} · Active through ${formatMembershipDate(membership.expiresAt)}</p></div></section>
    <section class="plus-stats-grid" aria-label="Atlas Plus performance statistics">
      ${statCard('trophy', 'brand', 'Plus quizzes completed', plusHistory.length, 'Based on completed member sessions')}
      ${statCard('bolt', 'brand', 'Plus XP earned', plusXp, 'Experience from Atlas Plus quizzes')}
      ${statCard('check', 'mint', 'Perfect Plus scores', perfectScores, 'Actual perfect quiz results')}
      ${statCard('rewards', 'coral', 'Plus badges earned', earnedPlusBadges.length, 'Unlocked through quiz performance')}
    </section>
    <section class="plus-dashboard-grid"><div class="section-card"><div class="section-heading"><div><h2>Member challenges</h2><p>Complete eligible Atlas Plus quizzes to earn bonus XP.</p></div><span class="plus-section-mark">♛</span></div>
      <div class="plus-challenge-list">${challenges.map(challenge => {
        const complete = challenge.progress >= challenge.target;
        const claimed = state.stats.completedChallenges.includes(challenge.id);
        const progress = Math.round(challenge.progress / challenge.target * 100);
        return `<article class="plus-challenge-card ${complete ? 'complete' : ''}"><div class="plus-challenge-card-top"><span class="plus-challenge-icon">${complete ? '✓' : '✦'}</span><span class="plus-challenge-reward">${complete || claimed ? 'Reward earned' : `+${challenge.xp} XP`}</span></div><h3>${escapeHTML(challenge.title)}</h3><p>${escapeHTML(challenge.description)}</p><div class="plus-progress-track" role="progressbar" aria-label="${escapeHTML(challenge.title)}" aria-valuemin="0" aria-valuemax="${challenge.target}" aria-valuenow="${challenge.progress}"><span style="width:${progress}%"></span></div><div class="plus-progress-copy">${challenge.progress} / ${challenge.target} ${complete ? '· Completed from quiz activity' : 'completed'}</div></article>`;
      }).join('')}</div>
    </div><div class="section-card"><div class="section-heading"><div><h2>Plus achievement collection</h2><p>${earnedPlusBadges.length} earned · Learn to unlock the rest.</p></div></div>
      <div class="plus-badge-list">${achievements().filter(item => item.premium).map(item => `<div class="plus-badge-row ${item.earned ? 'earned' : 'locked'}"><span>${item.earned ? item.icon : '🔒'}</span><div><strong>${escapeHTML(item.name)}</strong><small>${escapeHTML(item.description)}</small></div><b>${item.earned ? 'EARNED' : 'LOCKED'}</b></div>`).join('')}</div>
    </div></section>
    <section class="section-card plus-quizzes-card"><div class="section-heading"><div><h2>Exclusive quizzes</h2><p>Available while your demo membership is active.</p></div><span class="plus-section-mark">♛</span></div><div class="quiz-grid">${premiumQuizzes.map(quizCard).join('')}</div></section>
    <section class="membership-management"><div><span class="eyebrow">MEMBERSHIP MANAGEMENT</span><h2>Atlas Plus ${membership.plan === 'yearly' ? 'Yearly' : 'Monthly'} · Demo</h2><p>Started ${formatMembershipDate(membership.startedAt)} · Expires ${formatMembershipDate(membership.expiresAt)}</p></div><button type="button" class="secondary-button" data-page="premium">Manage or return to Free ${icons.arrow}</button></section>
    <div class="demo-warning" style="margin-top:16px">This is a browser-local demonstration. A future production service must verify membership and quiz entitlements on a secure backend.</div>`;
}

function premiumPage() {
  const membership = membershipStatus();
  const currentPlan = membership.isActive ? membership.plan : null;
  const perfectQuiz = earnedPerfectQuiz();
  const earnedCertificate = perfectQuiz && state.certificates.find(certificate =>
    certificate.quizId === perfectQuiz.quizId && certificate.completionDate === perfectQuiz.date
  );
  const previewCertificate = state.certificates.find(certificate => certificate.id === certificatePreviewId);
  const membershipLabel = membershipStatusLabel();
  const selectedPlan = selectedPremiumPlan;
  const premiumBenefits = [
    'Unlimited quiz starts',
    'Full available sample question bank and question formats',
    'Scalable quiz sessions sized to the available question pool',
    'Advanced and adaptive difficulty, timed sessions and assessments',
    'Atlas Plus learning reports, challenges and achievement badges',
    'Printable certificate preview after earning a Perfect Score'
  ];
  const benefits = {
    free: [
      'Browse the full learning catalog and free quizzes',
      `${membershipConfig.freeMonthlyQuizLimit} quiz starts each month`,
      'Focused multiple-choice practice with a learner-chosen question count',
      'Basic scores, quiz history and learning progress'
    ],
    monthly: premiumBenefits,
    yearly: premiumBenefits
  };
  const comparisonRows = [
    ['Learning catalog and free quizzes', 'Included', 'Included'],
    [`Quiz starts per month`, `${membershipConfig.freeMonthlyQuizLimit}`, 'Unlimited'],
    ['Question formats', 'Multiple choice', 'All available formats'],
    ['Quiz studio session size', 'Choose a positive count', 'Choose a positive count'],
    ['Advanced / adaptive difficulty', '—', 'Included'],
    ['Timed assessments', '—', 'Included'],
    ['Atlas Plus reports, challenges and badges', '—', 'Included'],
    ['Certificate preview after Perfect Score', '—', 'Included']
  ];
  const planCard = (plan, title, price, cadence, highlight = false) => `
    <article class="membership-plan ${highlight ? 'featured' : ''} ${selectedPlan === plan ? 'selected' : ''}">
      <div class="membership-plan-top"><span class="membership-plan-icon">${plan === 'free' ? '✦' : '♛'}</span>${highlight ? '<span class="popular-label">BEST VALUE</span>' : ''}</div>
      <h3>${title}</h3><div class="membership-price">${price}<small>${cadence}</small></div>
      <ul class="membership-benefits">${benefits[plan].map(benefit => `<li><span aria-hidden="true">✓</span>${benefit}</li>`).join('')}</ul>
      ${plan === 'free'
        ? currentPlan
          ? '<button type="button" class="plan-select-button free-plan-button" data-free-plan>Switch to Free</button>'
          : `<button type="button" class="plan-select-button free-plan-button" ${membershipReturnPage ? 'data-return-activity' : 'data-page="home"'}>Continue with Free</button>`
        : `<button type="button" class="plan-select-button ${selectedPlan === plan ? 'selected' : ''}" data-select-plan="${plan}" aria-pressed="${selectedPlan === plan}" ${currentPlan === plan ? 'disabled' : ''}>${currentPlan === plan ? 'Current demo plan' : selectedPlan === plan ? 'Selected' : `Choose ${plan}`}</button>`}
    </article>`;
  return `${pageHeading('A LITTLE EXTRA ROOM TO GROW', 'Choose your learning level', 'Keep learning for free, or compare the practical tools included with Atlas Plus.')}
    <section class="premium-hero premium-hero-upgraded"><div class="premium-hero-copy"><div class="premium-brand-lockup"><span class="premium-crown" aria-hidden="true">♛</span><span>ATLAS <strong>PLUS</strong></span></div><h2>More room to grow.</h2><p>Build longer practice sessions, explore every available question format, and see more of your learning progress.</p><button type="button" class="primary-button premium-button" data-premium-cta>${currentPlan ? 'Manage demo membership' : 'Preview Premium · DEMO MODE'} ${icons.arrow}</button></div><div class="graduation-photo-frame"><img src="https://images.pexels.com/photos/7713351/pexels-photo-7713351.jpeg?auto=compress&amp;fit=crop&amp;w=900&amp;q=85" alt="Graduates raising their hands to toss mortarboards; an inset shows a hand holding a diploma beside a graduation cap." loading="lazy"><span class="photo-cherry-seal" aria-hidden="true">♛</span><span class="photo-caption">CELEBRATE EVERY MILESTONE</span></div></section>
    ${membershipReturnPage ? `<div class="membership-return-note"><span>You came here from <strong>${escapeHTML(pageLabels[membershipReturnPage] || 'your learning activity')}</strong>.</span><button type="button" class="text-button" data-return-activity>Return to your activity ${icons.arrow}</button></div>` : ''}
    <div class="membership-status premium-status ${membership.isExpired ? 'expired' : ''}"><span class="status-crown" aria-hidden="true">${membership.isExpired ? '!' : '♛'}</span><strong>Membership status: ${membershipLabel}</strong><span>${currentPlan ? `Started ${formatMembershipDate(membership.startedAt)} · Access expires ${formatMembershipDate(membership.expiresAt)} · DEMO MODE, no payment was made.` : membership.isExpired ? `Previous demo plan expired ${formatMembershipDate(membership.expiresAt)}. Free access remains available.` : `Free plan · ${freeQuizAttemptsUsed()} of ${membershipConfig.freeMonthlyQuizLimit} quiz starts used this month.`}</span></div>
    <div class="comparison-title">Free and Premium at a glance</div>
    <section class="comparison-table" role="table" aria-label="Free and Premium feature comparison">
      <div class="comparison-row" role="row"><strong role="columnheader">Available feature</strong><strong role="columnheader">Free</strong><strong role="columnheader">Premium</strong></div>
      ${comparisonRows.map(([name, free, premium]) => `<div class="comparison-row" role="row"><span role="cell">${name}</span><span role="cell">${free}</span><span role="cell">${premium}</span></div>`).join('')}
    </section>
    <div class="plans-heading" id="membership-plans"><div><h2>Choose your membership</h2><p>Affordable monthly or annual options. Cancel any time in this demo.</p></div><span class="billing-toggle-label">Secure checkout is not connected</span></div>
    <section class="membership-plans-grid" aria-label="Membership options">
      ${planCard('free', 'Free', formatMembershipPrice(0), ' / forever')}
      ${planCard('monthly', 'Premium Monthly', formatMembershipPrice(membershipConfig.prices.monthly), ' / month')}
      ${planCard('yearly', 'Premium Yearly', formatMembershipPrice(membershipConfig.prices.yearly), ' / year', true)}
    </section>
    <div class="demo-payment-note"><strong>Demonstration checkout only.</strong> Activating a demo membership does not charge you or process a payment. No card details are requested or stored.</div>
    ${demoCheckoutOpen && selectedPlan !== currentPlan ? `<section class="demo-checkout" aria-label="Demo membership confirmation"><span class="checkout-crown" aria-hidden="true">♛</span><div><h3>Preview ${selectedPlan === 'yearly' ? 'Premium Yearly' : 'Premium Monthly'}?</h3><p>This enables a local demo membership indicator only. <strong>No payment will be made.</strong></p></div><div class="checkout-actions"><button type="button" class="secondary-button" data-cancel-demo>Not now</button><button type="button" class="primary-button premium-button" data-confirm-demo>Confirm demo membership</button></div></section>` : ''}
    ${membership.plan ? `<section class="membership-management ${membership.isExpired ? 'expired' : ''}"><div><span class="eyebrow">${membership.isExpired ? 'EXPIRED DEMO PLAN' : 'MEMBERSHIP MANAGEMENT'}</span><h2>Atlas Plus ${membership.plan === 'yearly' ? 'Yearly' : 'Monthly'} · ${membership.isExpired ? 'Expired' : 'Demo'}</h2><p>Started ${formatMembershipDate(membership.startedAt)} · Expires ${formatMembershipDate(membership.expiresAt)}${membership.isActive ? ' · Access ends on the expiry date unless renewed.' : ''}</p></div><div class="membership-management-actions">${membership.isActive ? '<button type="button" class="secondary-button" data-free-plan>Return to Free</button><button type="button" class="text-button" data-expire-demo>Test expired state</button>' : '<button type="button" class="primary-button premium-button" data-select-plan="' + membership.plan + '" aria-pressed="false">Renew demo plan ' + icons.arrow + '</button>'}</div></section>` : ''}
    <section class="certificate-panel"><div class="certificate-art" aria-hidden="true"><span>🎓</span><small>AWARDED</small></div><div class="certificate-copy"><div class="eyebrow">EARNED, NEVER BOUGHT</div><h2>Your learning deserves to be celebrated.</h2><p>Earn the <strong>Perfect Score</strong> achievement in a real quiz to unlock certificate eligibility. Membership can provide access to the printable design, but never grants the achievement.</p>
      ${!perfectQuiz
        ? `<div class="certificate-locked">Complete a quiz with a perfect score to earn certificate eligibility.</div><button type="button" class="secondary-button certificate-download" disabled>Certificate locked until earned ${icons.lock}</button>`
        : !hasActivePremiumMembership()
          ? `<div class="certificate-earned">✓ Perfect Score earned in <strong>${escapeHTML(perfectQuiz.title)}</strong></div><div class="certificate-locked">Your achievement is earned. Premium unlocks a printable certificate preview.</div><button type="button" class="secondary-button certificate-download" data-membership-feature="premiumCertificate">See certificate benefits ${icons.arrow}</button>`
          : !earnedCertificate
            ? `<div class="certificate-earned">✓ Perfect Score earned in <strong>${escapeHTML(perfectQuiz.title)}</strong></div><button type="button" class="primary-button certificate-download" data-create-certificate="${escapeHTML(perfectQuiz.quizId)}">Create certificate preview ${icons.arrow}</button>`
            : `<div class="certificate-earned">✓ Achievement verified · Certificate ID <strong>${escapeHTML(earnedCertificate.id)}</strong></div><div class="certificate-actions"><button type="button" class="secondary-button certificate-download" data-preview-certificate="${escapeHTML(earnedCertificate.id)}">Preview certificate</button><button type="button" class="primary-button certificate-download" data-print-certificate="${escapeHTML(earnedCertificate.id)}">Print / save as PDF ${icons.arrow}</button></div>`
      }</div></section>
    ${previewCertificate && earnedPerfectQuiz() && hasActivePremiumMembership() ? `<section class="certificate-preview-section" aria-label="Certificate preview"><div class="certificate-preview-toolbar"><div><div class="eyebrow">CERTIFICATE PREVIEW</div><h2>Ready to celebrate?</h2></div><button type="button" class="text-button" data-close-certificate-preview>Close preview</button></div>${certificateMarkup(previewCertificate)}<div class="certificate-preview-footer"><span>Print this preview and choose <strong>Save as PDF</strong> in your browser’s print dialog.</span><button type="button" class="primary-button" data-print-certificate="${escapeHTML(previewCertificate.id)}">Print / save as PDF ${icons.arrow}</button></div></section>` : ''}
    <div class="future-note"><strong>Demo membership only.</strong> This experience does not process payments or create a real subscription. A production checkout requires a trusted payment provider and server-side membership verification.</div>`;
}

function subjectCard(subject, discipline) {
  const bookmarked = SubjectCatalogue.isBookmarked(subject.id, 'subject');
  return `<article class="subject-card" tabindex="0" role="button" data-open-subject="${escapeHTML(subject.id)}" aria-label="Explore ${subject.name}">
    <span class="subject-card-icon">${subject.icon || '📘'}</span>
    <div class="subject-card-copy"><strong>${escapeHTML(subject.name)}</strong><span>${escapeHTML(subject.description)}</span><span class="subject-card-level">${escapeHTML(SubjectCatalogue.levelLabels[subject.level] || subject.level)}</span></div>
    <span class="subject-card-action">${bookmarked ? '✓ Saved' : 'Save'}</span>
  </article>`;
}

function exploreSubjectsPage() {
  if (activeSubjectId) return subjectLibraryPage();
  const educationLevel = state.profile.education?.levelId || '';
  const levelGroups = {
    'pre-primary': ['pp1', 'pp2'],
    primary: ['primary'],
    secondary: ['junior-secondary', 'senior-secondary', '8-4-4'],
    university: ['undergraduate', 'postgraduate', 'doctoral']
  };
  const allowedLevels = levelGroups[educationLevel] || null;
  const categoryLabels = {
    'pre-primary': 'Pre-primary education',
    primary: 'Primary education',
    secondary: 'Secondary education',
    university: 'University education'
  };
  const catalogue = SubjectCatalogue.allDisciplines();
  const query = subjectSearchQuery.trim().toLocaleLowerCase();
  const filtered = catalogue.filter(discipline =>
    (!allowedLevels || allowedLevels.includes(discipline.level)) &&
    (subjectCatalogueLevel === 'all' || discipline.level === subjectCatalogueLevel)
  ).filter(discipline => {
    if (!query) return true;
    return `${discipline.name} ${discipline.description} ${(discipline.subjects || []).map(subject => `${subject.name} ${subject.description}`).join(' ')}`.toLocaleLowerCase().includes(query);
  });
  const categoryNotice = educationLevel
    ? `<div class="textbook-category-notice"><span class="eyebrow">YOUR SETTINGS · ${escapeHTML(categoryLabels[educationLevel] || 'Selected education level')}</span><strong>Showing subjects for your selected education category</strong><p>Change your education level in Settings to browse a different curriculum.</p><button type="button" class="text-button" data-page="settings">Open education settings →</button></div>`
    : '<div class="textbook-category-notice"><strong>Choose your education category</strong><p>Set Pre-primary, Primary, Secondary or University in Settings. Until then, the catalogue shows all available levels.</p><button type="button" class="text-button" data-page="settings">Choose in Settings →</button></div>';
  return `${pageHeading('YOUR TEXTBOOK LIBRARY', 'Explore subjects', educationLevel ? `A structured textbook library for ${categoryLabels[educationLevel] || 'your selected level'}.` : 'Browse the available textbook catalogue and choose your education level in Settings.', '<div class="heading-actions"><button type="button" class="secondary-button" data-page="search">Universal search</button></div>')}
    ${categoryNotice}
    <label class="search-box" data-label="Search subjects">${icons.search}<input id="subject-search" type="search" value="${escapeHTML(subjectSearchQuery)}" placeholder="Search subjects and disciplines..." aria-label="Search subjects"></label>
    <div class="filter-bar"><button class="filter-chip ${subjectCatalogueLevel === 'all' ? 'active' : ''}" data-level-filter="all">All levels in this category</button>${(allowedLevels || SubjectCatalogue.defaultLevelOrder).map(levelId => `<button class="filter-chip ${subjectCatalogueLevel === levelId ? 'active' : ''}" data-level-filter="${escapeHTML(levelId)}">${SubjectCatalogue.levelIcon[levelId] || '✦'} ${SubjectCatalogue.levelLabels[levelId] || levelId}</button>`).join('')}</div>
    <div class="discipline-grid">${filtered.map(discipline => {
      const subjects = discipline.subjects || [];
      const visibleSubjects = query ? subjects.filter(s => `${s.name} ${s.description} ${(s.specializations || []).map(sp => `${sp.name} ${sp.description}`).join(' ')}`.toLocaleLowerCase().includes(query)) : subjects;
      return `<section class="discipline-section"><div class="discipline-header"><h2>${escapeHTML(discipline.name)}</h2><p>${escapeHTML(discipline.description)}</p></div><div class="subject-grid">${visibleSubjects.map(subject => subjectCard(subject, discipline)).join('')}${visibleSubjects.length === 0 ? '<div class="empty-state compact"><p>No subjects match your search.</p></div>' : ''}</div></section>`;
    }).join('')}</div>
    ${filtered.length === 0 ? '<div class="empty-state"><div class="empty-icon">🔎</div><h3>No disciplines found</h3><p>Try another search term.</p></div>' : ''}`;
}

function subjectLibraryPage() {
  const subject = SubjectCatalogue.getSubject(activeSubjectId);
  if (!subject) {
    activeSubjectId = '';
    return exploreSubjectsPage();
  }
  const references = AtlasLearningLibrary.referencesFor(subject);
  const query = subjectLibraryQuery.trim().toLocaleLowerCase();
  const groups = (subject.specializations || []).map((area, areaIndex) => ({
    ...area,
    chapterOffset: (subject.specializations || []).slice(0, areaIndex).reduce((n, item) => n + (item.courses || []).length, 0),
    courses: (area.courses || []).map((course, courseIndex) => ({
      ...course,
      chapterNumber: (subject.specializations || []).slice(0, areaIndex).reduce((n, item) => n + (item.courses || []).length, 0) + courseIndex + 1,
      topics: (course.subtopics || []).filter(topic => !query || `${topic.name} ${topic.description} ${(topic.lessons || []).map(lesson => `${lesson.title} ${lesson.content}`).join(' ')}`.toLocaleLowerCase().includes(query))
    })).filter(course => course.topics.length)
  })).filter(area => area.courses.length);
  const allCourses = (subject.specializations || []).flatMap(area => area.courses || []);
  const totalTopics = allCourses.reduce((sum, course) => sum + (course.subtopics || []).length, 0);
  const totalLessons = allCourses.reduce((sum, course) => sum + (course.subtopics || []).reduce((n, topic) => n + (topic.lessons || []).length, 0), 0);
  const bookmarked = SubjectCatalogue.isBookmarked(subject.id, 'subject');
  return `${pageHeading('TEXTBOOK · TABLE OF CONTENTS', subject.name, `${SubjectCatalogue.levelLabels[subject.level] || subject.level} · ${subject.description}`, '<button type="button" class="secondary-button" data-back-to-subjects>← All subjects</button>')}
    <section class="textbook-subject-hero">
      <span class="structured-subject-icon">${subject.icon || '✦'}</span>
      <div class="structured-subject-copy"><span class="eyebrow">DIGITAL TEXTBOOK</span><h2>${escapeHTML(subject.name)}</h2><p>Choose a chapter, then open a section to read its notes, key ideas and available practice.</p>
        <div class="structured-subject-stats"><span><strong>${allCourses.length}</strong> chapters</span><span><strong>${totalTopics}</strong> sections</span><span><strong>${totalLessons}</strong> notes</span></div>
      </div>
      <button type="button" class="secondary-button" data-toggle-bookmark-subject>${bookmarked ? 'Unsave subject' : 'Save subject'} ${icons.book}</button>
    </section>
    <div class="textbook-layout">
      <main class="textbook-main">
        <div class="textbook-toc-heading"><div><span class="eyebrow">CONTENTS</span><h2>Table of contents</h2><p>Chapters are grouped by learning area. Sections open their dedicated study page.</p></div><span class="textbook-total">${allCourses.length} chapters</span></div>
        <label class="search-box library-search" data-label="Search textbook contents">${icons.search}<input id="subject-library-search" type="search" value="${escapeHTML(subjectLibraryQuery)}" placeholder="Search chapters and sections..." aria-label="Search chapters and sections"></label>
        ${groups.length ? groups.map((area, areaIndex) => `<section class="textbook-part">
          <header class="textbook-part-heading"><span class="textbook-part-number">PART ${String(areaIndex + 1).padStart(2, '0')}</span><div><h3>${escapeHTML(area.name)}</h3><p>${escapeHTML(area.description || '')}</p></div></header>
          <div class="textbook-chapter-list">${area.courses.map(course => `<details class="textbook-chapter" ${course.chapterNumber === 1 ? 'open' : ''}>
            <summary><span class="textbook-chapter-number">${String(course.chapterNumber).padStart(2, '0')}</span><span class="textbook-chapter-copy"><strong>Chapter ${course.chapterNumber}: ${escapeHTML(course.name)}</strong><small>${escapeHTML(course.description || '')}</small></span><span class="textbook-chapter-count">${course.subtopics?.length || 0} sections</span><span class="textbook-chevron" aria-hidden="true">⌄</span></summary>
            <div class="textbook-section-list">${course.topics.map((topic, topicIndex) => `<button type="button" class="textbook-section-row" data-open-topic="${escapeHTML(topic.id)}" data-subject-id="${escapeHTML(subject.id)}">
              <span class="textbook-section-number">${course.chapterNumber}.${topicIndex + 1}</span><span class="textbook-section-copy"><strong>${escapeHTML(topic.name)}</strong><small>${escapeHTML(topic.description || '')}</small><em>${topic.lessons?.length || 0} note${topic.lessons?.length === 1 ? '' : 's'}${topic.practiceQuestions?.length ? ` · ${topic.practiceQuestions.length} practice questions` : ''}</em></span><span class="textbook-section-open" aria-hidden="true">Read →</span>
            </button>`).join('')}</div>
          </details>`).join('')}</div>
        </section>`).join('') : '<div class="empty-state"><div class="empty-icon">🔎</div><h3>No matching sections</h3><p>Try another search term.</p></div>'}
      </main>
      <aside class="textbook-reference-rail"><div class="section-heading"><div><h2>Further reading</h2><p>Additional source material for this subject.</p></div></div>
        ${references.length ? references.map(reference => `<article class="library-reference-card"><span class="eyebrow">${escapeHTML(reference.publisher || 'SOURCE')}</span><strong>${escapeHTML(reference.title)}</strong><span>${escapeHTML(reference.author)}</span><small>${reference.year || 'Publication year not listed'}${reference.edition ? ` · ${escapeHTML(reference.edition)}` : ''}</small><a href="${escapeHTML(reference.url)}" target="_blank" rel="noopener noreferrer">Open reference ↗</a></article>`).join('') : '<p class="structured-reference-empty">References will appear here when available for this subject.</p>'}
      </aside>
    </div>`;
}

function searchPage() {
  const query = universalSearchQuery.trim();
  const results = query ? SubjectCatalogue.searchCatalogue(query, { limit: 40 }) : { subjects: [], topics: [], lessons: [], suggestions: [] };
  const referenceMatches = query && window.AtlasLearningLibrary ? SubjectCatalogue.allSubjects().flatMap(subject => AtlasLearningLibrary.referencesFor(subject).filter(reference => `${reference.title} ${reference.author} ${reference.publisher} ${reference.section}`.toLocaleLowerCase().includes(query.toLocaleLowerCase())).map(reference => ({ ...reference, subjectId: subject.id, subjectName: subject.name }))).filter((reference, index, all) => all.findIndex(item => item.id === reference.id) === index).slice(0, 20) : [];
  const history = SubjectCatalogue.getSearchHistory();
  const recent = SubjectCatalogue.getRecentSearches();
  return `${pageHeading('UNIVERSAL SEARCH', 'Search everything', 'Find any subject, topic, concept or learning material across the entire catalogue.', '')}
    <div class="search-hero"><label class="search-box search-hero-box" data-label="Find learning content">${icons.search}<input id="universal-search" type="search" value="${escapeHTML(universalSearchQuery)}" placeholder="Search for any subject, topic or concept..." aria-label="Universal search"></label>${query ? `<button class="secondary-button" data-clear-universal-search>Clear</button>` : ''}</div>
    ${query ? `<div class="search-results">
      ${results.subjects.length ? `<section class="search-section"><h3>Subjects</h3><div class="search-subject-list">${results.subjects.map(subject => `<article class="search-result-item" data-open-subject="${escapeHTML(subject.id)}"><strong>${escapeHTML(subject.name)}</strong><span>${escapeHTML(SubjectCatalogue.levelLabels[subject.level] || subject.level)} · ${escapeHTML(subject.description)}</span></article>`).join('')}</div></section>` : ''}
      ${results.topics.length ? `<section class="search-section"><h3>Topics</h3><div class="search-topic-list">${results.topics.map(topic => `<article class="search-result-item" data-open-topic="${escapeHTML(topic.id)}" data-subject-id="${escapeHTML(topic.subjectId || '')}"><strong>${escapeHTML(topic.name)}</strong><span>${escapeHTML(topic.subjectName)} · ${escapeHTML(topic.courseName)}</span></article>`).join('')}</div></section>` : ''}
      ${results.lessons.length ? `<section class="search-section"><h3>Lessons</h3><div class="search-lesson-list">${results.lessons.map(lesson => `<article class="search-result-item" data-open-lesson="${escapeHTML(lesson.id)}" data-subject-id="${escapeHTML(lesson.subjectId || '')}" data-topic-id="${escapeHTML(lesson.topicId || '')}"><strong>${escapeHTML(lesson.title)}</strong><span>${escapeHTML(lesson.topicName)} · ${escapeHTML(lesson.subjectName)}</span></article>`).join('')}</div></section>` : ''}
      ${referenceMatches.length ? `<section class="search-section"><h3>References</h3><div class="search-reference-list">${referenceMatches.map(reference => `<article class="search-result-item"><strong>${escapeHTML(reference.title)}</strong><span>${escapeHTML(reference.author)} · ${escapeHTML(reference.subjectName)}</span><a href="${escapeHTML(reference.url)}" target="_blank" rel="noopener noreferrer">Open source ↗</a></article>`).join('')}</div></section>` : ''}
      ${!results.subjects.length && !results.topics.length && !results.lessons.length && !referenceMatches.length ? `<div class="empty-state"><p>No verified content matches "<span>${escapeHTML(query)}</span>".</p><button class="primary-button" data-ai-discover="${escapeHTML(query)}">Ask Atlas AI to generate an outline ${icons.sparkles}</button></div>` : ''}
    </div>` : ''}
    ${history.length ? `<section class="search-history"><h3>Recent searches</h3><div class="search-history-list">${history.map(item => `<button class="history-chip" data-search-history="${escapeHTML(item)}">${escapeHTML(item)}</button>`).join('')}<button class="text-button" data-clear-history>Clear history</button></div></section>` : ''}
    ${recent.length ? `<section class="search-recent"><h3>Popular this session</h3><div class="search-recent-list">${recent.map(item => `<button class="history-chip" data-search-recent="${escapeHTML(item.query)}">${escapeHTML(item.query)}</button>`).join('')}</div></section>` : ''}
    <div class="ai-discover-note"><span>${icons.sparkles}</span><strong>AI-powered discovery:</strong> Search for a topic not in the catalogue and Atlas AI will generate a structured outline, prerequisites and a learning pathway. AI-generated content is clearly labelled and is not academically verified.</div>`;
}

function topicPage() {
  const subject = SubjectCatalogue.getSubject(activeSubjectId);
  const topic = activeTopicId ? SubjectCatalogue.getTopic(activeTopicId) : null;
  if (!subject || !topic) return `<div class="empty-state"><h3>Topic unavailable</h3><p>Choose a subject and topic to continue.</p><button class="secondary-button" data-page="explore-subjects">Browse subjects ${icons.arrow}</button></div>`;
  const materials = AtlasLearningLibrary.studyMaterials(topic, subject);
  const lessons = topic.lessons || [];
  const topicQuestionNotice = topic.practiceQuestions?.length
    ? ''
    : '<section class="catalogue-coming-soon"><strong>Quiz questions coming soon</strong><p>This topic has no question set in the current catalogue yet. You can browse grade-based learning or return to other topics.</p><button type="button" class="secondary-button" data-page="learn">Browse grade-based learning</button></section>';
  const query = topicSearchQuery.trim().toLocaleLowerCase();
  const visibleLessons = query ? lessons.filter(lesson => `${lesson.title} ${lesson.content}`.toLocaleLowerCase().includes(query)) : lessons;
  const bookmarked = SubjectCatalogue.isBookmarked(topic.id, 'topic');
  const headingActions = `<div class="heading-actions"><button class="secondary-button" data-toggle-bookmark-topic>${bookmarked ? 'Unsave' : 'Save'} topic ${icons.book}</button><button class="secondary-button" data-ask-atlas-topic>Ask Atlas AI about this topic ${icons.chat}</button></div>`;
  if (activeLessonId) {
    const lesson = SubjectCatalogue.getLesson(activeLessonId);
    if (lesson) return `${pageHeading('STUDY NOTE', lesson.title, `${escapeHTML(subject.name)} · ${escapeHTML(topic.name)}`, '<button type="button" class="secondary-button" data-back-to-topic>← Back to topic</button>')}
      <article class="study-note-page textbook-reading-page">
        <div class="study-note-meta"><span class="eyebrow">TEXTBOOK STUDY NOTE</span><span>${topic.verified !== false && lesson.verified !== false ? 'Catalogue content' : 'Draft content'}</span></div>
        <div class="textbook-reading-heading"><span class="textbook-reading-kicker">${escapeHTML(topic.name)}</span><h2>${escapeHTML(lesson.title)}</h2><p>${escapeHTML(topic.description || '')}</p></div>
        <div class="textbook-reading-content">
          <section class="textbook-note-section"><span class="textbook-note-label">01 · CORE EXPLANATION</span><h3>Understanding the concept</h3><p>${escapeHTML(lesson.content)}</p></section>
          <section class="textbook-note-section textbook-note-check"><span class="textbook-note-label">02 · STUDY CHECK</span><h3>Review as you read</h3><p>Identify the main idea in this note. Write down any unfamiliar term, then explain the concept in your own words.</p></section>
        </div>
        <section class="study-note-next"><h3>Continue learning</h3><p>Return to the section to review its other notes, key terms, references and available practice questions.</p><button type="button" class="primary-button" data-back-to-topic>Back to ${escapeHTML(topic.name)} ${icons.arrow}</button></section>
      </article>`;
  }
  return `${pageHeading('EXPLORE TOPIC', topic.name, `${escapeHTML(subject.name)} · ${escapeHTML(SubjectCatalogue.levelLabels[subject.level] || subject.level)}`, headingActions)}
    <label class="search-box" data-label="Search study notes">${icons.search}<input id="topic-search" type="search" value="${escapeHTML(topicSearchQuery)}" placeholder="Search study notes..." aria-label="Search study notes"></label>
    <div class="topic-description"><strong>Topic introduction.</strong> ${escapeHTML(materials.introduction)}</div>
    ${topicQuestionNotice}
    <div class="study-layout"><main>
      <section class="study-section"><div class="section-heading"><div><h2>Learning objectives</h2><p>What to understand after studying this topic.</p></div></div><ul class="study-objectives">${materials.objectives.map(item => `<li>${escapeHTML(item)}</li>`).join('')}</ul></section>
      <section class="study-section"><div class="section-heading"><div><h2>Study notes</h2><p>Read the notes in order, then try the practice questions.</p></div></div>${visibleLessons.length ? `<div class="study-note-list">${visibleLessons.map(lesson => `<button type="button" class="study-note-row" data-open-lesson="${escapeHTML(lesson.id)}" data-subject-id="${escapeHTML(subject.id)}" data-topic-id="${escapeHTML(topic.id)}"><span class="study-note-index">${lessons.indexOf(lesson) + 1}</span><span><strong>${escapeHTML(lesson.title)}</strong><small>${escapeHTML(lesson.content)}</small></span><span aria-hidden="true">→</span></button>`).join('')}</div>` : query ? '<div class="empty-state compact"><p>No study notes match your search.</p></div>' : '<div class="empty-state compact"><strong>Study notes coming soon</strong><p>This topic outline is ready; fuller learning notes are being prepared.</p></div>'}</section>
      <section class="study-section"><div class="section-heading"><div><h2>Key terms</h2><p>Use these terms when revising or asking Atlas AI for help.</p></div></div><div class="definition-list">${materials.definitions.map(item => `<div><strong>${escapeHTML(item.term)}</strong><span>${escapeHTML(item.meaning)}</span></div>`).join('')}</div></section>
      ${!query && materials.revisionQuestions.length ? `<section class="study-section"><div class="section-heading"><div><h2>Revision questions</h2><p>Check what you remember before taking a related quiz.</p></div><button type="button" class="secondary-button" data-practice-topic="${escapeHTML(topic.id)}">Practise this topic ${icons.arrow}</button></div><div class="practice-list">${materials.revisionQuestions.map(q => `<article class="practice-item"><strong>${escapeHTML(q.prompt)}</strong><span>Answer: ${escapeHTML(q.answer)}</span><small>${escapeHTML(q.explanation)}</small></article>`).join('')}</div></section>` : ''}
    </main><aside class="study-reference-rail"><section class="study-section"><div class="section-heading"><div><h2>Further reading</h2><p>Open the source material to study beyond this note.</p></div></div>${materials.references.map(reference => `<article class="library-reference-card"><span class="eyebrow">${escapeHTML(reference.publisher || 'SOURCE')}</span><strong>${escapeHTML(reference.title)}</strong><span>${escapeHTML(reference.section)}</span><small>${escapeHTML(reference.rights)}</small><a href="${escapeHTML(reference.url)}" target="_blank" rel="noopener noreferrer">Open reference ↗</a></article>`).join('')}</section></aside></div>
    <div class="topic-verified-badge">${topic.verified !== false ? '<span>✓ Original catalogue content · external references clearly attributed</span>' : '<span style="color:var(--warning-text)">⚠ AI-generated suggestion · Not academically verified</span>'}</div>`;
}

function groupAIConversations(items) {
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const yesterday = new Date(today); yesterday.setDate(today.getDate() - 1);
  const week = new Date(today); week.setDate(today.getDate() - 7);
  const groups = { Today: [], Yesterday: [], 'Previous 7 days': [], Older: [] };
  items.forEach((item) => { const date = new Date(item.updated_at || item.created_at); if (date >= today) groups.Today.push(item); else if (date >= yesterday) groups.Yesterday.push(item); else if (date >= week) groups['Previous 7 days'].push(item); else groups.Older.push(item); });
  return Object.entries(groups).filter(([, values]) => values.length);
}

function aiChatPage() {
  const aiConfigStatus = window.AtlasCloud?.getConfigStatus?.() || { configured: false, missing: ['project URL', 'publishable/anon key'] };
  const historyEmpty = aiConfigStatus.configured ? 'Sign in to save and reopen conversations.' : `Configure your ${aiConfigStatus.missing.join(' and ')} in supabase-config.js, then sign in.`;
  const authNotice = !aiConfigStatus.configured
    ? `<div class="ai-error" role="alert"><span aria-hidden="true">!</span>Atlas AI is unavailable until the Supabase project URL and publishable/anon key are configured in supabase-config.js.</div>`
    : !cloudAuthReady
      ? '<div class="ai-history-status" role="status">Checking your secure Atlas Learn session…</div>'
      : !cloudSession
        ? `<div class="ai-error" role="alert"><span aria-hidden="true">!</span>Please sign in before sending an Atlas AI question. <button type="button" class="text-button" data-page="auth">Open secure sign-in</button></div>`
        : '';
  const visibleConversations = aiCloudConversations.filter((item) => !aiHistorySearch.trim() || `${item.title} ${item.subject || ''} ${item.level || ''}`.toLowerCase().includes(aiHistorySearch.trim().toLowerCase()));
  const groupedHistory = groupAIConversations(visibleConversations);
  return `<section class="ai-chat-shell" aria-label="Atlas AI conversation">
      <aside class="ai-history-panel ${aiHistoryMobileOpen ? 'open' : ''}" aria-label="Conversation history"><div class="ai-history-head"><strong>Conversations</strong><span><button type="button" class="text-button" data-ai-export>Export</button><button type="button" class="text-button" data-ai-new>New chat</button></span></div><label class="search-box ai-history-search" data-label="Search conversations">${icons.search}<input id="ai-history-search" type="search" value="${escapeHTML(aiHistorySearch)}" placeholder="Search chats" aria-label="Search conversations"></label>${aiSearchLoading ? '<p class="ai-history-status">Searching…</p>' : aiSearchResults.length ? `<section class="ai-history-group"><h3>Message matches</h3>${aiSearchResults.map(item => `<button type="button" class="ai-search-result" data-ai-open="${escapeHTML(item.conversation_id)}"><strong>${escapeHTML(item.content.slice(0, 100))}</strong><small>${new Date(item.created_at).toLocaleDateString()}</small></button>`).join('')}</section>` : ''}${aiCloudLoading ? '<p class="ai-history-status">Loading history…</p>' : groupedHistory.length ? `<div class="ai-history-list">${groupedHistory.map(([label, items]) => `<section class="ai-history-group"><h3>${label}</h3>${items.map(item => `<div class="ai-history-row"><button type="button" class="ai-history-item ${item.id === aiConversationId ? 'active' : ''}" data-ai-open="${escapeHTML(item.id)}"><strong>${escapeHTML(item.title)}</strong><small>${escapeHTML(item.subject || 'Atlas AI')} · ${formatDate(item.updated_at)}</small></button><button type="button" class="ai-history-action" data-ai-rename="${escapeHTML(item.id)}" aria-label="Rename conversation">Rename</button><button type="button" class="ai-history-action danger-text" data-ai-delete="${escapeHTML(item.id)}" aria-label="Delete conversation">Delete</button></div>`).join('')}</section>`).join('')}</div>` : `<p class="ai-history-status">${historyEmpty}</p>`}</aside>
      <header class="ai-chat-header">
        <div class="ai-chat-identity"><button type="button" class="secondary-button ai-mobile-history" data-ai-history-toggle aria-expanded="${aiHistoryMobileOpen}">Chats</button>
          <span class="ai-chat-avatar" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 3 14.1 9.9 21 12l-6.9 2.1L12 21l-2.1-6.9L3 12l6.9-2.1L12 3Z"/><path d="m19 3 .7 2.3L22 6l-2.3.7L19 9l-.7-2.3L16 6l2.3-.7L19 3Z"/></svg></span>
          <div><h1>Atlas AI</h1><p>Your Intelligent Learning Assistant</p></div>
        </div>
         <div class="ai-header-actions"><button type="button" class="secondary-button ai-level-button" data-ai-level title="Change explanation level">${AtlasAI.levelLabel(aiLevel)} ${icons.sparkles}</button><button type="button" class="secondary-button" data-ai-new>New conversation</button></div>
      </header>
      <div class="ai-chat-messages" id="ai-chat-messages" aria-live="polite">
        ${aiConversation.length ? aiConversation.map(message => aiMessageBubble(message)).join('') : `<div class="ai-welcome"><div class="ai-welcome-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 14.1 9.9 21 12l-6.9 2.1L12 21l-2.1-6.9L3 12l6.9-2.1L12 3Z"/><path d="m19 3 .7 2.3L22 6l-2.3.7L19 9l-.7-2.3L16 6l2.3-.7L19 3Z"/></svg></div><h2>Hello! I'm Atlas AI.</h2><p>Your personal learning assistant. Ask me questions, explore difficult topics and improve your understanding.</p><div class="ai-suggestions" aria-label="Try asking Atlas AI">
          <button type="button" class="ai-suggestion" data-ai-prompt="Explain a difficult concept"><span class="ai-suggestion-icon">${icons.sparkles}</span><span><strong>Explain a difficult concept</strong><small>Break a tricky idea into simple steps</small></span>${icons.arrow}</button>
          <button type="button" class="ai-suggestion" data-ai-prompt="Help me solve a question"><span class="ai-suggestion-icon">${icons.chat}</span><span><strong>Help me solve a question</strong><small>Work through a problem with guidance</small></span>${icons.arrow}</button>
          <button type="button" class="ai-suggestion" data-ai-prompt="Give me a hint"><span class="ai-suggestion-icon">${icons.arrowRight}</span><span><strong>Give me a hint</strong><small>Get a nudge without the full answer</small></span>${icons.arrow}</button>
          <button type="button" class="ai-suggestion" data-ai-prompt="Teach me a new topic"><span class="ai-suggestion-icon">${icons.book}</span><span><strong>Teach me a new topic</strong><small>Start exploring something new</small></span>${icons.arrow}</button>
        </div></div>`}
      </div>
      <div class="ai-chat-input-area">
         <label class="search-box ai-search-box" data-label="Ask Atlas AI"><span class="sr-only">Ask Atlas AI</span>${icons.chat}<textarea id="ai-chat-input" rows="1" placeholder="Ask Atlas AI anything..." aria-label="Ask Atlas AI">${escapeHTML(aiInputValue)}</textarea></label>
        <button type="button" class="primary-button" data-ai-send ${aiPending ? 'disabled' : ''}>Send ${icons.arrow}</button>
         ${aiPending ? '<button type="button" class="secondary-button" data-ai-stop>Stop</button>' : ''}
      </div>
      ${aiPending ? `<div class="ai-loading" role="status" aria-live="polite"><span>Atlas AI is thinking</span><i></i><i></i><i></i></div>` : ''}
      ${aiLastError ? `<div class="ai-error" role="alert"><span aria-hidden="true">!</span>${escapeHTML(aiLastError)}${aiLastQuestion ? '<button type="button" class="text-button" data-ai-retry>Retry</button>' : ''}</div>` : ''}
      ${authNotice}
      <div class="ai-chat-footer"><small>Atlas AI can make mistakes. For critical academic work, check the explanation with a teacher, tutor or trusted textbook.</small></div>
    </section>`;
}

function aiMessageBubble(message) {
  const own = message.role === 'user';
  const content = own ? escapeHTML(message.content).replace(/\n/g, '<br>') : (message.streaming && !message.content ? '<span class="ai-streaming-dots">…</span>' : formatAIMessageContent(message.content));
  return `<div class="ai-message ${own ? 'ai-message-own' : 'ai-message-ai'}"><div class="ai-message-bubble">${content}${own ? '' : '<button type="button" class="ai-copy-button" data-ai-copy>Copy</button>'}</div><div class="ai-message-meta">${own ? 'You' : 'Atlas AI'} · ${new Date(message.at || Date.now()).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div></div>`;
}

function formatAIMessageContent(content) {
  let html = escapeHTML(content);
  html = html.replace(/```([\s\S]*?)```/g, '<pre><code>$1</code></pre>');
  html = html.replace(/^###\s*(.+)$/gm, '<h4>$1</h4>').replace(/^##\s*(.+)$/gm, '<h3>$1</h3>').replace(/^#\s*(.+)$/gm, '<h3>$1</h3>');
  html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br>');
  return window.DOMPurify ? window.DOMPurify.sanitize(html, { USE_PROFILES: { html: true } }) : html;
}

async function loadAIConversations() {
  if (!window.AtlasCloud?.isConfigured?.()) { aiCloudConversationsLoaded = true; return; }
  aiCloudLoading = true; render();
  const result = await AtlasAI.listConversations(aiHistorySearch);
  aiCloudLoading = false; aiCloudConversationsLoaded = true;
  if (result.error && !result.offline) aiLastError = result.error.message || 'Conversation history is unavailable.';
  else aiCloudConversations = result.data || [];
  render();
}

async function openAIConversation(id) {
  const result = await AtlasAI.loadMessages(id);
  if (result.error && !result.offline) { aiLastError = 'That conversation could not be opened.'; render(); return; }
  aiConversationId = id;
  aiConversation = (result.data || []).sort((a, b) => new Date(a.created_at) - new Date(b.created_at)).map(item => ({ role: item.role, content: item.content, at: item.created_at }));
  aiLastError = null; aiInputValue = ''; render();
}

function bindSearchableComboboxes() {
  document.querySelectorAll('[data-combobox]').forEach(wrapper => {
    const input = wrapper.querySelector('[data-combobox-input]');
    const hidden = wrapper.querySelector('[data-combobox-value]');
    const list = wrapper.querySelector('[role="listbox"]');
    const empty = wrapper.querySelector('.combobox-empty');
    const options = JSON.parse(wrapper.dataset.comboboxOptions || '[]');
    if (!input || !hidden || !list || !window.AtlasFormUtils) return;
    let activeIndex = -1;

    const visibleOptions = () => [...list.querySelectorAll('[data-combobox-option]')];
    const close = () => {
      list.hidden = true;
      input.setAttribute('aria-expanded', 'false');
      input.removeAttribute('aria-activedescendant');
      activeIndex = -1;
    };
    const renderOptions = query => {
      const matches = AtlasFormUtils.filterComboboxOptions(options, query);
      list.innerHTML = matches.map(option => {
        const index = options.findIndex(item => item.id === option.id);
        const selected = String(hidden.value) === String(option.id);
        return `<div id="${list.id}-${index}" role="option" aria-selected="${selected}" data-combobox-option data-value="${escapeHTML(option.id)}">${escapeHTML(option.name)}</div>`;
      }).join('');
      if (empty) empty.hidden = matches.length > 0;
      activeIndex = -1;
    };
    const setActive = index => {
      const items = visibleOptions();
      if (!items.length) return;
      activeIndex = (index + items.length) % items.length;
      items.forEach((item, itemIndex) => item.classList.toggle('is-active', itemIndex === activeIndex));
      input.setAttribute('aria-activedescendant', items[activeIndex].id);
      items[activeIndex].scrollIntoView?.({ block: 'nearest' });
    };
    const choose = item => {
      if (!item) return;
      hidden.value = item.dataset.value;
      input.value = item.textContent;
      input.setCustomValidity('');
      input.removeAttribute('aria-invalid');
      close();
      hidden.dispatchEvent(new Event('change', { bubbles: true }));
    };
    const open = () => {
      renderOptions(input.value);
      list.hidden = false;
      input.setAttribute('aria-expanded', 'true');
    };

    if (input.required && !hidden.value) input.setCustomValidity('Choose an option from the list.');
    input.addEventListener('focus', open);
    input.addEventListener('input', () => {
      hidden.value = '';
      input.setCustomValidity(input.value ? 'Choose an option from the list.' : '');
      input.setAttribute('aria-invalid', 'true');
      renderOptions(input.value);
      list.hidden = false;
      input.setAttribute('aria-expanded', 'true');
    });
    input.addEventListener('keydown', event => {
      const items = visibleOptions();
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        if (list.hidden) open();
        const nextItems = visibleOptions();
        if (nextItems.length) setActive(activeIndex + (event.key === 'ArrowDown' ? 1 : -1));
        event.preventDefault();
      } else if (event.key === 'Enter' && !list.hidden) {
        const active = visibleOptions()[activeIndex];
        if (active) choose(active);
        else if (items.length === 1) choose(items[0]);
        event.preventDefault();
      } else if (event.key === 'Escape' && !list.hidden) {
        input.value = options.find(option => String(option.id) === String(hidden.value))?.name || '';
        input.setCustomValidity('');
        input.removeAttribute('aria-invalid');
        close();
        event.preventDefault();
      }
    });
    list.addEventListener('mousedown', event => {
      if (event.target.closest('[data-combobox-option]')) event.preventDefault();
    });
    list.addEventListener('click', event => choose(event.target.closest('[data-combobox-option]')));
    input.addEventListener('blur', () => {
      window.setTimeout(() => {
        if (wrapper.contains(document.activeElement)) return;
        if (input.value && !hidden.value) input.setAttribute('aria-invalid', 'true');
        close();
      }, 100);
    });
  });
}

function bindInlineValidation() {
  if (window.inlineValidationBound) return;
  const isValidatable = control => control instanceof HTMLInputElement ||
    control instanceof HTMLSelectElement || control instanceof HTMLTextAreaElement;
  const labelFor = control => control.labels?.[0]?.textContent.trim().replace(/\s+/g, ' ').toLocaleLowerCase() || 'this field';
  const errorMessage = control => {
    if (control.validity.valueMissing) return control instanceof HTMLSelectElement ? `Choose ${labelFor(control)}.` : `Enter ${labelFor(control)}.`;
    if (control.validity.typeMismatch && control.type === 'email') return 'Enter a valid email address.';
    if (control.validity.rangeUnderflow || control.validity.rangeOverflow) return `Choose a value within the allowed range for ${labelFor(control)}.`;
    return control.validationMessage || `Check ${labelFor(control)}.`;
  };
  const showError = control => {
    if (!isValidatable(control) || control.type === 'hidden' || control.type === 'checkbox' || control.type === 'radio') return;
    control.setAttribute('aria-invalid', 'true');
    const container = control.closest('.field, .setting-row') || control.parentElement;
    if (!container) return;
    let error = [...container.querySelectorAll('[data-field-error]')].find(item => item.dataset.fieldError === control.id);
    if (!error) {
      error = document.createElement('p');
      error.className = 'field-error';
      error.id = `${control.id}-error`;
      error.dataset.fieldError = control.id;
      error.setAttribute('role', 'alert');
      control.insertAdjacentElement('afterend', error);
    }
    error.textContent = errorMessage(control);
    const describedBy = new Set((control.getAttribute('aria-describedby') || '').split(/\s+/).filter(Boolean));
    describedBy.add(error.id);
    control.setAttribute('aria-describedby', [...describedBy].join(' '));
  };
  const clearError = control => {
    if (!isValidatable(control) || !control.checkValidity()) return;
    if (control.getAttribute('aria-invalid') === 'true') control.setAttribute('aria-invalid', 'false');
    const error = [...(control.closest('.field, .setting-row')?.querySelectorAll('[data-field-error]') || [])]
      .find(item => item.dataset.fieldError === control.id);
    if (error) {
      control.setAttribute('aria-describedby', (control.getAttribute('aria-describedby') || '')
        .split(/\s+/).filter(id => id && id !== error.id).join(' '));
      error.remove();
    }
  };
  document.addEventListener('invalid', event => showError(event.target), true);
  document.addEventListener('focusout', event => {
    const control = event.target;
    if (!isValidatable(control)) return;
    if (!control.checkValidity()) showError(control);
    else if (control.value) {
      clearError(control);
      control.setAttribute('aria-invalid', 'false');
    }
  }, true);
  document.addEventListener('input', event => clearError(event.target), true);
  document.addEventListener('change', event => clearError(event.target), true);
  window.inlineValidationBound = true;
}

function bindPageInteractions() {
  bindSearchableComboboxes();
  bindInlineValidation();
  const preferredSubjectFilter = document.querySelector('[data-preferred-subject-filter]');
  preferredSubjectFilter?.addEventListener('input', event => {
    const options = JSON.parse(event.currentTarget.dataset.options || '[]');
    const matches = new Set(AtlasFormUtils.filterComboboxOptions(options, event.currentTarget.value).map(option => option.id));
    let visibleCount = 0;
    document.querySelectorAll('[data-preferred-subject-option]').forEach(label => {
      label.hidden = !matches.has(label.dataset.preferredSubjectOption);
      if (!label.hidden) visibleCount += 1;
    });
    const empty = document.querySelector('[data-preferred-subject-empty]');
    if (empty) empty.hidden = visibleCount > 0;
  });
  document.querySelectorAll('[data-settings-form]').forEach(form => {
    ['input', 'change'].forEach(eventName => form.addEventListener(eventName, event => {
      if (event.target.matches('button, [type="submit"], [type="hidden"], [data-preferred-subject-filter]')) return;
      form.classList.add('is-dirty');
      const message = form.querySelector('[data-unsaved-message]');
      if (message) message.hidden = false;
    }));
  });
  if (!window.settingsDirtyWarningBound) {
    window.addEventListener('beforeunload', event => {
      if (!document.querySelector('[data-settings-form].is-dirty')) return;
      event.preventDefault();
      event.returnValue = '';
    });
    window.settingsDirtyWarningBound = true;
  }
  document.querySelectorAll('[data-ai-new]').forEach(button => button.addEventListener('click', () => {
    aiConversationId = ''; aiConversation = []; aiLastError = null; aiInputValue = ''; render();
  }));
  document.querySelectorAll('[data-ai-open]').forEach(button => button.addEventListener('click', () => openAIConversation(button.dataset.aiOpen)));
  document.querySelector('[data-ai-history-toggle]')?.addEventListener('click', () => { aiHistoryMobileOpen = !aiHistoryMobileOpen; render(); });
  document.querySelector('[data-ai-export]')?.addEventListener('click', async () => {
    const format = (window.prompt('Export format: json or markdown', 'json') || 'json').toLowerCase() === 'markdown' ? 'markdown' : 'json';
    const conversations = await AtlasAI.listConversations();
    if (conversations.error && !conversations.offline) { showToast('Your chat export could not be loaded.', 'warning'); return; }
    const allMessages = [];
    for (const conversation of conversations.data || []) { const result = await AtlasAI.loadMessages(conversation.id); (result.data || []).forEach((message) => allMessages.push({ ...message, conversation_title: conversation.title })); }
    await AtlasAI.exportConversation(allMessages, format); showToast('Your Atlas AI history was exported.', 'success');
  });
  document.getElementById('ai-history-search')?.addEventListener('input', (event) => {
    aiHistorySearch = event.target.value; aiCloudConversationsLoaded = true; aiSearchResults = []; render(); document.getElementById('ai-history-search')?.focus();
    window.clearTimeout(aiHistorySearchTimer); aiHistorySearchTimer = window.setTimeout(async () => { if (!aiHistorySearch.trim()) return; aiSearchLoading = true; render(); const result = await AtlasAI.searchMessages(aiHistorySearch); aiSearchResults = result.data || []; aiSearchLoading = false; render(); }, 350);
  });
  document.querySelectorAll('[data-ai-rename]').forEach(button => button.addEventListener('click', async () => {
    const current = aiCloudConversations.find(item => item.id === button.dataset.aiRename);
    const title = window.prompt('Conversation title:', current?.title || 'New conversation');
    if (!title) return;
    const result = await AtlasAI.renameConversation(button.dataset.aiRename, title);
    if (result.error) showToast('Conversation could not be renamed.', 'warning'); else { aiCloudConversationsLoaded = false; loadAIConversations(); }
  }));
  document.querySelectorAll('[data-ai-delete]').forEach(button => button.addEventListener('click', async () => {
    if (!window.confirm('Delete this conversation? This cannot be undone.')) return;
    const result = await AtlasAI.deleteConversation(button.dataset.aiDelete);
    if (result.error) showToast('Conversation could not be deleted.', 'warning');
    else { if (aiConversationId === button.dataset.aiDelete) { aiConversationId = ''; aiConversation = []; } aiCloudConversationsLoaded = false; loadAIConversations(); render(); }
  }));
  document.querySelectorAll('[data-ai-copy]').forEach(button => button.addEventListener('click', async () => {
    const bubble = button.closest('.ai-message-bubble');
    const copy = bubble ? [...bubble.childNodes].filter(node => node !== button && node.nodeType === Node.TEXT_NODE).map(node => node.textContent).join('') || bubble.innerText.replace('Copy', '').trim() : '';
    try { await navigator.clipboard.writeText(copy); showToast('Response copied.', 'success'); } catch { showToast('Copy is unavailable in this browser.', 'warning'); }
  }));
  document.querySelector('[data-ai-stop]')?.addEventListener('click', () => { aiRequestToken += 1; aiAbortController?.abort(); aiAbortController = null; aiPending = false; aiLastError = 'Generation stopped before the answer was saved.'; render(); });
  document.querySelector('[data-ai-retry]')?.addEventListener('click', () => { aiInputValue = aiLastQuestion; aiLastError = null; render(); document.querySelector('[data-ai-send]')?.click(); });
  document.querySelectorAll('[data-analytics-filter]').forEach(control => control.addEventListener('change', () => {
    const key = control.dataset.analyticsFilter;
    analyticsFilters[key] = control.value;
    if (key === 'levelId') {
      analyticsFilters.subjectId = 'all';
      analyticsFilters.topicId = 'all';
    } else if (key === 'subjectId') {
      analyticsFilters.topicId = 'all';
    }
    render();
  }));
  const builderSearch = document.getElementById('builder-search');
  builderSearch?.addEventListener('input', event => {
    quizBuilderSearch = event.target.value;
    const position = event.target.selectionStart;
    render();
    const next = document.getElementById('builder-search');
    next?.focus();
    next?.setSelectionRange(position, position);
  });
  document.querySelectorAll('[data-builder-select]').forEach(control => control.addEventListener('change', () => {
    initializeQuizBuilder();
    const draft = quizBuilderDraft;
    const key = control.dataset.builderSelect;
    const value = control.value;
    if (key === 'levelId') {
      draft.levelId = value;
      draft.curriculumId = AtlasEducation.getCurricula(value)[0]?.id || '';
      draft.gradeId = AtlasEducation.getGrades(value, draft.curriculumId)[0]?.id || '';
      draft.combinationId = '';
      draft.subjectId = defaultBuilderSubject(getBuilderSubjects(draft.levelId, draft.curriculumId, draft.gradeId), draft.gradeId)?.id || '';
      draft.topicId = '';
    } else if (key === 'curriculumId') {
      draft.curriculumId = value;
      draft.gradeId = AtlasEducation.getGrades(draft.levelId, value)[0]?.id || '';
      draft.combinationId = '';
      draft.subjectId = defaultBuilderSubject(getBuilderSubjects(draft.levelId, draft.curriculumId, draft.gradeId), draft.gradeId)?.id || '';
      draft.topicId = '';
    } else if (key === 'gradeId') {
      draft.gradeId = value;
      draft.subjectId = defaultBuilderSubject(getBuilderSubjects(draft.levelId, draft.curriculumId, value), value)?.id || '';
      draft.topicId = '';
    } else if (key === 'subjectId') {
      draft.subjectId = value;
      draft.topicId = '';
    } else if (key === 'topicId') draft.topicId = value;
    else if (key === 'timeLimit') draft.timeLimit = Number(value);
    else if (key === 'mode') draft.mode = value;
    else if (key === 'difficulty') draft.difficulty = value;
    else if (key === 'questionType') draft.questionType = value;
    else if (key === 'countryId') draft.countryId = value;
    draft.preview = false;
    quizBuilderPreviewQuestions = [];
    render();
  }));
  document.querySelector('[data-builder-number="questionCount"]')?.addEventListener('input', event => {
    quizBuilderDraft.questionCount = Math.max(1, Number(event.target.value) || 1);
    quizBuilderDraft.preview = false;
    quizBuilderPreviewQuestions = [];
    document.querySelector('.quiz-preview')?.remove();
    document.querySelector('[data-start-generated]')?.setAttribute('disabled', '');
    const pool = builderQuestionPool();
    const difficulty = adaptiveDifficulty(pool, quizBuilderDraft);
    const eligibleCount = pool.filter(item => item.difficulty === difficulty).length;
    const previewButton = document.querySelector('[data-preview-generated]');
    if (previewButton) previewButton.toggleAttribute('disabled', !eligibleCount || quizBuilderDraft.questionCount > eligibleCount);
    const availability = document.querySelector('.quiz-bank-availability');
    if (availability) {
      const matchingCount = pool.length;
      availability.textContent = !matchingCount
        ? 'No questions match this exact selection yet.'
        : `${matchingCount} matching sample question${matchingCount === 1 ? '' : 's'} available · ${quizBuilderDraft.questionCount > eligibleCount ? `You requested ${quizBuilderDraft.questionCount}, but only ${eligibleCount} question${eligibleCount === 1 ? '' : 's'} match this selection.` : `${quizBuilderDraft.questionCount} question${quizBuilderDraft.questionCount === 1 ? '' : 's'} can be used from this selection.`}`;
    }
  });
  document.querySelector('[data-use-all-questions]')?.addEventListener('click', () => {
    const pool = builderQuestionPool();
    const difficulty = adaptiveDifficulty(pool, quizBuilderDraft);
    const eligibleCount = pool.filter(item => item.difficulty === difficulty).length;
    if (!eligibleCount) {
      showToast('No questions are available for this selection yet.', 'warning');
      return;
    }
    quizBuilderDraft.questionCount = eligibleCount;
    quizBuilderDraft.preview = false;
    quizBuilderPreviewQuestions = [];
    render();
  });
  document.querySelector('[data-builder-feedback]')?.addEventListener('change', event => {
    quizBuilderDraft.immediateFeedback = event.target.checked;
  });
  document.querySelector('[data-preview-generated]')?.addEventListener('click', () => {
    if (hasPremiumBuilderSettings()) {
      openMembershipGate(quizBuilderDraft.questionType !== 'multiple-choice' ? 'fullQuestionBank' : 'advancedQuizStudio');
      return;
    }
    const pool = builderQuestionPool();
    const difficulty = adaptiveDifficulty(pool, quizBuilderDraft);
    const eligible = pool.filter(item => item.difficulty === difficulty);
    for (let index = eligible.length - 1; index > 0; index -= 1) {
      const swapIndex = Math.floor(Math.random() * (index + 1));
      [eligible[index], eligible[swapIndex]] = [eligible[swapIndex], eligible[index]];
    }
    const requestedCount = Math.max(1, Number(quizBuilderDraft.questionCount) || 1);
    if (requestedCount > eligible.length) {
      showToast(`You requested ${requestedCount} questions, but only ${eligible.length} are available for this selection.`, 'warning');
      return;
    }
    quizBuilderPreviewQuestions = eligible.slice(0, requestedCount);
    quizBuilderDraft.preview = true;
    render();
  });
  document.querySelector('[data-start-generated]')?.addEventListener('click', startGeneratedQuiz);
  document.querySelectorAll('[data-search-result]').forEach(button => button.addEventListener('click', () => {
    const [gradeId, subjectId, topicId] = button.dataset.searchResult.split('|');
    const grade = AtlasEducation.getById(AtlasEducation.grades, gradeId);
    if (!grade) {
      showToast('This learning topic is no longer available.', 'warning');
      return;
    }
    const combination = AtlasEducation.pathways.flatMap(pathway => pathway.combinations)
      .find(item => item.subjectIds.includes(subjectId));
    quizBuilderDraft = {
      ...quizBuilderDraft,
      countryId: 'KE', levelId: grade.levelId, curriculumId: grade.curriculumId,
      gradeId, subjectId, topicId, combinationId: combination?.id || '',
      difficulty: 'beginner', questionType: 'all', questionCount: 5, preview: false
    };
    quizBuilderPreviewQuestions = [];
    navigate('quiz-builder');
  }));
  document.querySelectorAll('[data-practice-topic]').forEach(button => button.addEventListener('click', () => {
    const preference = educationPreferences();
    initializeQuizBuilder();
    const subject = getBuilderSubjects(preference.levelId, preference.curriculumId, preference.gradeId)
      .find(item => item.id === preference.subjectId);
    if (!subject?.topics.some(item => item.id === button.dataset.practiceTopic)) {
      showToast('This topic is not available in the selected learning context.', 'warning');
      return;
    }
    quizBuilderDraft = {
      ...quizBuilderDraft, countryId: preference.countryId === 'KE' ? 'KE' : 'OTHER',
      levelId: preference.levelId, curriculumId: preference.curriculumId, gradeId: preference.gradeId,
      subjectId: preference.subjectId, topicId: button.dataset.practiceTopic,
      combinationId: preference.combinationId || '', difficulty: 'beginner',
      questionType: 'all', questionCount: 5, preview: false
    };
    quizBuilderPreviewQuestions = [];
    navigate('quiz-builder');
  }));
  document.querySelectorAll('[data-edit-bank-question]').forEach(button => button.addEventListener('click', () => {
    if (!membershipAccess('fullQuestionBank').allowed) { openMembershipGate('fullQuestionBank'); return; }
    bankQuestionEditId = button.dataset.editBankQuestion;
    render();
  }));
  document.querySelectorAll('[data-delete-bank-question]').forEach(button => button.addEventListener('click', () => {
    if (!membershipAccess('fullQuestionBank').allowed) { openMembershipGate('fullQuestionBank'); return; }
    const id = button.dataset.deleteBankQuestion;
    if (bankQuestionDeleteConfirmId !== id) {
      bankQuestionDeleteConfirmId = id;
      showToast('Select Remove again to confirm removing this custom question.', 'warning');
      return;
    }
    const previous = state.customQuestions;
    state.customQuestions = previous.filter(item => item.id !== id);
    bankQuestionDeleteConfirmId = null;
    if (persist()) {
      quizBuilderDraft.preview = false;
      quizBuilderPreviewQuestions = [];
      render();
    }
    else {
      state.customQuestions = previous;
      bankQuestionDeleteConfirmId = id;
    }
  }));
  document.querySelector('[data-cancel-bank-edit]')?.addEventListener('click', () => {
    if (!membershipAccess('fullQuestionBank').allowed) { openMembershipGate('fullQuestionBank'); return; }
    bankQuestionEditId = null;
    render();
  });
  const questionManager = document.getElementById('bank-question-form');
  document.querySelector('.question-manager')?.addEventListener('toggle', event => {
    if (event.currentTarget.open && !membershipAccess('fullQuestionBank').allowed) {
      event.currentTarget.open = false;
      openMembershipGate('fullQuestionBank');
      return;
    }
    bankQuestionManagerOpen = event.currentTarget.open;
  });
  questionManager?.addEventListener('change', event => {
    if (!(event.target instanceof HTMLSelectElement)) return;
    const form = questionManager;
    if (event.target.name === 'educationLevelId') {
      const curricula = AtlasEducation.getCurricula(event.target.value);
      form.elements.curriculumId.innerHTML = curricula.map(item => `<option value="${escapeHTML(item.id)}">${escapeHTML(item.name)}</option>`).join('');
      form.elements.curriculumId.value = curricula[0]?.id || '';
    }
    const levelId = String(form.elements.educationLevelId.value || '');
    const curriculumId = String(form.elements.curriculumId.value || '');
    if (['educationLevelId', 'curriculumId'].includes(event.target.name)) {
      const grades = AtlasEducation.getGrades(levelId, curriculumId);
      form.elements.gradeId.innerHTML = grades.map(item => `<option value="${escapeHTML(item.id)}">${escapeHTML(item.name)}</option>`).join('');
    }
    if (['educationLevelId', 'curriculumId', 'gradeId'].includes(event.target.name)) {
      const gradeId = String(form.elements.gradeId.value || '');
      const subjects = levelId === 'university'
        ? AtlasEducation.university.flatMap(faculty => faculty.programmes).flatMap(programme => programme.units).filter(item => item.academicYearId === gradeId)
        : AtlasEducation.getSubjectsForGrade(gradeId);
      form.elements.subjectId.innerHTML = subjects.map(item => `<option value="${escapeHTML(item.id)}">${escapeHTML(item.name)}</option>`).join('');
    }
    if (['educationLevelId', 'curriculumId', 'gradeId', 'subjectId'].includes(event.target.name)) {
      const subject = [...AtlasEducation.subjects, ...AtlasEducation.university.flatMap(faculty => faculty.programmes).flatMap(programme => programme.units)]
        .find(item => item.id === form.elements.subjectId.value);
      form.elements.topicId.innerHTML = (subject?.topics || []).map(item => `<option value="${escapeHTML(item.id)}">${escapeHTML(item.name)}</option>`).join('');
    }
  });
  questionManager?.addEventListener('submit', event => {
    event.preventDefault();
    if (!membershipAccess('fullQuestionBank').allowed) { openMembershipGate('fullQuestionBank'); return; }
    const values = new FormData(questionManager);
    const id = bankQuestionEditId || AtlasQuestionBank.newId();
    const levelId = String(values.get('educationLevelId') || '');
    const curriculumId = String(values.get('curriculumId') || '');
    const gradeId = String(values.get('gradeId') || '');
    const grade = AtlasEducation.getById(AtlasEducation.grades, gradeId);
    const subjects = levelId === 'university'
      ? AtlasEducation.university.flatMap(faculty => faculty.programmes).flatMap(programme => programme.units).filter(item => item.academicYearId === gradeId)
      : AtlasEducation.getSubjectsForGrade(gradeId);
    const subject = subjects.find(item => item.id === values.get('subjectId'));
    if (!grade || !subject || grade.levelId !== levelId || grade.curriculumId !== curriculumId ||
      (levelId === 'university' && subject.academicYearId !== gradeId) ||
      !subject.topics.some(item => item.id === values.get('topicId'))) {
      showToast('Select a grade, subject and topic that belong together.', 'warning');
      return;
    }
    const rawAnswer = String(values.get('correctAnswer') || '').trim();
    const type = String(values.get('type') || '');
    const correctAnswer = type === 'multiple-answer' || type === 'short-answer'
      ? rawAnswer.split('|').map(item => item.trim()).filter(Boolean)
      : type === 'numerical' ? Number(rawAnswer) : rawAnswer;
    const item = {
      id, countryId: String(values.get('countryId') || ''),
      curriculumId, educationLevelId: levelId, gradeId, subjectId: subject.id,
      topicId: String(values.get('topicId') || ''), difficulty: String(values.get('difficulty') || ''),
      type, prompt: String(values.get('prompt') || ''), instructions: String(values.get('instructions') || ''),
      options: String(values.get('options') || '').split(/\r?\n/).map(option => option.trim()).filter(Boolean),
      correctAnswer, explanation: String(values.get('explanation') || ''),
      tolerance: Number(values.get('tolerance') || 0),
      keywords: String(values.get('keywords') || '').split(',').map(keyword => keyword.trim()).filter(Boolean),
      source: 'custom', sample: true
    };
    const existing = [...AtlasQuestionBank.questions, ...state.customQuestions];
    const validation = bankQuestionEditId
      ? AtlasQuestionBank.updateQuestion(bankQuestionEditId, item, existing)
      : AtlasQuestionBank.createQuestion(item, existing);
    if (!validation.valid) {
      showToast(validation.error, 'warning');
      return;
    }
    const previous = state.customQuestions;
    state.customQuestions = bankQuestionEditId
      ? state.customQuestions.map(question => question.id === bankQuestionEditId ? validation.question : question)
      : [...state.customQuestions, validation.question];
    if (!persist()) {
      state.customQuestions = previous;
      return;
    }
    bankQuestionEditId = null;
    quizBuilderDraft.preview = false;
    quizBuilderPreviewQuestions = [];
    showToast('Question saved to the local sample question bank.', 'success');
    render();
  });
  const educationSearch = (id, update) => {
    const input = document.getElementById(id);
    if (!input) return;
    input.addEventListener('input', event => {
      update(event.target.value);
      const position = event.target.selectionStart;
      render();
      const next = document.getElementById(id);
      next?.focus();
      next?.setSelectionRange(position, position);
    });
  };
  educationSearch('education-subject-search', value => { educationSearchQuery = value; });
  educationSearch('education-topic-search', value => { educationTopicSearchQuery = value; });
  document.querySelectorAll('[data-learning-stage]').forEach(card => card.addEventListener('click', () =>
    selectLearningStage(card.dataset.learningStage)
  ));
  document.querySelectorAll('[data-education-level]').forEach(card => card.addEventListener('click', () => selectEducationLevel(card.dataset.educationLevel)));
  document.querySelectorAll('[data-education-curriculum]').forEach(card => card.addEventListener('click', () => selectEducationCurriculum(card.dataset.educationCurriculum)));
  document.querySelectorAll('[data-education-grade]').forEach(card => card.addEventListener('click', () => selectEducationGrade(card.dataset.educationGrade)));
  document.querySelectorAll('[data-education-pathway]').forEach(card => card.addEventListener('click', () => selectEducationPathway(card.dataset.educationPathway)));
  document.querySelectorAll('[data-education-combination]').forEach(card => card.addEventListener('click', () => selectEducationCombination(card.dataset.educationCombination)));
  document.querySelectorAll('[data-education-faculty]').forEach(card => card.addEventListener('click', () => selectEducationFaculty(card.dataset.educationFaculty)));
  document.querySelectorAll('[data-education-programme]').forEach(card => card.addEventListener('click', () => selectEducationProgramme(card.dataset.educationProgramme)));
  document.querySelectorAll('[data-education-year]').forEach(card => card.addEventListener('click', () => selectEducationGrade(card.dataset.educationYear)));
  document.querySelectorAll('[data-education-semester]').forEach(card => card.addEventListener('click', () => selectEducationSemester(card.dataset.educationSemester)));
  document.querySelectorAll('[data-education-subject]').forEach(card => card.addEventListener('click', () => openEducationSubject(card.dataset.educationSubject)));
  document.querySelectorAll('[data-recent-subject]').forEach(card => card.addEventListener('click', () => openRecentEducationSubject(card.dataset.recentSubject)));
  document.querySelectorAll('[data-education-topic]').forEach(card => card.addEventListener('click', () => openEducationTopic(card.dataset.educationTopic)));
  document.querySelectorAll('[data-education-catalogue-topic]').forEach(button => button.addEventListener('click', () => {
    const topic = SubjectCatalogue.getTopic(button.dataset.educationCatalogueTopic);
    if (!topic) { showToast('This textbook section is unavailable.', 'warning'); return; }
    educationCatalogueTopicId = topic.id;
    educationStage = 'catalogue-topic';
    render();
  }));
  document.querySelectorAll('[data-open-textbook-practice]').forEach(button => button.addEventListener('click', () => {
    educationStage = 'catalogue-practice';
    render();
  }));
  document.querySelectorAll('[data-back-to-textbook-notes]').forEach(button => button.addEventListener('click', () => {
    educationStage = 'catalogue-topic';
    render();
  }));
  document.querySelectorAll('[data-textbook-check]').forEach(button => button.addEventListener('click', () => {
    const question = button.closest('[data-textbook-question]');
    const feedback = question?.querySelector('[data-textbook-feedback]');
    const selectedAnswer = question?.querySelector('input[type="radio"]:checked');
    if (!question || !feedback) return;
    if (!selectedAnswer) {
      feedback.textContent = 'Choose an answer first, then check it.';
      feedback.hidden = false;
      feedback.dataset.result = 'pending';
      return;
    }
    const correct = selectedAnswer.value === question.dataset.correctAnswer;
    feedback.textContent = correct
      ? 'Correct! ' + (question.dataset.answerExplanation || '')
      : 'Not quite. Review the worked answer below and try another question.';
    feedback.hidden = false;
    feedback.dataset.result = correct ? 'correct' : 'incorrect';
  }));
  document.querySelectorAll('[data-back-to-education-textbook]').forEach(button => button.addEventListener('click', () => {
    educationCatalogueTopicId = '';
    educationStage = 'subject';
    render();
  }));
  document.querySelectorAll('[data-toggle-textbook-bookmark]').forEach(button => button.addEventListener('click', () => {
    const textbook = SubjectCatalogue.getSubject(button.dataset.toggleTextbookBookmark);
    if (!textbook) return;
    const saved = SubjectCatalogue.toggleBookmark(textbook.id, 'subject', textbook.name);
    showToast(saved ? 'Textbook saved.' : 'Textbook removed from saved items.', 'success');
    render();
  }));
  document.querySelectorAll('[data-education-grade-tab]').forEach(button => button.addEventListener('click', () => switchEducationGrade(button.dataset.educationGradeTab)));
  document.querySelectorAll('[data-topic-sublevel]').forEach(button => button.addEventListener('click', () => {
    selectedTopicDifficulty = button.dataset.topicSublevel;
    render();
  }));
  document.querySelectorAll('[data-start-topic-quiz]').forEach(button => button.addEventListener('click', () =>
    startTopicQuiz(button.dataset.startTopicQuiz, button.dataset.topicMode)
  ));
  document.querySelectorAll('[data-next-up-topic]').forEach(button => button.addEventListener('click', () => {
    const levels = AtlasSubjectLearning.difficultyOrder;
    const currentIndex = levels.indexOf(button.dataset.nextUpDifficulty);
    const answered = quizSession?.answers?.filter(answer => bankResponseComplete(answer?.response)) || [];
    const accuracy = answered.length
      ? answered.filter(answer => answer.correct).length / answered.length
      : 0;
    selectedTopicDifficulty = accuracy >= 0.7 && currentIndex >= 0 && currentIndex < levels.length - 1
      ? levels[currentIndex + 1]
      : levels[Math.max(0, currentIndex)];
    startTopicQuiz(button.dataset.nextUpTopic, 'quick10');
  }));
  document.querySelectorAll('[data-review-topic]').forEach(button => button.addEventListener('click', () =>
    startTopicReview(button.dataset.reviewTopic)
  ));
  document.querySelectorAll('[data-retry-question-content]').forEach(button => button.addEventListener('click', () => {
    const selected = educationSelectedItem();
    if (selected) {
      questionContentErrors.delete(questionSetKey(educationPreferences().levelId, selected.id));
      loadEducationQuestionData(selected);
    }
  }));
  document.querySelectorAll('[data-education-back]').forEach(button => button.addEventListener('click', () => backEducation(button.dataset.educationBack)));
  const educationForm = document.getElementById('education-preferences-form');
  educationForm?.addEventListener('change', event => {
    const control = event.target;
    if (!(control instanceof HTMLSelectElement) && !control.matches('[data-combobox-value]')) return;
    educationSettingsDraft = structuredClone(educationSettingsDraft || state.profile.education);
    const draft = educationSettingsDraft;
    switch (control.name) {
      case 'country':
        draft.countryId = control.value === 'KE' ? 'KE' : 'OTHER';
        draft.countryName = control.value === 'KE' ? 'Kenya' : '';
        break;
      case 'level':
        draft.levelId = control.value;
        Object.assign(draft, { curriculumId: '', gradeId: '', academicYearId: '', pathwayId: '', combinationId: '', facultyId: '', programmeId: '', semesterId: '', preferredSubjectIds: [] });
        break;
      case 'curriculum':
        draft.curriculumId = control.value;
        Object.assign(draft, { gradeId: '', academicYearId: '', pathwayId: '', combinationId: '', facultyId: '', programmeId: '', semesterId: '', preferredSubjectIds: [] });
        break;
      case 'grade':
        draft.gradeId = control.value;
        draft.academicYearId = draft.levelId === 'university' ? control.value : '';
        draft.semesterId = '';
        if (draft.levelId === 'university') {
          const validUnits = AtlasEducation.getUnits(draft.programmeId, draft.academicYearId, '');
          draft.preferredSubjectIds = draft.preferredSubjectIds.filter(id => validUnits.some(item => item.id === id));
        } else {
          const selectedCombination = AtlasEducation.pathways.flatMap(item => item.combinations).find(item => item.id === draft.combinationId);
          const validSubjects = AtlasEducation.getSubjectsForGrade(draft.gradeId, selectedCombination?.subjectIds || []).map(item => item.id);
          draft.preferredSubjectIds = draft.preferredSubjectIds.filter(id => validSubjects.includes(id));
        }
        break;
      case 'pathway':
        draft.pathwayId = control.value;
        Object.assign(draft, { combinationId: '', gradeId: '', preferredSubjectIds: [] });
        break;
      case 'combination':
        draft.combinationId = control.value;
        Object.assign(draft, { gradeId: '', preferredSubjectIds: [] });
        break;
      case 'faculty':
        draft.facultyId = control.value;
        Object.assign(draft, { programmeId: '', academicYearId: '', gradeId: '', semesterId: '', preferredSubjectIds: [] });
        break;
      case 'programme':
        draft.programmeId = control.value;
        Object.assign(draft, { academicYearId: '', gradeId: '', semesterId: '', preferredSubjectIds: [] });
        break;
      case 'semester':
        draft.semesterId = control.value;
        break;
      default:
        return;
    }
    render();
  });
  educationForm?.addEventListener('submit', event => {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    const draft = educationSettingsDraft || structuredClone(state.profile.education);
    const countryId = values.get('country') === 'KE' ? 'KE' : 'OTHER';
    const countryName = countryId === 'KE' ? 'Kenya' : String(values.get('countryName') || '').trim().slice(0, 80);
    if (countryId !== 'KE' && !countryName) {
      showToast('Enter the country name before saving your education preferences.', 'warning');
      return;
    }
    const levelId = String(values.get('level') || '');
    const curriculumId = String(values.get('curriculum') || '');
    const gradeId = String(values.get('grade') || '');
    const patch = {
      countryId, countryName, levelId, curriculumId, gradeId,
      academicYearId: levelId === 'university' ? gradeId : '',
      preferredSubjectIds: values.getAll('preferredSubjectIds').map(String),
      pathwayId: String(values.get('pathway') || ''),
      combinationId: String(values.get('combination') || ''),
      facultyId: String(values.get('faculty') || ''),
      programmeId: String(values.get('programme') || ''),
      semesterId: String(values.get('semester') || ''),
      subjectId: '', topicId: ''
    };
    if (saveEducationPreferences(patch, 'Education preferences saved. Your quiz progress and achievements are unchanged.')) {
      educationSettingsDraft = null;
      educationStage = null;
      render();
    }
  });
  const search = document.getElementById('quiz-search');
  if (search) search.addEventListener('input', event => { searchQuery = event.target.value; const position = search.selectionStart; render(); const next = document.getElementById('quiz-search'); next.focus(); next.setSelectionRange(position, position); });
  document.getElementById('setting-theme')?.addEventListener('change', event => { state.settings.theme = event.target.value; persist(); render(); showToast('Theme preference saved.', 'success'); });
  document.getElementById('setting-font-size')?.addEventListener('input', event => { state.settings.fontSize = Number(event.target.value); persist(); applyPreferences(); document.getElementById('font-size-value').textContent = `${state.settings.fontSize}px`; });
  document.getElementById('engagement-settings-form')?.addEventListener('submit', event => {
    event.preventDefault();
    void saveEngagementSettings(event.currentTarget);
  });
  document.getElementById('exam-plan-form')?.addEventListener('submit', event => {
    event.preventDefault();
    void saveExamPlanFromForm(event.currentTarget);
  });
  document.querySelector('[data-clear-exam-plan]')?.addEventListener('click', () => void clearExamPlan());
  document.querySelector('[data-export-my-data]')?.addEventListener('click', () => void exportLearningData());
  document.querySelectorAll('[data-setting-toggle]').forEach(button => button.addEventListener('click', () => {
    const key = button.dataset.settingToggle;
    state.settings[key] = !state.settings[key];
    persist();
    render();
    const settingLabel = key === 'sound' ? 'Answer sound' : key === 'voiceFeedback' ? 'Spoken quiz feedback' : key === 'feedbackMuted' ? 'Quiz feedback mute' : key === 'notifications' ? 'Learning reminders preference' : key === 'reducedMotion' ? 'Reduced motion' : button.getAttribute('aria-label') || 'Learning helper';
    showToast(`${settingLabel} ${state.settings[key] ? 'enabled' : 'disabled'}.`, 'success');
  }));
  document.querySelector('[data-start-daily-challenge]')?.addEventListener('click', () => void startDailyChallenge());
  document.querySelector('[data-start-review]')?.addEventListener('click', startReviewSession);
  document.getElementById('leaderboard-category')?.addEventListener('change', event => { leaderboardCategory = event.target.value; render(); });
  document.querySelectorAll('[data-category-filter]').forEach(button => button.addEventListener('click', () => { selectedCategory = button.dataset.categoryFilter; render(); }));
  document.querySelectorAll('[data-leader-period]').forEach(button => button.addEventListener('click', () => { leaderboardPeriod = button.dataset.leaderPeriod; render(); }));
  document.querySelectorAll('[data-open-category]').forEach(card => {
    const open = () => { selectedCategory = card.dataset.openCategory; searchQuery = ''; navigate('explore'); };
    card.addEventListener('click', open);
    card.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); open(); } });
  });
  document.querySelectorAll('[data-bank-option]').forEach(button => button.addEventListener('click', () => {
    const question = quizSession?.questions[quizSession.current];
    if (!question || quizSession.kind !== 'bank') return;
    const value = button.dataset.bankOption;
    if (question.type === 'multiple-answer') {
      const current = Array.isArray(quizSession.responses[quizSession.current]) ? quizSession.responses[quizSession.current] : [];
      updateBankResponse(current.includes(value) ? current.filter(item => item !== value) : [...current, value]);
    } else updateBankResponse(value);
    render();
  }));
  document.getElementById('bank-typed-answer')?.addEventListener('input', event => {
    updateBankResponse(event.target.value);
    const position = event.target.selectionStart;
    render();
    const next = document.getElementById('bank-typed-answer');
    next?.focus();
    if (next && next.type !== 'number' && position !== null) next.setSelectionRange(position, position);
  });
  document.querySelectorAll('[data-bank-goto]').forEach(button => button.addEventListener('click', () => {
    if (!quizSession || quizSession.kind !== 'bank' || quizSession.finished) return;
    quizSession.current = Number(button.dataset.bankGoto);
    quizSession.confirming = false;
    render();
  }));
  document.querySelector('[data-bank-previous]')?.addEventListener('click', () => {
    if (!quizSession || quizSession.current <= 0) return;
    quizSession.current -= 1;
    quizSession.confirming = false;
    render();
  });
  document.querySelector('[data-bank-next]')?.addEventListener('click', () => {
    if (!quizSession || quizSession.finished) return;
    if (quizSession.unlimited) {
      if (!bankResponseComplete(quizSession.responses[quizSession.current])) return;
      recordEndlessAnswer();
      const next = AtlasQuizEngine.nextEndlessQuestion(
        quizSession.loopPool,
        quizSession.loopQuestionStats || state.questionStats,
        quizSession.loopState
      );
      if (!next.question) {
        showToast('No more questions are available in this practice bank.', 'warning');
        return;
      }
      quizSession.loopState = next.state;
      quizSession.current += 1;
      quizSession.questions.push(next.question);
      quizSession.responses.push(null);
      quizSession.confirming = false;
      render();
      return;
    }
    if (quizSession.current >= quizSession.questions.length - 1) return;
    quizSession.current += 1;
    quizSession.confirming = false;
    render();
  });
  document.querySelector('[data-end-unlimited]')?.addEventListener('click', () => finishQuiz(true));
  document.querySelector('[data-dismiss-quiz-hints]')?.addEventListener('click', () => {
    state.settings.quizHintsDismissed = true;
    if (quizSession) quizSession.showHints = false;
    persist();
    render();
  });
  document.querySelector('[data-bank-review]')?.addEventListener('click', () => {
    quizSession.review[quizSession.current] = !quizSession.review[quizSession.current];
    render();
  });
  document.querySelector('[data-bank-submit]')?.addEventListener('click', () => {
    if (!quizSession || quizSession.finished) return;
    quizSession.confirming = true;
    render();
  });
  document.querySelector('[data-confirm-bank-submit]')?.addEventListener('click', () => finishQuiz(true));
  document.querySelector('[data-cancel-bank-submit]')?.addEventListener('click', () => {
    quizSession.confirming = false;
    render();
  });
  document.querySelector('[data-quiz-exit]')?.addEventListener('click', () => {
    const returnPage = quizSession?.savedAttemptId ? 'profile' :
      (quizSession?.unlimited || ['quick-10', 'retry-mistakes'].includes(activeQuiz?.id) ? 'explore' : 'quiz-builder');
    if (quizSession?.kind === 'bank' && !quizSession.finished && (quizSession.answers.some(Boolean) || quizSession.responses.some(bankResponseComplete))) {
      if (window.confirm('Exit this quiz? Your current answers will not be scored or saved.')) navigate(returnPage);
      return;
    }
    navigate(returnPage);
  });
  document.querySelector('[data-bank-review-answers]')?.addEventListener('click', event => {
    const review = document.getElementById('bank-review-list');
    const hidden = !review.hidden;
    review.hidden = hidden;
    event.currentTarget.textContent = hidden ? 'Show answer review' : 'Hide answer review';
  });
  document.querySelectorAll('[data-open-attempt]').forEach(button => button.addEventListener('click', () => openSavedAttempt(button.dataset.openAttempt)));
  document.querySelectorAll('[data-answer]').forEach(button => button.addEventListener('click', () => answerQuestion(Number(button.dataset.answer))));
  document.querySelector('[data-quiz-next]')?.addEventListener('click', () => {
    if (!quizSession || quizSession.selected === null) return;
    if (quizSession.current === quizSession.questions.length - 1) { finishQuiz(); return; }
    quizSession.current += 1;
    quizSession.selected = null;
    render();
  });
  document.querySelector('[data-quiz-back]')?.addEventListener('click', () => {
    if (!quizSession || quizSession.current === 0) return;
    quizSession.current -= 1;
    quizSession.selected = quizSession.answers[quizSession.current]?.selected ?? null;
    render();
  });
  document.getElementById('timer-toggle')?.addEventListener('change', event => {
    quizSession.timerEnabled = event.target.checked;
    if (timerId) window.clearInterval(timerId);
    if (quizSession.timerEnabled && quizSession.remaining === 0) quizSession.remaining = activeQuiz.duration * 60;
    render();
    if (quizSession.timerEnabled) startTimer();
  });
  document.getElementById('voice-toggle')?.addEventListener('change', event => {
    state.settings.voiceFeedback = event.target.checked;
    if (!event.target.checked && typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    persist();
    render();
    showToast(`Voice feedback ${state.settings.voiceFeedback ? 'enabled' : 'disabled'}.`, 'success');
  });
  document.getElementById('quiz-difficulty')?.addEventListener('change', event => startQuiz(event.target.value));
  document.querySelector('[data-retry-quiz]')?.addEventListener('click', () => startQuiz(activeQuiz.id));
  document.querySelector('[data-retry-mistakes]')?.addEventListener('click', startMistakeRetry);
  document.querySelector('[data-share-quiz-result]')?.addEventListener('click', shareQuizResult);
  document.querySelector('[data-review-answers]')?.addEventListener('click', () => {
    const review = document.getElementById('review-list');
    review.hidden = !review.hidden;
    if (!review.hidden) review.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'nearest' });
  });
  document.querySelector('[data-clear-search]')?.addEventListener('click', () => { selectedCategory = 'all'; searchQuery = ''; render(); });
  document.querySelector('[data-scroll-edit]')?.addEventListener('click', () => document.getElementById('profile-edit').scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' }));
  document.querySelector('[data-scroll-plans]')?.addEventListener('click', () => document.getElementById('membership-plans').scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' }));
  document.querySelectorAll('.graduation-photo-frame img').forEach(image => image.addEventListener('error', () => {
    image.hidden = true;
    showToast('The graduation photo could not load. The Atlas Learn artwork is still available.', 'warning');
  }, { once: true }));
  document.querySelectorAll('.certificate-qr').forEach(image => image.addEventListener('error', () => {
    image.closest('.certificate-footer').classList.add('qr-unavailable');
    showToast('The QR image service is unavailable. Use the certificate ID to identify this local demo record.', 'warning');
  }, { once: true }));
  document.querySelectorAll('[data-profile-form]').forEach(profileForm => profileForm.addEventListener('submit', event => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    state.profile.name = String(form.get('name') || '').trim().slice(0, 40);
    state.profile.email = String(form.get('email') || '').trim().slice(0, 120);
    state.profile.avatar = initials(state.profile.name);
    persist();
    render();
    showToast(cloudSyncReady ? 'Your profile has been updated and will sync.' : 'Your guest profile has been updated on this device.', 'success');
  }));
  document.getElementById('demo-profile-form')?.addEventListener('submit', async event => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get('name') || '').trim();
    const email = String(form.get('email') || '').trim();
    const password = String(form.get('password') || '');
    const isCloud = Boolean(window.AtlasCloud?.isConfigured?.());

    if (!isCloud || authMode === 'signup') {
      if (name.length < 2) {
        showToast('Please enter a display name with at least 2 characters.', 'warning');
        return;
      }
    }
    if (email && !event.currentTarget.elements.email?.checkValidity()) {
      showToast('Please enter a valid email address.', 'warning');
      return;
    }
    if (isCloud) {
      if (!email) {
        showToast('Please enter your email address.', 'warning');
        return;
      }
      if (!password) {
        showToast('Please enter your password.', 'warning');
        return;
      }
      if (authMode === 'signup' && password.length < 8) {
        showToast('Password must be at least 8 characters long.', 'warning');
        return;
      }
      const submitBtn = event.currentTarget.querySelector('button[type="submit"]');
      if (submitBtn) submitBtn.disabled = true;

      try {
        const result = authMode === 'signup'
          ? await window.AtlasCloud.signUp(email, password, name)
          : await window.AtlasCloud.signIn(email, password);

        if (result.error) {
          const errMsg = String(result.error.message || '');
          const errCode = String(result.error.code || result.error.error_code || '');
          if (errCode === 'email_not_confirmed' || /email not confirmed/i.test(errMsg)) {
            showToast('Please confirm your email address. Check your inbox or spam folder for the confirmation link.', 'warning');
          } else if (errCode === 'invalid_credentials' || /invalid login credentials/i.test(errMsg)) {
            showToast('Invalid email or password. Please check your credentials and try again.', 'warning');
          } else {
            showToast(result.error.message || 'Secure authentication failed.', 'warning');
          }
          return;
        }

        if (authMode === 'signup' && !result.data?.session) {
          showToast('Account created! Please check your email to confirm your account before signing in.', 'success');
          authMode = 'signin';
          render();
          return;
        }

        const user = result.data?.user || result.data?.session?.user;
        const resolvedName = (
          user?.user_metadata?.display_name ||
          user?.user_metadata?.full_name ||
          user?.user_metadata?.name ||
          (name ? name : '') ||
          user?.email?.split('@')[0] ||
          (state.profile.name && state.profile.name !== 'Guest learner' ? state.profile.name : '') ||
          'Learner'
        ).slice(0, 40);
        const resolvedEmail = (user?.email || email || state.profile.email || '').slice(0, 120);

        state.profile.name = resolvedName;
        state.profile.email = resolvedEmail;
        state.profile.avatar = initials(resolvedName);
        state.profile.signedIn = true;
        persist();
        navigate('home');
        showToast(authMode === 'signup' ? 'Account created. Your progress sync is starting.' : 'You are signed in. Your progress sync is starting.', 'success');
        return;
      } catch (error) {
        showToast(error?.message || 'Secure authentication could not connect. Check your connection and try again.', 'warning');
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    }

    Object.assign(state.profile, { name: name.slice(0, 40), email: email.slice(0, 120), avatar: initials(name), signedIn: true });
    persist();
    navigate('home');
    showToast('Demo profile ready. No account or password was created.', 'success');
  });
  document.querySelector('[data-magic-link]')?.addEventListener('click', async () => {
    const email = document.getElementById('demo-email')?.value.trim();
    if (!email) { showToast('Enter your email first.', 'warning'); return; }
    try {
      const result = await window.AtlasCloud.sendMagicLink(email, `${location.origin}${location.pathname}#auth`);
      showToast(result.error ? (result.error.message || 'Magic link could not be sent.') : 'Check your email for a secure sign-in link.', result.error ? 'warning' : 'success');
    } catch (error) {
      showToast(error?.message || 'Magic link could not be sent. Check your connection and try again.', 'warning');
    }
  });
  document.querySelector('[data-google-signin]')?.addEventListener('click', async () => {
    try {
      const result = await window.AtlasCloud.signInWithGoogle(`${location.origin}${location.pathname}#home`);
      if (result.error) showToast(result.error.message || 'Google sign-in could not start.', 'warning');
    } catch (error) {
      showToast(error?.message || 'Google sign-in could not start. Please retry.', 'warning');
    }
  });
  document.querySelector('[data-github-signin]')?.addEventListener('click', async () => {
    try {
      const result = await window.AtlasCloud.signInWithGitHub(`${location.origin}${location.pathname}#home`);
      if (result.error) showToast(result.error.message || 'GitHub sign-in could not start.', 'warning');
    } catch (error) {
      showToast(error?.message || 'GitHub sign-in could not start. Please retry.', 'warning');
    }
  });

  const bindSearchWithFocus = (id, update) => {
    const input = document.getElementById(id);
    if (!input) return;
    input.addEventListener('input', event => {
      const value = event.target.value;
      const position = event.target.selectionStart;
      update(value);
      render();
      const next = document.getElementById(id);
      next?.focus();
      if (typeof position === 'number') next?.setSelectionRange(position, position);
    });
  };
  bindSearchWithFocus('subject-search', value => { subjectSearchQuery = value; });
  bindSearchWithFocus('universal-search', value => { universalSearchQuery = value; });
  bindSearchWithFocus('subject-library-search', value => { subjectLibraryQuery = value; });

  document.querySelectorAll('[data-open-subject]').forEach(button => button.addEventListener('click', () => {
    activeSubjectId = button.dataset.openSubject;
    activeTopicId = '';
    activeSubtopicId = '';
    activeLessonId = '';
    activePage = 'explore-subjects';
    render();
  }));
  document.querySelectorAll('[data-open-topic]').forEach(button => button.addEventListener('click', () => {
    activeSubjectId = button.dataset.subjectId || '';
    activeTopicId = button.dataset.openTopic;
    activeSubtopicId = '';
    activeLessonId = '';
    navigate('topic');
  }));
  document.querySelectorAll('[data-open-lesson]').forEach(button => button.addEventListener('click', () => {
    activeSubjectId = button.dataset.subjectId || '';
    activeTopicId = button.dataset.topicId || '';
    activeLessonId = button.dataset.openLesson;
    navigate('topic');
  }));
  document.querySelectorAll('[data-back-to-subjects]').forEach(button => button.addEventListener('click', () => {
    activeSubjectId = ''; activeTopicId = ''; activeSubtopicId = ''; activeLessonId = ''; subjectLibraryQuery = ''; navigate('explore-subjects');
  }));
  document.querySelectorAll('[data-back-to-topic]').forEach(button => button.addEventListener('click', () => {
    activeLessonId = ''; topicSearchQuery = ''; render();
  }));
  document.querySelectorAll('[data-search-history]').forEach(button => button.addEventListener('click', () => {
    universalSearchQuery = button.dataset.searchHistory;
    render();
  }));
  document.querySelectorAll('[data-search-recent]').forEach(button => button.addEventListener('click', () => {
    universalSearchQuery = button.dataset.searchRecent;
    render();
  }));
  document.querySelector('[data-clear-universal-search]')?.addEventListener('click', () => { universalSearchQuery = ''; render(); });
  document.querySelector('[data-clear-history]')?.addEventListener('click', () => { SubjectCatalogue.clearSearchHistory(); render(); });
  document.querySelector('[data-ai-discover]')?.addEventListener('click', () => {
    const query = buttonDatasetAiDiscover();
    if (query) { aiLastError = null; aiConversation = []; navigate('ai-chat'); askAtlasAI(query, aiLevel); }
  });
  document.querySelector('[data-toggle-bookmark-topic]')?.addEventListener('click', () => {
    const topic = SubjectCatalogue.getTopic(activeTopicId);
    if (topic) { SubjectCatalogue.toggleBookmark(topic.id, 'topic', topic.name); render(); }
  });
  document.querySelector('[data-toggle-bookmark-subject]')?.addEventListener('click', () => {
    const subject = SubjectCatalogue.getSubject(activeSubjectId);
    if (subject) { SubjectCatalogue.toggleBookmark(subject.id, 'subject', subject.name); render(); }
  });
  document.querySelector('[data-ask-atlas-topic]')?.addEventListener('click', () => {
    const topic = SubjectCatalogue.getTopic(activeTopicId);
    const subject = SubjectCatalogue.getSubject(activeSubjectId);
    if (topic && subject) askAtlasAI(`Explain the topic "${topic.name}" in ${subject.name}`, aiLevel);
  });
  document.querySelectorAll('[data-open-subtopic]').forEach(button => button.addEventListener('click', () => {
    activeSubtopicId = button.dataset.openSubtopic;
    activeLessonId = activeSubtopicId;
    render();
  }));
  document.querySelector('[data-ai-level]')?.addEventListener('click', () => {
    const levels = Object.keys(AtlasAI.explanationLevels);
    const current = levels.indexOf(aiLevel);
    aiLevel = levels[(current + 1) % levels.length];
    render();
  });

  bindSearchWithFocus('topic-search', value => { topicSearchQuery = value; });

  const aiInput = document.getElementById('ai-chat-input');
  aiInput?.addEventListener('input', event => { aiInputValue = event.target.value; });
  aiInput?.addEventListener('keydown', event => { if (event.key === 'Enter' && !event.shiftKey) { event.preventDefault(); document.querySelector('[data-ai-send]')?.click(); } });
  document.querySelectorAll('[data-ai-prompt]').forEach(button => button.addEventListener('click', () => {
    const input = document.getElementById('ai-chat-input');
    if (!input) return;
    input.value = button.dataset.aiPrompt;
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.focus();
  }));
  document.querySelector('[data-ai-send]')?.addEventListener('click', async () => {
    const input = document.getElementById('ai-chat-input');
    const text = input ? input.value.trim() : '';
    if (!text || aiPending) return;
    aiPending = true; aiLastError = null; aiLastQuestion = text; aiInputValue = ''; const requestToken = ++aiRequestToken; aiAbortController = new AbortController();
    aiConversation.push({ role: 'user', content: text, at: Date.now() });
    const assistantMessage = { role: 'assistant', content: '', at: Date.now(), streaming: true };
    aiConversation.push(assistantMessage);
    render();
    try {
      const result = await AtlasAI.chat(text, aiConversationId, { subject: educationItemName(activeSubjectId), topic: educationItemName(activeTopicId), curriculum: state.profile.education.curriculumId }, aiLevel, (delta) => {
        assistantMessage.content += delta;
        if (requestToken === aiRequestToken) render();
      }, aiAbortController.signal);
      if (requestToken !== aiRequestToken) return;
      if (result.error) { aiLastError = result.error; }
      else if (result.data) {
        aiConversationId = result.data.conversation?.id || aiConversationId;
        assistantMessage.content = result.data.message?.content || assistantMessage.content;
        assistantMessage.streaming = false;
        aiCloudConversationsLoaded = false;
      }
    } catch (error) { if (requestToken === aiRequestToken) aiLastError = error.message || 'Atlas AI encountered an error.'; }
    if (requestToken === aiRequestToken && aiLastError) aiConversation = aiConversation.filter((message) => message !== assistantMessage);
    if (requestToken === aiRequestToken) aiAbortController = null;
    aiPending = false;
    render();
  });

  document.querySelector('[data-ask-atlas-quiz]')?.addEventListener('click', () => {
    const question = quizSession?.questions[quizSession.current];
    if (!question) return;
    askAtlasContext = { kind: 'quiz', question: question.prompt, context: activeQuiz?.title || '', level: aiLevel };
    aiLastError = null;
    aiConversation = [];
    navigate('ai-chat');
    askAtlasAI(`I don't understand this quiz question: "${question.prompt}". Context: ${activeQuiz?.title || 'a quiz'}. Please explain what it's asking and how to approach it.`, aiLevel);
  });

  document.querySelectorAll('[data-level-filter]').forEach(button => button.addEventListener('click', () => {
    subjectCatalogueLevel = button.dataset.levelFilter || 'all';
    render();
  }));
}

function buttonDatasetAiDiscover() {
  const btn = document.querySelector('[data-ai-discover]');
  return btn ? btn.dataset.aiDiscover : null;
}
let aiInputValue = '';

async function askAtlasAI(query, level) {
  aiPending = true; aiLastError = null;
  aiConversation.push({ role: 'user', content: query, at: Date.now() });
  render();
  try {
    const result = await AtlasAI.discoverTopic(query, level);
    if (result.error) { aiLastError = result.error; }
    else if (result.data) {
      aiConversation.push({ role: 'assistant', content: result.data.message?.content || '', at: Date.now() });
    }
  } catch (error) { aiLastError = 'Atlas AI encountered an error.'; }
  aiPending = false;
  render();
}

function formatAIResponse(data) {
  let html = `<strong>${escapeHTML(data.interpretation || data.response || 'Atlas AI response')}</strong>`;
  if (data.whatItAsks) html += `<p>${escapeHTML(data.whatItAsks)}</p>`;
  if (data.keyConcepts && data.keyConcepts.length) html += `<p><strong>Key concepts:</strong> ${data.keyConcepts.join(', ')}</p>`;
  if (data.steps && data.steps.length) {
    html += `<ol>${data.steps.map(step => `<li>${escapeHTML(step)}</li>`).join('')}</ol>`;
  }
  if (data.hint) html += `<p><strong>Hint:</strong> ${escapeHTML(data.hint)}</p>`;
  if (data.nextSteps && data.nextSteps.length) html += `<p><strong>Next:</strong> ${escapeHTML(data.nextSteps.join(' '))}</p>`;
  if (data.whyIncorrect) html += `<p><strong>Why your answer was incorrect:</strong> ${escapeHTML(data.whyIncorrect)}</p>`;
  if (data.correctReasoning) html += `<p><strong>Correct reasoning:</strong> ${escapeHTML(data.correctReasoning)}</p>`;
  if (data.example) html += `<p><strong>Example:</strong> ${escapeHTML(data.example)}</p>`;
  if (data.suggestion) html += `<p>${escapeHTML(data.suggestion)}</p>`;
  if (data.encouragement) html += `<p><em>${escapeHTML(data.encouragement)}</em></p>`;
  if (data.disclaimer) html += `<p class="ai-disclaimer">${escapeHTML(data.disclaimer)}</p>`;
  return html;
}

function formatAIDiscovery(data) {
  let html = `<p><strong>Field:</strong> ${escapeHTML(data.field)} · <strong>Level:</strong> ${escapeHTML(data.levelLabel)}</p>`;
  html += `<p>${escapeHTML(data.introduction)}</p>`;
  if (data.subtopics && data.subtopics.length) {
    html += `<h4>Suggested subtopics</h4><ul>${data.subtopics.map(st => `<li><strong>${escapeHTML(st.name)}</strong> - ${escapeHTML(st.description)}</li>`).join('')}</ul>`;
  }
  if (data.prerequisites && data.prerequisites.length) {
    html += `<h4>Prerequisites</h4><ul>${data.prerequisites.map(p => `<li>${escapeHTML(p)}</li>`).join('')}</ul>`;
  }
  if (data.pathway && data.pathway.length) {
    html += `<h4>Suggested learning pathway</h4><ol>${data.pathway.map(p => `<li><strong>Step ${p.step} - ${escapeHTML(p.action)}:</strong> ${escapeHTML(p.detail)}</li>`).join('')}</ol>`;
  }
  if (data.practiceQuestions && data.practiceQuestions.length) {
    html += `<h4>Practice questions</h4><ul>${data.practiceQuestions.map(q => `<li><strong>${escapeHTML(q.prompt)}</strong><br>${escapeHTML(q.explanation)}</li>`).join('')}</ul>`;
  }
  html += `<p class="ai-disclaimer">${escapeHTML(data.note || 'AI-generated content · not academically verified')}</p>`;
  return html;
}

document.addEventListener('click', async event => {
  if (event.target.closest('[data-start-quick10]')) {
    startQuickTen();
    return;
  }
  if (event.target.closest('[data-start-endless]')) {
    startEndlessPractice();
    return;
  }
  const membershipFeatureButton = event.target.closest('[data-membership-feature]');
  if (membershipFeatureButton) {
    openMembershipGate(membershipFeatureButton.dataset.membershipFeature);
    return;
  }
  if (event.target.closest('[data-close-membership-gate]') ||
    (event.target.matches('[data-membership-backdrop]'))) {
    closeMembershipGate();
    return;
  }
  if (event.target.closest('[data-membership-upgrade]')) {
    membershipGate = null;
    document.getElementById('membership-gate-root').hidden = true;
    document.getElementById('membership-gate-root').innerHTML = '';
    membershipGateReturnFocus = null;
    navigate('premium');
    return;
  }
  if (event.target.closest('[data-return-activity]')) {
    const returnPage = membershipReturnPage;
    membershipReturnPage = null;
    navigate(returnPage || 'home');
    return;
  }
  const continueTopic = event.target.closest('[data-continue-topic]');
  if (continueTopic) {
    const completion = state.topicCompletions.find(item => item.contextKey === continueTopic.dataset.continueTopic);
    if (!completion) {
      showToast('That completed topic could not be found in your saved progress.', 'warning');
      return;
    }
    const grade = AtlasEducation.getById(AtlasEducation.grades, completion.gradeId);
    const subject = educationCatalogSubjects().find(item => item.id === completion.subjectId);
    if (!grade || !subject?.topics.some(topic => topic.id === completion.topicId)) {
      showToast('The saved learning topic is no longer available in the catalog.', 'warning');
      return;
    }
    quizBuilderDraft = {
      countryId: completion.countryId === 'KE' ? 'KE' : 'OTHER',
      levelId: completion.educationLevelId, curriculumId: completion.curriculumId,
      gradeId: completion.gradeId, subjectId: completion.subjectId, topicId: completion.topicId,
      combinationId: completion.combinationId || '', difficulty: 'beginner',
      questionType: hasActivePremiumMembership() ? 'all' : 'multiple-choice',
      questionCount: 5, timeLimit: 0, mode: 'practice', immediateFeedback: true, preview: false
    };
    quizBuilderPreviewQuestions = [];
    navigate('quiz-builder');
    return;
  }
  const planChoice = event.target.closest('[data-select-plan]');
  if (planChoice) {
    selectedPremiumPlan = planChoice.dataset.selectPlan;
    demoCheckoutOpen = false;
    render();
    return;
  }
  if (event.target.closest('[data-premium-cta]')) {
    if (selectedPremiumPlan === membershipStatus().plan && hasActivePremiumMembership()) {
      selectedPremiumPlan = 'monthly';
      showToast('Choose a different plan or return to Free to change your active demo membership.', 'warning');
      return;
    }
    demoCheckoutOpen = true;
    render();
    document.querySelector('.demo-checkout')?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'nearest' });
    return;
  }
  if (event.target.closest('[data-cancel-demo]')) {
    demoCheckoutOpen = false;
    render();
    return;
  }
  if (event.target.closest('[data-create-certificate]')) {
    const earnedEntry = trustedQuizHistory().find(entry =>
      entry.quizId === event.target.closest('[data-create-certificate]').dataset.createCertificate &&
      entry.total > 0 && entry.correct === entry.total
    );
    if (!membershipAccess('premiumCertificate').allowed) {
      openMembershipGate('premiumCertificate');
      return;
    }
    if (!earnedEntry) {
      showToast('A certificate requires an earned Perfect Score.', 'warning');
      return;
    }
    const certificate = getOrCreateCertificate(earnedEntry);
    if (!certificate) {
      showToast('The earned quiz record could not be verified.', 'warning');
      return;
    }
    certificatePreviewId = certificate.id;
    render();
    document.querySelector('.certificate-preview-section')?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
    showToast('Certificate preview created from your earned Perfect Score.', 'success');
    return;
  }
  const previewButton = event.target.closest('[data-preview-certificate]');
  if (previewButton) {
    const certificate = state.certificates.find(item => item.id === previewButton.dataset.previewCertificate);
    const verified = certificate && trustedQuizHistory().some(entry =>
      entry.quizId === certificate.quizId && entry.date === certificate.completionDate &&
      entry.total > 0 && entry.correct === entry.total
    );
    if (!membershipAccess('premiumCertificate').allowed) {
      openMembershipGate('premiumCertificate');
      return;
    }
    if (!verified) {
      showToast('The certificate needs a matching earned quiz achievement.', 'warning');
      return;
    }
    certificatePreviewId = certificate.id;
    render();
    document.querySelector('.certificate-preview-section')?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
    return;
  }
  if (event.target.closest('[data-close-certificate-preview]')) {
    certificatePreviewId = null;
    render();
    return;
  }
  const printButton = event.target.closest('[data-print-certificate]');
  if (printButton) {
    const certificate = state.certificates.find(item => item.id === printButton.dataset.printCertificate);
    const verified = certificate && trustedQuizHistory().some(entry =>
      entry.quizId === certificate.quizId && entry.date === certificate.completionDate &&
      entry.total > 0 && entry.correct === entry.total
    );
    if (!membershipAccess('premiumCertificate').allowed) {
      openMembershipGate('premiumCertificate');
      return;
    }
    if (!verified) {
      showToast('The certificate needs a matching earned quiz achievement.', 'warning');
      return;
    }
    certificatePreviewId = certificate.id;
    render();
    const printTarget = document.getElementById('certificate-print-target');
    if (!printTarget) {
      showToast('The certificate preview could not be prepared for printing.', 'warning');
      return;
    }
    document.body.classList.add('certificate-print-mode');
    window.addEventListener('afterprint', () => document.body.classList.remove('certificate-print-mode'), { once: true });
    window.print();
    window.setTimeout(() => document.body.classList.remove('certificate-print-mode'), 1500);
    return;
  }
  if (event.target.closest('[data-confirm-demo]')) {
    if (!['monthly', 'yearly'].includes(selectedPremiumPlan) || (selectedPremiumPlan === membershipStatus().plan && hasActivePremiumMembership())) {
      showToast('Choose an available Premium demo plan first.', 'warning');
      return;
    }
    if (!saveDemoMembership(selectedPremiumPlan)) return;
    demoCheckoutOpen = false;
    const returnPage = membershipReturnPage;
    membershipReturnPage = null;
    if (returnPage) navigate(returnPage);
    else render();
    showToast(`Atlas Plus ${selectedPremiumPlan} demo access is active until ${formatMembershipDate(state.profile.membershipExpiresAt)}. No payment was made.`, 'success');
    return;
  }
  if (event.target.closest('[data-free-plan]')) {
    if (!membershipStatus().plan) return;
    if (!returnToFreeDemo()) return;
    selectedPremiumPlan = 'monthly';
    demoCheckoutOpen = false;
    render();
    showToast('Switched to the Free demo plan. No payment was made.', 'success');
    return;
  }
  if (event.target.closest('[data-end-demo]')) {
    if (!returnToFreeDemo()) return;
    selectedPremiumPlan = 'monthly';
    demoCheckoutOpen = false;
    render();
    showToast('Demo membership ended. No payment was made.', 'success');
    return;
  }
  if (event.target.closest('[data-expire-demo]')) {
    if (!hasActivePremiumMembership() || !expireDemoMembershipNow()) return;
    render();
    showToast('Demo membership marked expired for testing. Premium quiz access is now locked.', 'success');
    return;
  }
  const button = event.target.closest('[data-page]');
  if (button) { event.preventDefault(); navigate(button.dataset.page); return; }
  const start = event.target.closest('[data-start-quiz]');
  if (start) { startQuiz(start.dataset.startQuiz); return; }
  if (event.target.closest('[data-retry-account-sync]')) {
    if (cloudSession?.user) await handleAuthenticatedSession(cloudSession.user, true);
    return;
  }
  if (event.target.closest('[data-delete-my-data]')) {
    await deleteMyLearningData();
    return;
  }
  const signOut = event.target.closest('[data-sign-out]');
  if (signOut) {
    if (cloudSession?.user) {
      let result;
      try { result = await window.AtlasCloud.signOut(); }
      catch (error) {
        showToast(error?.message || 'Sign out could not connect. Check your connection and retry.', 'warning');
        return;
      }
      if (result.error) { showToast(result.error.message || 'Sign out failed. Please retry.', 'warning'); return; }
      handleSignedOut();
      showToast('You are signed out. Your account data remains in Supabase.', 'success');
    } else {
      state.profile.signedIn = false;
      state.profile.name = 'Guest learner';
      state.profile.email = '';
      persist();
      navigate('auth');
      showToast('You are continuing as a guest. Your local quiz history stays on this device.', 'success');
    }
    return;
  }
  if (event.target.closest('[data-auth-switch]')) { authMode = authMode === 'signin' ? 'signup' : 'signin'; render(); return; }
  if (event.target.closest('[data-forgot-password]')) {
    if (!window.AtlasCloud?.isConfigured?.()) { showToast('Password reset needs a secure authentication provider; none is configured.', 'warning'); return; }
    const email = window.prompt('Enter your Atlas Learn account email:');
    if (!email) return;
    try {
      const result = await window.AtlasCloud.resetPassword(email, `${location.origin}${location.pathname}#auth`);
      showToast(result.error ? (result.error.message || 'Password reset failed.') : 'Check your email for a secure reset link.', result.error ? 'warning' : 'success');
    } catch (error) {
      showToast(error?.message || 'Password reset could not connect. Check your connection and retry.', 'warning');
    }
    return;
  }
  if (event.target.closest('[data-upgrade]')) { showToast('Membership payments and activation are not configured. No payment information was collected.', 'warning'); }
});

document.addEventListener('keydown', event => {
  if (activeQuiz && quizSession && !quizSession.finished && !membershipGate) {
    const target = event.target;
    const isEditing = target instanceof HTMLElement &&
      (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName));
    if (!isEditing && /^[1-4]$/.test(event.key)) {
      const optionIndex = Number(event.key) - 1;
      if (quizSession.kind === 'bank') {
        const question = quizSession.questions[quizSession.current];
        const option = question?.options?.[optionIndex];
        if (option !== undefined) {
          const button = [...document.querySelectorAll('[data-bank-option]')]
            .find(item => item.dataset.bankOption === option);
          if (button && (!bankResponseComplete(quizSession.responses[quizSession.current]) || question.type === 'multiple-answer')) {
            event.preventDefault();
            button.click();
          }
        }
      } else {
        const button = document.querySelector(`[data-answer="${optionIndex}"]`);
        if (button && !button.disabled) {
          event.preventDefault();
          button.click();
        }
      }
    } else if (!isEditing && event.key === 'Enter') {
      const next = document.querySelector('[data-bank-next]:not(:disabled), [data-bank-submit], [data-quiz-next]:not(:disabled)');
      if (next) {
        event.preventDefault();
        next.click();
      }
    }
  }
  if (!membershipGate) return;
  const root = document.getElementById('membership-gate-root');
  if (event.key === 'Escape') {
    closeMembershipGate();
    return;
  }
  if (event.key !== 'Tab') return;
  const controls = [...root.querySelectorAll('button:not(:disabled)')];
  if (!controls.length) return;
  const first = controls[0];
  const last = controls[controls.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
});

document.getElementById('mobile-menu').addEventListener('click', () => {
  const sidebar = document.getElementById('sidebar');
  const open = !sidebar.classList.contains('open');
  sidebar.classList.toggle('open', open);
  document.getElementById('mobile-scrim').classList.toggle('visible', open);
  document.getElementById('mobile-menu').setAttribute('aria-expanded', String(open));
});
document.getElementById('mobile-scrim').addEventListener('click', () => {
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('mobile-scrim').classList.remove('visible');
  document.getElementById('mobile-menu').setAttribute('aria-expanded', 'false');
});
document.getElementById('top-avatar').addEventListener('click', () => navigate(state.profile.signedIn ? 'profile' : 'auth'));
function renderFromLocation() {
  const rawHash = location.hash.slice(1);
  if (rawHash.startsWith('verify=')) {
    try {
      verificationId = decodeURIComponent(rawHash.slice('verify='.length));
    } catch (error) {
      console.warn('Invalid certificate verification identifier.', error);
      verificationId = '';
    }
    activePage = 'verify';
    render();
    return;
  }
  verificationId = null;
  if (pageLabels[rawHash] && rawHash !== 'quiz') navigate(rawHash);
}
window.addEventListener('hashchange', renderFromLocation);
reducedMotionQuery.addEventListener?.('change', applyPreferences);
const updateSystemTheme = () => {
  if (state.settings.theme === 'system') applyPreferences();
};
if (systemThemeQuery.addEventListener) systemThemeQuery.addEventListener('change', updateSystemTheme);
else systemThemeQuery.addListener?.(updateSystemTheme);

if (state.stats.lastActiveDate && state.stats.lastActiveDate !== todayKey() && state.stats.lastActiveDate !== AtlasStreaks.shiftDay(todayKey(), -1)) {
  state.stats.streak = 0;
  persist();
}
render();
window.dispatchEvent(new Event('atlas:ready'));
if (location.hash) renderFromLocation();
function handleSignedOut() {
  if (!cloudSession && !accountSessionUserId) return;
  cloudSession = null;
  cloudSyncReady = false;
  accountSessionUserId = '';
  guestCleanupPendingUserId = '';
  cloudSyncPending = false;
  if (cloudSyncTimer) window.clearTimeout(cloudSyncTimer);
  cloudSyncTimer = null;
  const guestDataExists = hasStoredState(storageKey);
  state = loadState(storageKey);
  state.profile.signedIn = false;
  if (!guestDataExists && !state.history.length) {
    state.profile.name = 'Guest learner';
    state.profile.email = '';
  }
  if (guestDataExists) persist();
  render();
}
function hasStoredState(key) {
  try { return localStorage.getItem(key) !== null; }
  catch (error) {
    console.error('Unable to inspect saved Atlas Learn progress.', error);
    return false;
  }
}
const syncUserSession = (user) => {
  if (!user) return;
  state.profile.signedIn = true;
  if (user.email) state.profile.email = user.email.slice(0, 120);
  const resolvedName = (
    user.user_metadata?.display_name ||
    user.user_metadata?.full_name ||
    user.user_metadata?.name ||
    (state.profile.name && state.profile.name !== 'Guest learner' ? state.profile.name : '') ||
    user.email?.split('@')[0] ||
    'Learner'
  ).slice(0, 40);
  state.profile.name = resolvedName;
  state.profile.avatar = initials(resolvedName);
};
async function deleteMyLearningData() {
  const userId = cloudSession?.user?.id;
  if (!userId) {
    if (!window.confirm('Delete all Atlas Learn progress saved on this browser? This cannot be undone.')) return;
    try {
      localStorage.removeItem(storageKey);
    } catch (error) {
      console.error('Atlas Learn could not remove local learning data.', error);
      showToast('Your local learning data could not be deleted. Check this browser’s storage settings.', 'warning');
      return;
    }
    state = structuredClone(defaultState);
    state.profile.signedIn = false;
    state.profile.name = 'Guest learner';
    navigate('home');
    showToast('Your local Atlas Learn learning data has been deleted.', 'success');
    return;
  }
  if (accountSessionPromise) await accountSessionPromise;
  if (!cloudSyncReady) {
    showToast('Wait until your account is connected before deleting learning data.', 'warning');
    return;
  }
  if (!window.confirm('Delete your saved Atlas Learn profile, quiz history, progress, streaks, preferences, achievements, certificates, and AI conversations from this account? This cannot be undone. Your sign-in account and any subscription record will remain.')) return;
  const syncWasReady = cloudSyncReady;
  cloudSyncReady = false;
  if (cloudSyncTimer) window.clearTimeout(cloudSyncTimer);
  cloudSyncTimer = null;
  if (cloudSyncPromise) await cloudSyncPromise;
  let result;
  try {
    result = await window.AtlasCloud.deleteMyLearningData();
  } catch (error) {
    cloudSyncReady = syncWasReady;
    showToast(error?.message || 'Your Atlas Learn data could not be deleted. Nothing was removed locally.', 'warning');
    return;
  }
  if (result.error) {
    cloudSyncReady = syncWasReady;
    showToast(result.error.message || 'Your Atlas Learn data could not be deleted. Nothing was removed locally.', 'warning');
    return;
  }
  try {
    localStorage.removeItem(storageKey);
    localStorage.removeItem(accountCacheKey(userId));
  } catch (error) {
    console.error('Atlas Learn data was deleted from Supabase, but local cache cleanup failed.', error);
    showToast('Your account data was deleted, but this browser could not clear its saved cache.', 'warning');
  }
  cloudSyncPending = false;
  cloudSyncReady = false;
  guestCleanupPendingUserId = '';
  accountSessionUserId = '';
  const signOutResult = await window.AtlasCloud.signOut();
  if (signOutResult.error) {
    showToast('Your learning data was deleted. Sign out manually to finish clearing this session.', 'warning');
  } else {
    cloudSession = null;
    state = structuredClone(defaultState);
    state.profile.signedIn = false;
    state.profile.name = 'Guest learner';
    navigate('home');
    showToast('Your Atlas Learn learning data has been deleted.', 'success');
  }
  render();
}
async function handleAuthenticatedSession(user, force = false) {
  if (!user?.id) return;
  if (accountSessionUserId && accountSessionUserId !== user.id) {
    cloudSyncReady = false;
    cloudSyncPending = false;
    guestCleanupPendingUserId = '';
    if (cloudSyncTimer) window.clearTimeout(cloudSyncTimer);
    cloudSyncTimer = null;
    state = loadState(storageKey);
    accountSessionUserId = '';
  }
  cloudSession = { ...(cloudSession || {}), user };
  if (!force && cloudSyncReady && accountSessionUserId === user.id) return;
  if (accountSessionPromise) return accountSessionPromise;
  const originalState = structuredClone(state);
  let accountCache = null;
  accountSessionPromise = (async () => {
    accountCache = (() => {
      try {
        return localStorage.getItem(accountCacheKey(user.id)) === null ? null : loadState(accountCacheKey(user.id));
      } catch (error) {
        console.error('Unable to read the cached Atlas Learn account state.', error);
        return null;
      }
    })();
    const snapshotResult = await window.AtlasCloud.loadAccountSnapshot();
    if (snapshotResult.error) {
      if (!hasStoredState(storageKey) && accountCache) {
        state = accountCache;
        state.profile.signedIn = true;
        cloudSyncReady = true;
        accountSessionUserId = user.id;
        persist();
        render();
        showToast('You are offline. Showing the saved account cache; cloud changes will sync when reconnected.', 'warning');
        return;
      }
      throw new Error(snapshotResult.error.message || 'Your account progress could not be loaded.');
    }

    let candidate = stateFromAccountSnapshot(snapshotResult.data, user);
    if (accountCache) candidate = combineAccountStates(candidate, accountCache);
    const guestDataExists = hasStoredState(storageKey);
    if (guestDataExists) {
      const latestGuestState = loadState(storageKey);
      candidate = combineAccountStates(candidate, latestGuestState);
    }
    state = candidate;
    ensurePendingAccountValidations();
    syncUserSession(user);
    await window.AtlasAccountSync.mergeGuestState(
      structuredClone(state),
      localInstallId,
      batch => window.AtlasCloud.mergeGuestProgress(batch, user.id),
      batchIds => window.AtlasCloud.confirmGuestProgress(batchIds, user.id)
    );
    await syncAccountEngagementData(state, user.id);
    cloudSyncReady = true;
    accountSessionUserId = user.id;
    await verifyPendingAttempts();
    guestCleanupPendingUserId = guestDataExists ? user.id : '';
    if (!guestDataExists) {
      try { localStorage.setItem(accountCacheKey(user.id), JSON.stringify(state)); }
      catch (error) { console.error('Could not write the offline account cache.', error); }
    }
    persist();
    render();
    if (guestDataExists) showToast('Your guest progress is synced to your Atlas Learn account.', 'success');
  })().catch(error => {
    console.error('Atlas Learn account restore or guest merge failed.', error);
    cloudSyncReady = false;
    cloudSyncPending = false;
    if (hasStoredState(storageKey)) state = loadState(storageKey);
    else if (accountCache) state = accountCache;
    else state = originalState;
    state.profile.signedIn = true;
    render();
    showToast(`Your progress is still saved locally. Account sync failed: ${error.message}`, 'warning');
  }).finally(() => {
    accountSessionPromise = null;
  });
  return accountSessionPromise;
}
if (window.AtlasCloud?.isConfigured?.()) {
  window.AtlasCloud.authReady.then(({ data, error }) => {
    cloudSession = data?.session || null;
    cloudAuthReady = true;
    if (error) aiLastError = 'Your secure session could not be restored. Please sign in again.';
    if (cloudSession?.user) {
      handleAuthenticatedSession(cloudSession.user);
    }
    render();
  });
  cloudAuthSubscription = window.AtlasCloud.onAuthStateChange((event, session) => {
    cloudAuthReady = true;
    if (session?.user) {
      handleAuthenticatedSession(session.user);
    } else if (event === 'SIGNED_OUT') {
      handleSignedOut();
    }
    render();
  });
} else {
  cloudAuthReady = true;
}
window.addEventListener('online', () => {
  if (cloudSession?.user && !cloudSyncReady) handleAuthenticatedSession(cloudSession.user, true);
  else if (cloudSyncReady) syncAccountSnapshot();
});
let hasSavedState = false;
try {
  hasSavedState = localStorage.getItem(storageKey) !== null;
} catch (error) {
  console.error('Browser storage is not available.', error);
  showToast('Browser storage is unavailable. Progress may not persist between sessions.', 'warning');
}
if (storageReadFailed) showToast('Saved demo data could not be read. Fresh local progress has started.', 'warning');
if (!hasSavedState && !storageReadFailed) {
  window.setTimeout(() => showToast('You’re in browser-only demo mode. No account or password is required.', 'warning'), 600);
}
