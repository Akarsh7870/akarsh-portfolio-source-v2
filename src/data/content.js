// Single source of truth for all portfolio copy.
// Sourced from Akarsh Oraganti's verified Career Profile — no fabricated data.

export const profile = {
  name: 'Akarsh Oraganti',
  roles: [
    'Assistant Store Manager',
    'Cloud Computing Graduate',
    'AWS Enthusiast',
    'Technical Sales',
  ],
  location: 'Dublin, Ireland',
  email: 'oragantiakarsh@gmail.com',
  linkedin: 'https://www.linkedin.com/in/akarshoraganti',
  github: 'https://github.com/Akarsh7870',
  tagline:
    "MSc Cloud Computing graduate with hands-on AWS project experience, paired with 2.5+ years leading sales teams and SMB accounts to consistently exceed targets.",
  resumeUrl: './resume.pdf',
}

export const stats = [
  { label: 'Years of Experience', value: 2.5, suffix: '+' },
  { label: 'Sales Target Achievement', value: 150, suffix: '%+' },
  { label: 'Team Members Led', value: 7, suffix: '' },
  { label: 'Employee of the Month', value: 6, suffix: '+' },
]

export const strengths = [
  { title: 'Cloud Architecture', desc: 'Hands-on AWS design across storage, security, and orchestration services.' },
  { title: 'People Leadership', desc: 'Leading a team of 7 to consistent 100%+ target achievement.' },
  { title: 'Consultative Selling', desc: 'Turning underperforming SMB accounts into 150% achievers.' },
  { title: 'Fast Learner', desc: 'Completed a 9-month leadership programme with Distinction while working full-time.' },
]

export const timeline = [
  { year: '2018 – 2022', title: 'B.Tech, Computer Science Engineering', place: 'Mallareddy Institute of Engineering & Technology', desc: 'First Class. Foundations in programming, data structures, and systems.' },
  { year: '2022', title: 'Student Internships', place: 'Wipro & Tryolo', desc: 'Backend development with Java/SQL, Git version control, and responsive UI work with HTML/CSS.' },
  { year: '2023 – 2024', title: 'MSc Cloud Computing', place: 'National College of Ireland, Dublin', desc: 'Built an AWS cloud storage optimization framework as thesis research.' },
  { year: '2023 – Present', title: 'Retail Sales → SMB Specialist → Store Manager', place: 'eir Ireland', desc: 'Progressed from Retail Sales Consultant to functioning Store Manager, leading a team of 7.' },
]

export const skills = [
  { name: 'AWS', level: 78, icon: 'Cloud' },
  { name: 'Cloud Computing', level: 80, icon: 'CloudCog' },
  { name: 'Sales & Account Mgmt', level: 92, icon: 'TrendingUp' },
  { name: 'Customer Success', level: 88, icon: 'Users' },
  { name: 'Leadership', level: 85, icon: 'Compass' },
  { name: 'Networking', level: 60, icon: 'Network' },
  { name: 'Python', level: 55, icon: 'Code2' },
  { name: 'HTML / CSS', level: 65, icon: 'LayoutTemplate' },
  { name: 'Git', level: 62, icon: 'GitBranch' },
  { name: 'Linux', level: 50, icon: 'Terminal' },
]

export const experience = [
  {
    role: 'Assistant Store Manager (functioning as Store Manager)',
    company: 'eir Ireland',
    period: 'Nov 2025 – Present',
    points: [
      'Full accountability for store performance, leading a team of 7 across 4 KPIs (Broadband, Bill Pay, Prepay, Accessories)',
      'Store consistently achieved 100%+ of target under management',
      'Drove SMB sales improvement from 5% to 150% achievement, sustained over 5 months',
      "Completed eir's 9-month Platform Programme leadership course with Distinction",
    ],
  },
  {
    role: 'SMB Specialist',
    company: 'eir Ireland',
    period: 'Nov 2024 – Nov 2025',
    points: [
      'Managed SMB (Small and Medium Business) customer accounts',
      'Handled B2B/SMB account management and sales',
    ],
  },
  {
    role: 'Retail Sales Consultant',
    company: 'eir Ireland',
    period: 'Oct 2023 – Nov 2024',
    points: [
      'Consistently exceeded sales targets with 150%+ achievement every month',
      'Recognized as Top Performer in the Region',
      'Employee of the Month recognition, awarded 6+ times',
    ],
  },
  {
    role: 'Student Intern',
    company: 'Tryolo',
    period: 'May 2022 – Dec 2022',
    points: [
      'Assisted in backend development using Java and SQL-based systems',
      'Worked with Git for version control',
      'Supported responsive UI enhancements using HTML/CSS',
    ],
  },
]

export const projects = [
  {
    title: 'Cloud Storage Optimization Framework',
    subtitle: 'MSc Thesis — National College of Ireland, 2024–2025',
    description:
      'An end-to-end AWS pipeline combining deduplication, compression, encryption, and lifecycle management — orchestrated with Step Functions and triggered via EventBridge on S3 PutObject events.',
    details: [
      'File deduplication using SHA-256 hashing cross-referenced against DynamoDB',
      'Gzip compression pipeline to reduce storage footprint',
      'AES-256 encryption via AWS KMS for data security',
      'S3 lifecycle policies transitioning cold data to Glacier',
      'Monitored with CloudWatch, cost savings validated via Cost Explorer',
      'Tested for scalability with datasets up to 10GB — Result: Pass',
    ],
    tech: ['AWS S3', 'Lambda', 'DynamoDB', 'KMS', 'EventBridge', 'Step Functions', 'CloudWatch', 'Python'],
    link: null,
  },
  {
    title: 'SMB Sales Turnaround',
    subtitle: 'eir Ireland — SMB Specialist / Store Manager',
    description:
      'Rebuilt an underperforming SMB book of business, growing achievement from 5% to 150% of target sustained over 5 months through consultative account management.',
    details: [
      'Audited existing SMB accounts to identify upsell and retention opportunities',
      'Applied consultative selling and objection handling to rebuild trust with accounts',
      'Coached team members on B2B account management best practices',
      'Sustained 150%+ achievement for 5 consecutive months',
    ],
    tech: ['CRM Tools', 'B2B Sales', 'Account Management', 'Coaching'],
    link: null,
  },
  {
    title: 'Team Performance Leadership',
    subtitle: 'eir Ireland — Functioning Store Manager',
    description:
      'Leading a team of 7 to consistent 100%+ store performance across four KPIs, while completing a 9-month leadership development programme with Distinction.',
    details: [
      'Full P&L-style accountability across Broadband, Bill Pay, Prepay, and Accessories KPIs',
      'Handled escalated customer complaints and day-to-day operations',
      'Completed eir Platform Programme: Leadership, SWOT, Coaching & Feedback, Advanced Sales',
      'Stepped onto the shop floor personally to support the team during peak periods',
    ],
    tech: ['Leadership', 'KPI Management', 'Coaching', 'Operations'],
    link: null,
  },
]

export const education = [
  {
    degree: 'MSc in Cloud Computing',
    school: 'National College of Ireland, Dublin',
    period: 'Sept 2023 – Dec 2024',
    note: 'Thesis: Cloud Storage Optimization Framework on AWS',
  },
  {
    degree: 'B.Tech, Computer Science Engineering',
    school: 'Mallareddy Institute of Engineering & Technology',
    period: '2018 – 2022',
    note: 'First Class',
  },
]
