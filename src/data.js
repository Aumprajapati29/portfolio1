/* ------------------------------------------------------------------ *
 *  Aum Prajapati — portfolio content.                                 *
 *  Everything every page renders comes from this single file.         *
 *  NOTE: fields marked TODO are placeholders — replace with real data.*
 * ------------------------------------------------------------------ */

export const profile = {
  name: 'Aum Prajapati',
  pronouns: 'She/Her',
  role: 'Computer Science Student',
  location: 'Ahmedabad, Gujarat, India',
  available: 'Open to work — Ahmedabad · On-site / Hybrid',
  tagline:
    'A Computer Science student and full stack developer who builds real projects with Python, Machine Learning and AI. I am a fast learner, a hands on builder and an active part of the developer community.',
email: 'aumprajapati29@gmail.com',
  resumeHref: '/Aum-Prajapati-Resume.pdf',
  socials: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/aumprajapati29/' },
    { label: 'GitHub', href: 'https://github.com/Aumprajapati29-' },
  ],
};

/* Honest highlights, shown on Home + About. */
export const stats = [
  { v: 'B.E.', k: 'Computer Science, Silver Oak' },
  { v: '3+', k: 'Internships & lead roles' },
  { v: 'AI / ML', k: 'My core focus' },
  { v: '700+', k: 'Volunteered at OSD 2026' },
];

/* What you focus on — shown on Home (teaser) + Skills (full). */
export const services = [
  {
    no: '01',
    title: 'Python Development',
    text:
      'Building practical programs and mini-projects in Python — from core logic and problem solving to real-world tasks.',
    tags: ['Python', 'Problem Solving', 'OOP'],
  },
  {
    no: '02',
    title: 'Machine Learning',
    text:
      'Learning to turn data into models — preprocessing, training, and evaluating with Python’s ML ecosystem.',
    tags: ['Machine Learning', 'NumPy', 'Pandas'],
  },
  {
    no: '03',
    title: 'Artificial Intelligence',
    text:
      'Exploring AI concepts and applications as part of a Green AI skills program, with a focus on responsible, useful AI.',
    tags: ['AI Concepts', 'Data Analysis', 'Green AI'],
  },
  {
    no: '04',
    title: 'Community & Leadership',
    text:
      'Organizing events, curating resources, and volunteering — helping student developers learn and connect.',
    tags: ['GDSC', 'Open Source', 'Events'],
  },
];

/* How you approach work — shown on About + Skills. */
export const process = [
  {
    no: '01',
    title: 'Learn the fundamentals',
    text:
      'I start by genuinely understanding the basics — the “why” behind a concept — before jumping to tools or shortcuts.',
  },
  {
    no: '02',
    title: 'Build to understand',
    text:
      'I learn best by making things. Small projects and hands-on tasks turn theory into something I actually remember.',
  },
  {
    no: '03',
    title: 'Ask, share, collaborate',
    text:
      'I lean on the community — asking questions, pairing with peers, and sharing what I learn so others can too.',
  },
  {
    no: '04',
    title: 'Reflect and improve',
    text:
      'After every project or event, I look back at what worked, what didn’t, and what I want to get better at next.',
  },
];

/* Principles — shown on About. */
export const values = [
  {
    title: 'Curiosity first',
    text: 'I’d rather understand how something really works than just get it to run. Curiosity drives everything I build.',
  },
  {
    title: 'Consistency over intensity',
    text: 'Showing up a little every day beats cramming. Steady practice is how I’ve grown my skills.',
  },
  {
    title: 'Community matters',
    text: 'The people around me have taught me as much as any course. I try to give back to that community too.',
  },
  {
    title: 'Step out of the comfort zone',
    text: 'The best growth has come from saying yes to things that scared me — like volunteering at a 700+ person event.',
  },
];

export const about = {
  intro:
    'I am a Computer Science student and a developer who enjoys turning ideas into real working software. Most of my energy right now goes into full stack web development and into learning how to build thoughtfully with Python and artificial intelligence.',
  body: [
    'Right now I am working as a Fullstack Developer intern at Kaizenith Technologies LLP, where I help build and maintain web applications across both the front end and the back end. It is my first real taste of professional software work and I am learning something valuable almost every day.',
    'I am pursuing my B.E. in Computer Science and Engineering at Silver Oak University in Ahmedabad. Alongside my degree I completed a Green AI training program with Edunet Foundation and a focused Python internship with CodSoft, which together gave me a solid foundation in programming and machine learning.',
    'I also believe that good engineers grow within a community. I served as a Curation Co Lead at the Google Developer Student Club and I volunteered at Open Source Day 2026 in front of more than 700 people. Those moments taught me how to lead, collaborate and keep growing with the people around me.',
  ],
  facts: [
    { k: 'Education', v: 'B.E. CSE' },
    { k: 'Focus', v: 'Full Stack · AI / ML' },
    { k: 'Location', v: 'Ahmedabad, IN' },
    { k: 'Status', v: 'Interning' },
  ],
  timeline: [
    {
      year: 'Since 2026',
      role: 'Fullstack Developer Intern',
      place: 'Kaizenith Technologies LLP',
      detail:
        'Building and maintaining web applications across the front end and the back end while gaining hands on experience of how real software is shipped inside a professional team.',
    },
    {
      year: 'Dec 2025 to Jan 2026',
      role: 'Winter Trainee, Green AI Skills',
      place: 'Edunet Foundation',
      detail:
        'Hands on training in Python and Machine Learning through a Green AI program where I built my first foundational AI and ML projects.',
    },
    {
      year: 'Jul 2025',
      role: 'Python Programming Intern',
      place: 'CodSoft',
      detail:
        'A four week virtual internship focused on Python where I built practical mini projects and solved real world problems.',
    },
    {
      year: 'Jan 2024 to Jun 2025',
      role: 'Curation Co Lead',
      place: 'Google Developer Student Club, Silver Oak University',
      detail:
        'Co led content curation for the campus club by organizing technical sessions and curating learning resources for fellow students.',
    },
    {
      year: 'Aug 2023 to Now',
      role: 'B.E. Computer Science and Engineering',
      place: 'Silver Oak University',
      detail:
        'Studying the core of computer science such as programming, data structures and databases with a growing focus on AI and Machine Learning.',
    },
  ],
  /* Real community involvement & activities. */
  recognition: [
    'Volunteer — Open Source Day 2026, Open Source Weekend (DAIICT)',
    'Curation Co-Lead — Google Developer Student Clubs, Silver Oak University',
    'Winter Trainee — Edunet Foundation, Green AI Skills Program',
    'Python Programming Intern — CodSoft',
  ],
};

/* Experience & projects — based on real roles. Add your own builds below. */
export const projects = [
  {
    year: 'Since 2026',
    title: 'Fullstack Developer Intern',
    type: 'Internship · Kaizenith Technologies LLP',
    role: 'Fullstack Developer Intern',
    blurb:
      'Currently interning as a Fullstack Developer at Kaizenith Technologies LLP.',
    detail:
      'Working as a Fullstack Developer intern at Kaizenith Technologies LLP. I build and maintain web applications across both the front end and the back end while gaining real experience of how software is shipped inside a professional team.',
    highlight: 'Current role · Fullstack Development',
    tags: ['Fullstack', 'Web Development', 'Frontend', 'Backend'],
    href: '#',
  },
  {
    year: 'Dec 2025',
    title: 'Green AI Skills Program',
    type: 'Apprenticeship · Edunet Foundation',
    role: 'Winter Trainee',
    blurb:
      'Hands on training in Python and Machine Learning through Edunet Foundation’s Green AI initiative.',
    detail:
      'As a Winter Trainee in Edunet Foundation’s Green AI Skills program I built my foundation in Python and Machine Learning. I learned data handling, the basics of models and how AI can be applied in a responsible and sustainable way.',
    highlight: 'Python and Machine Learning',
    tags: ['Python', 'Machine Learning', 'AI'],
    href: '#',
  },
  {
    year: 'Nov 2025',
    title: 'Deloitte Technology Job Simulation',
    type: 'Job Simulation · Forage',
    role: 'Technology Tasks',
    blurb:
      'Completed Deloitte Australia’s virtual technology job simulation on Forage.',
    detail:
      'Worked through Deloitte’s technology job simulation on Forage. The tasks were modeled on real consulting work and included software development and data analysis exercises that mirror the day to day work of a tech team.',
    highlight: 'Credential ID: JY33crAfoyxcCNxe7',
    tags: ['Forage', 'Tech Consulting', 'Data Analysis'],
    href: '#',
  },
  {
    year: 'Jul 2025',
    title: 'Python Programming Internship',
    type: 'Internship · CodSoft',
    role: 'Python Programming Intern',
    blurb:
      'A four week virtual internship building practical Python mini projects.',
    detail:
      'Selected for a virtual Python internship at CodSoft. Over four weeks I built practical mini projects and worked through real world programming tasks that strengthened my grasp of core Python and problem solving.',
    highlight: 'Four week virtual internship',
    tags: ['Python', 'Problem Solving', 'Projects'],
    href: '#',
  },
  {
    year: '2024 to 2025',
    title: 'GDSC Curation and Community',
    type: 'Leadership · Google Developer Student Club',
    role: 'Curation Co Lead',
    blurb:
      'Co led content curation and events for the campus developer community.',
    detail:
      'For over a year I served as a Curation Co Lead at the Google Developer Student Club, Silver Oak University. I helped organize technical sessions, curate learning resources and grow an active student developer community on campus.',
    highlight: 'Campus developer community',
    tags: ['Community', 'Leadership', 'Events'],
    href: '#',
  },
  {
    year: 'Apr 2026',
    title: 'Open Source Day 2026 Volunteer',
    type: 'Volunteer · Open Source Weekend',
    role: 'Event Volunteer',
    blurb:
      'Volunteered at an open source event of more than 700 attendees at Dhirubhai Ambani University.',
    detail:
      'Volunteered at Open Source Day 2026 by Open Source Weekend at DAIICT. I coordinated on ground activities, managed participant flow and connected with developers from across the open source community. It was my first large scale event and a real boost to my confidence.',
    highlight: 'More than 700 attendees',
    tags: ['Open Source', 'Volunteering', 'Community'],
    href: '#',
  },
];

/* Toolbox — grouped skills, shown on Skills. Trim anything you’re not comfortable claiming. */
export const skills = [
  {
    group: 'Languages',
    items: ['Python', 'C++', 'Java', 'C', 'SQL'],
  },
  {
    group: 'AI / ML',
    items: ['Machine Learning', 'Artificial Intelligence', 'Data Analysis', 'NumPy', 'Pandas'],
  },
  {
    group: 'CS Foundations',
    items: ['Data Structures', 'Algorithms', 'OOP', 'DBMS'],
  },
  {
    group: 'Tools',
    items: ['Git & GitHub', 'VS Code', 'Jupyter', 'Google Colab'],
  },
  {
    group: 'Strengths',
    items: ['Teamwork', 'Communication', 'Event Coordination', 'Leadership'],
  },
];

/* A compact, scannable tech strip for Home. */
export const techStrip = [
  'Python',
  'Machine Learning',
  'AI',
  'NumPy',
  'Pandas',
  'SQL',
  'C++',
  'Java',
  'Git',
  'Jupyter',
];

/* Comfort-level bars — honest, student-stage self-assessment. */
export const capabilities = [
  { label: 'Python Programming', level: 80 },
  { label: 'Problem Solving & DSA', level: 72 },
  { label: 'Machine Learning', level: 65 },
  { label: 'AI Concepts & Data Analysis', level: 62 },
  { label: 'Teamwork & Leadership', level: 88 },
];

/* What you're currently doing — shown on Home. */
export const current = {
  role: 'Winter Trainee — Green AI Skills',
  org: 'Edunet Foundation',
  text:
    'Heads-down on Python and Machine Learning through Edunet Foundation’s Green AI program — building my foundation while finishing my B.E. in Computer Science at Silver Oak University.',
};

/* Real certifications — `file` links to the PDF in /public/certificates. */
export const certifications = [
  // Headline credentials
  { name: 'Microsoft Certified: Azure AI Fundamentals', org: 'Microsoft', year: '2026', file: 'certificates/ms-azure-ai-fundamentals.pdf' },
  { name: 'Microsoft Certified: Azure Data Scientist Associate', org: 'Microsoft', year: '2026', file: 'certificates/ms-azure-data-scientist.pdf' },
  { name: 'Microsoft Applied Skills: NLP with Azure AI Language', org: 'Microsoft', year: '2026', file: 'certificates/ms-applied-nlp-ai-language.pdf' },
  { name: 'Green Skills & Artificial Intelligence', org: 'Edunet · AICTE · Shell (Skills4Future)', year: '2026', file: 'certificates/green-skills-ai.pdf' },
  { name: 'AI Design Challenges', org: 'VOIS — Vodafone Idea Foundation', year: '2026', file: 'certificates/ai-design-challenges.pdf' },

  // Azure fundamentals & cloud
  { name: 'Master the Basics of Azure Fundamentals', org: 'Microsoft Learn', year: '2026', file: 'certificates/ms-azure-fundamentals-basics.pdf' },
  { name: 'Introduction to Cloud Infrastructure', org: 'Microsoft Learn', year: '2026', file: 'certificates/intro-cloud-infrastructure.pdf' },
  { name: 'Describe Cloud Concepts', org: 'Microsoft Learn', year: '2026', file: 'certificates/cloud-concepts.pdf' },
  { name: 'Describe Azure Architecture & Services', org: 'Microsoft Learn', year: '2026', file: 'certificates/azure-architecture-services.pdf' },
  { name: 'Describe Azure Management & Governance', org: 'Microsoft Learn', year: '2026', file: 'certificates/azure-management-governance.pdf' },

  // AI, GenAI & Copilot
  { name: 'Introduction to AI in Azure', org: 'Microsoft Learn', year: '2026', file: 'certificates/intro-ai-azure.pdf' },
  { name: 'Implement a Responsible Generative AI Solution in Microsoft Foundry', org: 'Microsoft Learn', year: '2026', file: 'certificates/responsible-genai-foundry.pdf' },
  { name: 'Prompt Engineering with GitHub Copilot', org: 'Microsoft Learn', year: '2026', file: 'certificates/prompt-engineering-copilot.pdf' },
  { name: 'Microsoft 365 Copilot Use Cases', org: 'Microsoft Learn', year: '2026', file: 'certificates/m365-copilot-use-cases.pdf' },
  { name: 'Microsoft Copilot 365', org: 'Microsoft Learn', year: '2026', file: 'certificates/copilot-365.pdf' },
  { name: 'AI Tools from Microsoft Education', org: 'Microsoft', year: '2026', file: 'certificates/ai-journey-ms-education.pdf' },

  // Security
  { name: 'Describe the Concepts of Cybersecurity', org: 'Microsoft Learn', year: '2026', file: 'certificates/cybersecurity-concepts.pdf' },
  { name: 'Security, Compliance & Identity Concepts', org: 'Microsoft Learn', year: '2026', file: 'certificates/security-compliance-identity.pdf' },

  // Azure Machine Learning (Data Scientist path)
  { name: 'Explore & Configure the Azure ML Workspace', org: 'Microsoft Learn', year: '2026', file: 'certificates/azml-workspace.pdf' },
  { name: 'Experiment with Azure Machine Learning', org: 'Microsoft Learn', year: '2026', file: 'certificates/azml-experiment.pdf' },
  { name: 'Optimize Model Training with Azure ML', org: 'Microsoft Learn', year: '2026', file: 'certificates/azml-optimize-training.pdf' },
  { name: 'Deploy & Consume Models with Azure ML', org: 'Microsoft Learn', year: '2026', file: 'certificates/azml-deploy-models.pdf' },
  { name: 'Manage & Review Models in Azure ML', org: 'Microsoft Learn', year: '2026', file: 'certificates/azml-manage-models.pdf' },
  { name: 'Develop Generative AI Apps in Azure', org: 'Microsoft Learn', year: '2026', file: 'certificates/azml-genai-apps.pdf' },

  // Community & simulations
  { name: 'Ingenious Hackathon 7.0 — Participation', org: 'Ingenium · IEEE, Ahmedabad University', year: '2026', file: 'certificates/ingenious-hackathon.pdf' },
  { name: 'Deloitte Australia — Technology Job Simulation', org: 'Forage', year: '2025' },
];

/* Shown on Contact. */
export const faqs = [
  {
    q: 'What kind of opportunities are you looking for?',
    a: 'Internships and entry-level roles in Python, Machine Learning, or AI. I’m open to on-site or hybrid roles in Ahmedabad, and remote opportunities too.',
  },
  {
    q: 'What are you focusing on right now?',
    a: 'Strengthening my Python and Machine Learning foundations through Edunet Foundation’s Green AI program, alongside my Computer Science degree.',
  },
  {
    q: 'Are you available while studying?',
    a: 'Yes — I’m currently a student at Silver Oak University and can take on internships, part-time work, and project collaborations around my coursework.',
  },
  {
    q: 'How can we get in touch?',
    a: 'The fastest way to reach me is on LinkedIn or by email. I’m always happy to connect, learn, and explore opportunities.',
  },
];

export const navItems = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Work', to: '/work' },
  { label: 'Skills', to: '/skills' },
  { label: 'Resume', to: '/resume' },
  { label: 'Contact', to: '/contact' },
];
