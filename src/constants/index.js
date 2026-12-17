import cybertraceThumb from '../assets/projects/cybertrace.webp';
import searchitThumb from '../assets/projects/searchit.webp';
import dsaAppThumb from '../assets/projects/dsa-app.webp';
import etielThumb from '../assets/projects/etiel.webp';
import afterquery from '../assets/company/afterquery.png';
import mercor from '../assets/company/mercor.png';
import revelo from '../assets/company/revelo.png';
import eskalate from '../assets/company/eskalate.png';
import code2codes from '../assets/company/code2codes.png';
import astuLogo from '../assets/education/astu.png';
import a2svIcon from '../assets/education/a2sv-icon.svg';
import csecAstu from '../assets/company/csec-astu.png';
import shipd from '../assets/company/shipd.svg';

// All portfolio content lives here. Edit this file to update the site.

export const personal = {
  name: 'Saleamlak',
  fullName: 'Saleamlak Wendmnew Mekuria',
  role: 'Software Engineer',
  tagline:
    "Full-stack developer who loves working on impactful projects, competitive programmer with a deep passion for algorithms and math, and AI training contributor teaching frontier models how to code across different platforms.",
  location: 'Adama, Ethiopia',
  email: 'saleamlak.wendmnew.mekuria@gmail.com',
  github: 'https://github.com/saleamlakw',
  leetcode: 'https://leetcode.com/u/wendmnewsaleamlak/',
  resume: '/Saleamlak_Wendmnew_Mekuria_Resume.pdf',
};

export const navLinks = [
  { id: 'work', title: 'Experience' },
  { id: 'ai', title: 'AI Work' },
  { id: 'education', title: 'Education' },
  { id: 'projects', title: 'Projects' },
  { id: 'contact', title: 'Contact' },
];

const devicon = (path) =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/${path}`;

export const technologies = [
  { name: 'Python', icon: devicon('python/python-original.svg') },
  { name: 'Go', icon: devicon('go/go-original-wordmark.svg') },
  { name: 'C++', icon: devicon('cplusplus/cplusplus-original.svg') },
  { name: 'Java', icon: devicon('java/java-original.svg') },
  { name: 'JavaScript', icon: devicon('javascript/javascript-original.svg') },
  { name: 'TypeScript', icon: devicon('typescript/typescript-original.svg') },
  { name: 'Dart', icon: devicon('dart/dart-original.svg') },
  { name: 'React', icon: devicon('react/react-original.svg') },
  { name: 'Next.js', icon: devicon('nextjs/nextjs-original.svg'), invert: true },
  { name: 'Django', icon: devicon('django/django-plain.svg'), invert: true },
  { name: 'FastAPI', icon: devicon('fastapi/fastapi-original.svg') },
  { name: 'Flutter', icon: devicon('flutter/flutter-original.svg') },
  { name: 'Tailwind', icon: devicon('tailwindcss/tailwindcss-original.svg') },
  { name: 'MongoDB', icon: devicon('mongodb/mongodb-original.svg') },
  { name: 'MySQL', icon: devicon('mysql/mysql-original.svg') },
  { name: 'Redis', icon: devicon('redis/redis-original.svg') },
  { name: 'Supabase', icon: devicon('supabase/supabase-original.svg') },
  { name: 'Docker', icon: devicon('docker/docker-original.svg') },
  { name: 'Git', icon: devicon('git/git-original.svg') },
  { name: 'AWS', icon: devicon('amazonwebservices/amazonwebservices-plain-wordmark.svg'), invert: true },
  { name: 'Azure', icon: devicon('azure/azure-original.svg') },
  { name: 'Scikit-learn', icon: devicon('scikitlearn/scikitlearn-original.svg') },
];

// Software development experience (kept separate from AI training work)
export const devExperiences = [
  {
    title: 'Software Engineer',
    company_name: 'Code2codes',
    initials: 'C2',
    logo: code2codes,
    logoBg: '#000000',
    logoFill: true,
    date: 'Apr 2025 – May 2026',
    location: 'San Francisco, CA · Remote',
    points: [
      'Collaborated with a team of 7 to design and build a mobile learning app.',
      'Built a reusable content engine, cutting app size by 20 MB and streamlining content creation and updates.',
      'Introduced interactive Rive animations, increasing user engagement by 12% and improving lesson completion rates.',
    ],
  },
  {
    title: 'Software Engineer',
    company_name: 'Robotic Games Inc',
    initials: 'RG',
    date: 'Aug 2024 – Jan 2026',
    location: 'San Francisco, CA · Remote',
    points: [
      'Engineered a SimHash-based deduplication pipeline with adaptive Hamming-distance thresholds, skipping 60–80% of redundant AI calls.',
      'Cut AI API costs by 60% and response time from 2.3s to 0.8s by pre-processing web data before inference.',
      'Built a real-time React analytics dashboard with interactive visualizations that improved user retention.',
      'Implemented a multi-tier (hot/warm/cold) cache with access-based promotion, serving 1,000+ concurrent requests in under 500ms.',
    ],
  },
  {
    title: 'Back End Developer',
    company_name: 'Eskalate',
    initials: 'ES',
    logo: eskalate,
    logoBg: '#ffffff',
    date: 'Jul 2023 – Oct 2023',
    location: 'Adama, Ethiopia',
    points: [
      'Collaborated with six engineers to build a blog platform, cutting delivery time by 20% with Agile practices.',
      'Sped up MongoDB fuzzy search by up to 30% through indexing, and used TTL indexes to expire blacklisted tokens.',
      'Designed JWT-based authentication and authorization in Go, including password resets and email verification.',
    ],
  },
];

// Leadership & teaching
export const leadershipExperiences = [
  {
    title: 'Head of Education',
    company_name: 'A2SV',
    initials: 'A2',
    logo: a2svIcon,
    logoBg: '#ffffff',
    date: 'Oct 2025 – Apr 2026',
    location: 'Adama, Ethiopia · Full-time',
    points: [
      'Led a cohort of 60 students through comprehensive software development and data structures & algorithms training, with structured guidance and regular practice.',
      'Organized 19+ competitive programming contests and authored their editorials to support student learning.',
    ],
  },
  {
    title: 'Head of Education Intern',
    company_name: 'A2SV',
    initials: 'A2',
    logo: a2svIcon,
    logoBg: '#ffffff',
    date: 'Jan 2025 – Oct 2025',
    location: 'Adama, Ethiopia · On-site',
    points: [],
  },
  {
    title: 'Technical Mentor',
    company_name: 'CSEC ASTU',
    initials: 'CS',
    logo: csecAstu,
    logoBg: '#ffffff',
    date: 'Nov 2022 – Jan 2026',
    location: 'Adama, Ethiopia · Part-time',
    points: [
      'Prepared contests, gave lectures and mentored students in the competitive programming division of CSEC ASTU.',
    ],
  },
];

// AI training & evaluation work
export const aiExperiences = [
  {
    title: 'AI Benchmark Contributor',
    company_name: 'Shipd',
    initials: 'SH',
    logo: shipd,
    logoBg: '#ffffff',
    date: 'Oct 2026 – Present',
    location: 'Remote · Contract',
    points: [
      'Design and develop challenging real-world software engineering tasks that evaluate the capabilities, reasoning and problem-solving performance of AI coding agents.',
    ],
  },
  {
    title: 'Reviewer',
    company_name: 'AfterQuery',
    initials: 'AQ',
    logo: afterquery,
    logoBg: '#000000',
    logoFill: true,
    date: 'Aug 2026 – Oct 2026',
    location: 'Remote · Contract',
    points: [
      'Reviewed software engineering submissions for code quality, correctness, bug resolution and test reliability, giving technical feedback to make sure solutions met project requirements.',
    ],
  },
  {
    title: 'Software Engineering Expert',
    company_name: 'AfterQuery',
    initials: 'AQ',
    logo: afterquery,
    logoBg: '#000000',
    logoFill: true,
    date: 'May 2026 – Oct 2026',
    location: 'Remote · Contract',
    points: [
      'Designed and validated SWE-bench-style tasks — realistic bug fixes and features with reference solutions and automated test suites.',
      'Built terminal-based benchmarking tasks in containerized environments, with oracle solutions and verification scripts for AI agents.',
      'Created security-focused evaluation tasks by fuzzing repositories for memory-safety bugs and implementing root-cause fixes.',
    ],
  },
  {
    title: 'Competitive Programming & Software Engineering Expert',
    company_name: 'Mercor',
    initials: 'ME',
    logo: mercor,
    logoBg: '#ffffff',
    date: 'Jan 2026 – May 2026',
    location: 'Remote · Contract',
    points: [
      'Created and evaluated competitive programming problems with reference solutions, comprehensive test cases and editorials to benchmark AI models.',
      'Contributed to the SWE Traces project — building tasks from real GitHub issues, designing prompts and reviewing AI-generated code changes.',
    ],
  },
  {
    title: 'AI Software Engineering Evaluator',
    company_name: 'Revelo',
    initials: 'RV',
    logo: revelo,
    logoBg: '#00e1ff',
    logoFill: true,
    date: 'Dec 2025 – Mar 2026',
    location: 'Remote · Contract',
    points: [
      'Reviewed AI-generated coding solutions, debugging workflows and reasoning trajectories for correctness and code quality.',
      'Identified hallucinations, logical errors and inefficient implementations while ranking competing AI-generated solutions.',
      'Delivered structured feedback that improved AI reasoning, code generation and debugging performance.',
    ],
  },
];

export const projects = [
  {
    id: 'project-1',
    name: 'CyberTrace',
    date: 'Aug 2025 – May 2026',
    description:
      'Security scanning platform: an async pipeline orchestrating 15+ security tools with live progress tracking and process cancellation, plus a browser-use scanner that detects 5+ classes of business-logic flaws and cuts manual pentest exploration from hours to minutes.',
    tags: ['python', 'fastapi', 'nextjs', 'typescript', 'supabase'],
    gradient: 'from-[#1f1f1f] via-[#333333] to-[#5b5b5b]',
    glyph: '{ }',
    image: cybertraceThumb,
    repo: null,
    demo: 'https://cybertracescan.com/',
  },
  {
    id: 'project-2',
    name: 'SearchIt',
    date: 'Jun 2024 – Jul 2024',
    description:
      'Search engine indexing 1,200+ PDF, DOCX and TXT documents with an NLTK pipeline and TF-IDF inverted index. Cosine-similarity ranking improved precision by 25% over a keyword baseline.',
    tags: ['django', 'scikit-learn', 'nltk', 'javascript'],
    gradient: 'from-[#141414] via-[#292929] to-[#6d6d74]',
    glyph: '⌕',
    image: searchitThumb,
    repo: 'https://github.com/saleamlakw/Search_it',
    demo: null,
  },
  {
    id: 'project-3',
    name: 'Code2codes',
    date: 'Apr 2025 – May 2026',
    description:
      'The Duolingo for LeetCode: a mobile app that teaches DSA one animation at a time.',
    tags: ['flutter', 'rive', 'supabase'],
    gradient: 'from-[#141414] via-[#292929] to-[#6d6d74]',
    glyph: '▲',
    image: dsaAppThumb,
    repo: null,
    demo: null,
  },
  {
    id: 'project-4',
    name: 'ETIEL',
    date: '',
    description:
      'E-commerce store for Habesha traditional and modern apparel, with category browsing, top-selling products, a shopping cart, checkout and user accounts.',
    tags: ['django', 'react'],
    gradient: 'from-[#1f1f1f] via-[#333333] to-[#5b5b5b]',
    glyph: '◆',
    image: etielThumb,
    repo: null,
    demo: null,
  },
];

// certificate thumbnails (originals live in public/certificates)
const certThumbs = import.meta.glob('../assets/certificates/*.jpg', { eager: true, import: 'default' });
const cert = (slug, ext = 'pdf') => ({
  certificate: `/certificates/${slug}.${ext}`,
  thumb: certThumbs[`../assets/certificates/${slug}.jpg`],
});

export const achievements = [
  {
    title: 'ETCPC 2026: 7th Place',
    org: 'ICPC Ethiopian Collegiate Programming Contest',
    date: 'Oct 2026',
    text: 'Placed 7th at the 2026 national contest and qualified for the Africa and Arab Collegiate Programming Championship (ACPC).',
    ...cert('etcpc-2026-7th'),
  },
  {
    title: 'ETCPC 2024: 4th Place',
    org: 'ICPC Ethiopian Collegiate Programming Contest',
    date: 'Oct 2024',
    text: 'Placed 4th of 72 teams at the 2024 national contest and qualified for the Africa and Arab Collegiate Programming Championship (ACPC).',
    ...cert('etcpc-2024-4th'),
  },
  {
    title: '4th Place',
    org: 'Code League National Competitive Programming Hackathon',
    date: 'Dec 2025',
    text: "Placed 4th in Ethiopia's national competitive programming challenge, hosted by ALX and Code League in Addis Ababa.",
    ...cert('code-league-4th'),
  },
  {
    title: '1st Place: Best A2SVian',
    org: 'A2SV G5 Program',
    date: 'Mar 2024',
    text: 'Named best A2SVian of the camp among 45 participants for contest performance, problem solving, consistency and commitment.',
    ...cert('a2sv-best-a2svian'),
  },
  {
    title: '1st Place',
    org: 'CSEC ASTU Semester Closing Contest',
    date: 'Jun 2024',
    text: 'Won first place out of 25 teams in a competitive programming contest.',
    ...cert('csec-closing-contest-1st'),
  },
  {
    title: '2nd Place',
    org: 'A2SV Inter-School Programming Contest',
    date: '',
    text: 'Took 2nd place in the A2SV inter-school competitive programming contest, representing ASTU.',
    ...cert('a2sv-interschool-2nd'),
  },
  {
    title: '2nd Place',
    org: 'CPD Cup 2023/2024, CSEC ASTU',
    date: 'Feb 2024',
    text: "Finished 2nd in the CPD Cup, CSEC ASTU's competitive programming championship at ASTU.",
    ...cert('cpd-cup-2nd', 'png'),
  },
  {
    title: '2nd Best Lecturer',
    org: 'A2SV — Africa to Silicon Valley',
    date: '',
    text: 'Recognized by A2SV as the second-best lecturer at ASTU for dedication to teaching and lasting impact on students.',
    ...cert('a2sv-best-lecturer', 'jpg'),
  },
  {
    title: 'Problem Bank Team Lead',
    org: 'Ethiopian Collegiate Programming Contest (ETCPC)',
    date: 'Jun 2023 – Oct 2023',
    text: 'Led a 6-person team authoring problems for 10+ training contests and organized the ICPC Ethiopia national contest (200+ participants).',
    ...cert('etcpc-2023-organizer'),
  },
  {
    title: 'Competitive Programming Mentor',
    org: 'CSEC ASTU',
    date: 'Nov 2022 – Jun 2026',
    text: 'Prepared contests, gave lectures and mentored students in the competitive programming division of CSEC ASTU.',
    ...cert('csec-contribution'),
  },
];

export const education = [
  {
    school: 'Adama Science and Technology University',
    short: 'ASTU',
    logo: astuLogo,
    badgeBg: '#ffffff',
    badgeFit: 'w-[92%] h-[92%]',
    degree: 'B.Sc. in Computer Science & Engineering',
    date: 'May 2022 – Jun 2026',
    location: 'Adama, Ethiopia',
    highlights: ['Graduated with Very Great Distinction — 3.87/4 CGPA'],
    courses: [
      'Data Structures & Algorithms',
      'Database Systems',
      'Distributed Systems',
      'Operating Systems',
      'Mobile Computing',
      'Artificial Intelligence',
      'Machine Learning',
      'Information Storage & Retrieval',
      'Object-Oriented & Advanced Programming',
    ],
  },
  {
    school: 'A2SV — Africa to Silicon Valley',
    short: 'A2SV',
    logo: a2svIcon,
    badgeBg: '#ffffff',
    badgeFit: 'w-[60%] h-[60%]',
    degree: 'Competitive Programming & Software Development',
    date: 'Dec 2023 – Dec 2024',
    location: 'Adama, Ethiopia · Backed by Google',
    highlights: [
      'Solved 1,500+ problems on LeetCode and Codeforces',
      'Ranked 1st of 45 students for contest performance, consistency and commitment',
    ],
    courses: [
      'Data Structures & Algorithms',
      'Competitive Programming',
      'Software Development',
    ],
  },
];
