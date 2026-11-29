// Sample data for the Phase 1 frontend prototype.
// All of this is simulated. A real backend would replace these arrays via src/services/api.js.

export const CATEGORIES = ['Programming', 'Design', 'Languages', 'Music', 'Business', 'Cooking']
export const LEVELS = ['Beginner', 'Intermediate', 'Advanced']

// verification: 'none' | 'external' | 'internal' | 'both'
export const TEACHERS = [
  {
    id: 1, name: 'Layla Haddad', initials: 'LH', skill: 'React Development', category: 'Programming',
    level: 'Advanced', rating: 4.9, sessions: 42, language: 'English, Arabic', verification: 'both',
    availability: 'Mon & Wed evenings',
    bio: 'Front-end engineer who loves explaining state, props and hooks with small hands-on exercises.',
    portfolio: ['Open-source dashboard built with React', 'Component library for a local startup'],
    credential: 'Meta Front-End Developer Certificate (Coursera)',
    lessonPlan: ['Components and props', 'State with useState', 'Side effects with useEffect', 'Mini project: a to-do app'],
    reviews: [
      { by: 'Omar', rating: 5, text: 'Very clear explanations of useState and useEffect.' },
      { by: 'Rima', rating: 5, text: 'Patient and well prepared. I built my first component in one session.' },
    ],
  },
  {
    id: 2, name: 'Karim Saad', initials: 'KS', skill: 'UI/UX Design', category: 'Design',
    level: 'Intermediate', rating: 4.7, sessions: 28, language: 'English, French', verification: 'internal',
    availability: 'Weekends',
    bio: 'Product designer focused on wireframes, design systems and usability testing.',
    portfolio: ['Mobile banking app redesign', 'Design system for an e-commerce site'],
    credential: 'No external certificate - assessed through portfolio review',
    lessonPlan: ['From idea to wireframe', 'Layout, spacing and typography', 'Building a small design system', 'Usability testing basics'],
    reviews: [{ by: 'Nour', rating: 5, text: 'Great feedback on my wireframes.' }],
  },
  {
    id: 3, name: 'Dana Fares', initials: 'DF', skill: 'Spanish Conversation', category: 'Languages',
    level: 'Intermediate', rating: 4.8, sessions: 61, language: 'Spanish, English', verification: 'external',
    availability: 'Daily after 6 pm',
    bio: 'Certified Spanish speaker who runs relaxed conversation practice for beginners.',
    portfolio: ['Weekly conversation club host'],
    credential: 'DELE B2 certificate (Instituto Cervantes)',
    lessonPlan: ['Introducing yourself', 'Everyday conversations', 'Ordering food and asking directions', 'Free conversation practice'],
    reviews: [
      { by: 'Jad', rating: 5, text: 'Made me feel comfortable speaking from the first minute.' },
      { by: 'Maya', rating: 4, text: 'Good pace and lots of speaking practice.' },
    ],
  },
  {
    id: 4, name: 'Samer Nasr', initials: 'SN', skill: 'Python Basics', category: 'Programming',
    level: 'Beginner', rating: 4.5, sessions: 15, language: 'English, Arabic', verification: 'internal',
    availability: 'Tue & Thu',
    bio: 'Self-taught developer helping complete beginners write their first scripts.',
    portfolio: ['Automation scripts for small businesses'],
    credential: 'SkillSwap assessment - portfolio of automation scripts reviewed',
    lessonPlan: ['Installing Python and running scripts', 'Variables, lists and loops', 'Functions', 'Automating a small daily task'],
    reviews: [{ by: 'Tala', rating: 4, text: 'Friendly and encouraging.' }],
  },
  {
    id: 5, name: 'Hiba Khoury', initials: 'HK', skill: 'Guitar for Beginners', category: 'Music',
    level: 'Beginner', rating: 4.9, sessions: 37, language: 'English, Arabic', verification: 'internal',
    availability: 'Fri & Sat',
    bio: 'Musician teaching chords, strumming patterns and simple songs.',
    portfolio: ['Recorded lesson series', 'Live performance clips'],
    credential: 'No external certificate - assessed through demonstration',
    lessonPlan: ['Holding the guitar and tuning', 'First chords: G, C, D, Em', 'Strumming patterns', 'Playing a full song'],
    reviews: [{ by: 'Ali', rating: 5, text: 'I could play a song after two lessons.' }],
  },
  {
    id: 6, name: 'Rami Daher', initials: 'RD', skill: 'Digital Marketing', category: 'Business',
    level: 'Advanced', rating: 4.6, sessions: 33, language: 'English', verification: 'external',
    availability: 'Mon - Thu',
    bio: 'Marketing specialist covering SEO, social campaigns and analytics.',
    portfolio: ['Campaign results for a retail brand'],
    credential: 'Google Analytics Certification',
    lessonPlan: ['Marketing goals and audiences', 'SEO basics', 'Planning a social media campaign', 'Reading analytics reports'],
    reviews: [{ by: 'Salma', rating: 5, text: 'Practical and data driven.' }],
  },
  {
    id: 7, name: 'Maya Chahine', initials: 'MC', skill: 'Lebanese Home Cooking', category: 'Cooking',
    level: 'Intermediate', rating: 5.0, sessions: 19, language: 'Arabic, English', verification: 'internal',
    availability: 'Sundays',
    bio: 'Home cook sharing family recipes, from kibbeh to fattoush.',
    portfolio: ['Recipe video series'],
    credential: 'SkillSwap assessment - live cooking demonstration',
    lessonPlan: ['Kitchen basics and ingredients', 'Fattoush and tabbouleh', 'Kibbeh step by step', 'Planning a full Lebanese meal'],
    reviews: [{ by: 'Zeina', rating: 5, text: 'Delicious and fun!' }],
  },
  {
    id: 8, name: 'Tarek Aoun', initials: 'TA', skill: 'JavaScript Fundamentals', category: 'Programming',
    level: 'Intermediate', rating: 4.8, sessions: 50, language: 'English', verification: 'both',
    availability: 'Weekday evenings',
    bio: 'Full-stack developer who teaches the language through small projects.',
    portfolio: ['To-do app', 'Weather dashboard'],
    credential: 'freeCodeCamp JavaScript Algorithms Certification',
    lessonPlan: ['Variables, types and functions', 'Arrays and objects', 'The DOM and events', 'Async code and fetch()'],
    reviews: [{ by: 'Hadi', rating: 5, text: 'Cleared up closures and async for me.' }],
  },
]

export const SEED_CERTIFICATES = [
  {
    id: 'C-1001', userId: 'u3', skill: 'Web Design', type: 'external', issuer: 'Coursera',
    title: 'Web Design for Everybody', credentialId: 'COUR-88231', recipient: 'Omar Khalil',
    issueDate: '2024-05-10', verifyUrl: 'https://www.coursera.org/verify/COUR-88231',
    fileName: 'web-design-cert.pdf', status: 'Pending', note: '', submittedAt: '2026-11-20',
    history: [{ status: 'Pending', at: '2026-11-20', by: 'System', note: 'Submitted by user' }],
  },
  {
    id: 'C-1002', userId: 'u2', skill: 'Photography', type: 'internal', issuer: 'SkillSwap assessment',
    title: 'Portfolio review request', credentialId: '', recipient: 'Sara Y.',
    issueDate: '', verifyUrl: '', fileName: 'portfolio.pdf', status: 'Needs information',
    note: 'Please add 3 more sample photos.', submittedAt: '2026-11-18',
    history: [
      { status: 'Pending', at: '2026-11-18', by: 'System', note: 'Submitted by user' },
      { status: 'Needs information', at: '2026-11-19', by: 'Admin', note: 'Please add 3 more sample photos.' },
    ],
  },
]

export const SEED_BOOKINGS = [
  {
    id: 'B-1', teacherId: 1, skill: 'React Development', date: '2026-12-02', time: '18:00', duration: 60, credits: 5, status: 'Accepted',
    zoomUrl: 'https://zoom.us/j/84213379051',
    materials: [{ name: 'react-hooks-exercises.pdf', addedAt: '2026-11-25' }],
  },
  { id: 'B-2', teacherId: 5, skill: 'Guitar for Beginners', date: '2026-12-05', time: '11:00', duration: 30, credits: 3, status: 'Pending', materials: [] },
  {
    id: 'B-3', teacherId: 3, skill: 'Spanish Conversation', date: '2026-11-15', time: '19:00', duration: 30, credits: 3, status: 'Completed',
    zoomUrl: 'https://zoom.us/j/73390214866',
    materials: [{ name: 'spanish-phrases-week1.pdf', addedAt: '2026-11-15' }],
  },
]

export const SEED_TRANSACTIONS = [
  { id: 'T-1', label: 'Starter credits', amount: 5, date: '2026-11-01' },
  { id: 'T-2', label: 'Taught: Intro to HTML (60 min)', amount: 5, date: '2026-11-10' },
  { id: 'T-3', label: 'Learned: Spanish Conversation (30 min)', amount: -3, date: '2026-11-15' },
  { id: 'T-4', label: 'Taught: CSS Layouts (60 min)', amount: 5, date: '2026-11-18' },
]

// One credit rule for every skill (team must confirm): 30 min = 3 credits, 60 min = 5 credits
export const creditsFor = (minutes) => (minutes >= 60 ? 5 : 3)
export const CREDIT_RULE = '30 min = 3 credits · 60 min = 5 credits'
export const STARTER_CREDITS = 5

export const VERIFICATION_INFO = {
  both: { label: 'Both verified', tone: 'both', hint: 'External certificate verified and SkillSwap assessment passed.' },
  external: { label: 'Externally verified', tone: 'external', hint: 'The issuer or a trusted mechanism confirmed the certificate.' },
  internal: { label: 'SkillSwap assessed', tone: 'internal', hint: 'Passed SkillSwap practical assessment. Not an external qualification.' },
  none: { label: 'Not verified yet', tone: 'none', hint: 'No approved proof yet, so this user cannot teach.' },
}

export const FAQ = [
  { q: 'How do credits work?', a: 'Teaching earns credits and learning spends them. Every skill uses the same rule: 30 minutes = 3 credits and 60 minutes = 5 credits. New members start with 5 credits.' },
  { q: 'Can I teach without a certificate?', a: 'You need one approved proof for each skill you teach: an external certificate, or a SkillSwap assessment (a portfolio or practical task) if you are self-taught.' },
  { q: 'What does "Externally verified" mean?', a: 'A reviewer confirmed the certificate with its issuer, for example through an official verification link or certificate ID.' },
  { q: 'What does "SkillSwap assessed" mean?', a: 'The teacher passed our own portfolio review or practical task. It is not a university or industry certificate.' },
  { q: 'Is this a real service?', a: 'This is a student prototype. Login, file uploads, emails and meetings are simulated with sample data.' },
]
