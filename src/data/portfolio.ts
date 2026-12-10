export type Palette = { from: string; via: string; to: string; accent: string };

export type Metric = { value: string; label: string };

export type Project = {
  id: string;
  title: string;
  format: string;
  genre: string;
  logline: string;
  stack: string[];
  build: string[];
  features: string[];
  metrics: Metric[];
  demo: string;
  palette: Palette;
  motif: 'shield' | 'flow' | 'tenants';
};

export type Achievement = {
  id: string;
  title: string;
  org: string;
  detail: string;
  laurel: string;
  link?: string;
};

export type Certification = { issuer: string; name: string; link?: string };

export type Skill = { name: string; mono: string; note?: string };

export type SkillCategory = { id: string; title: string; subtitle: string; skills: Skill[] };

export type Episode = {
  code: string;
  title: string;
  description: string;
  tags: string[];
  runtime: string;
  palette: Palette;
};

export type Season = {
  number: number;
  title: string;
  period: string;
  synopsis: string;
  episodes: Episode[];
};

export type TopPick = { label: string; title: string; detail: string; palette: Palette };

export type IntroSlide = { kicker: string; title: string; lines: string[]; chips?: string[] };

const crimson: Palette = { from: '#24060b', via: '#6e0d1d', to: '#09070a', accent: '#ff3d5a' };
const amber: Palette = { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffb547' };
const ocean: Palette = { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' };
const violet: Palette = { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' };
const jade: Palette = { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' };

export const profile = {
  fullName: 'Aman Verma', displayName: 'Aman Verma', firstName: 'AMAN', seriesTag: 'THE SERIES',
  originalLabel: 'A VERMA ORIGINAL', role: 'Aspiring Software Developer',
  tagline: ['Computer Science', 'Web Development', 'AI Applications'],
  intro: 'I’m a third-year computer science and engineering student at AKTU. I build practical software, from a study planner to an AI résumé checker, and I’m looking for a software development internship.',
  location: 'Greater Noida, Uttar Pradesh', email: 'itzzamanverma@gmail.com', phone: '+91 7827508135',
  links: { linkedin: 'https://www.linkedin.com/in/amanverma04', github: 'https://github.com/amanverma54afk' },
  resumePdf: '/Aman_Verma_resume.pdf',
  portrait: { src: '/aman-mark.svg', alt: 'Aman Verma monogram' },
  interests: ['Software development', 'Web applications', 'AI-powered applications'],
};

export const education = [
  { school: 'Dr. A.P.J. Abdul Kalam Technical University (AKTU)', place: 'Uttar Pradesh', degree: 'B.Tech in Computer Science and Engineering', period: 'Expected 2028', stage: 'Third year' },
  { school: 'Class 12', place: '', degree: 'Senior Secondary Education', period: '2024', stage: '' },
  { school: 'Class 10', place: '', degree: 'Secondary Education', period: '2022', stage: '' },
];

export const projects: Project[] = [
  { id: 'study-space', title: 'Study Space', format: 'Web app', genre: 'Student productivity',
    logline: 'A study planner that brings tasks, notes, a calendar and a focus timer into one workspace.',
    stack: ['Browser storage', 'Firebase'], build: ['Combined task tracking, notes and calendar planning with a focus timer.', 'Added browser storage and Firebase account sign-in with cloud sync.'],
    features: ['Task tracking', 'Notes', 'Calendar', 'Focus timer', 'Cloud sync'],
    metrics: [{ value: '4', label: 'study tools' }, { value: 'Local', label: 'browser storage' }, { value: 'Cloud', label: 'account sync' }],
    demo: 'https://public-alpha-mauve-80.vercel.app/', palette: jade, motif: 'flow' },
  { id: 'resume-ats', title: 'Resume ATS', format: 'Web app', genre: 'AI résumé checker',
    logline: 'Compare a résumé with a target job description and see the keywords behind the feedback.',
    stack: ['Text analysis', 'Skill matching'], build: ['Compared résumé text against a target job description to identify matching skills.', 'Presented feedback with keyword evidence and saved past analyses for review.'],
    features: ['Résumé analysis', 'Job description comparison', 'Keyword evidence', 'Saved history'],
    metrics: [{ value: 'Match', label: 'compare skills' }, { value: 'Review', label: 'keyword feedback' }, { value: 'Revisit', label: 'saved analyses' }],
    demo: 'https://resume-ats-azure.vercel.app/', palette: violet, motif: 'shield' },
];

export const certifications: Certification[] = [
  { issuer: 'Deloitte · Forage', name: 'Cyber Job Simulation' },
  { issuer: 'RCPL', name: 'Data Structures with C' },
  { issuer: 'Electronic Arts · Forage', name: 'Software Engineering Job Simulation', link: 'https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/j43dGscQHtJJ57N54/a77WE3de8qrxWferQ_j43dGscQHtJJ57N54_oA2tPMd2mYXYTDytk_1731736407090_completion_certificate.pdf' },
  { issuer: 'GUVI', name: 'Build & Deploy AI Applications with Docker & Kubernetes', link: 'https://www.guvi.in/share-certificate/o49121z8qF6t761975' },
];
export const achievements: Achievement[] = [
  { id: 'study', title: 'Study Space', org: 'Personal project', detail: 'A planner for tasks, notes and focused study sessions.', laurel: 'Productivity' },
  { id: 'ats', title: 'Resume ATS', org: 'Personal project', detail: 'Skill matching with feedback grounded in résumé keywords.', laurel: 'AI applications' },
  { id: 'deloitte', title: 'Cyber Job Simulation', org: 'Deloitte · Forage', detail: 'Completed in June 2026.', laurel: 'Simulation' },
  { id: 'rcpl', title: 'Data Structures with C', org: 'RCPL', detail: 'Completed in December 2025.', laurel: 'Programming' },
  { id: 'ea', title: 'Software Engineering', org: 'Electronic Arts · Forage', detail: 'Completed the job simulation in November 2024.', laurel: 'Simulation', link: certifications[2].link },
];

export const skillCategories: SkillCategory[] = [
  { id: 'languages', title: 'Programming', subtitle: 'Languages', skills: [{ name:'Python', mono:'Py' }, { name:'C', mono:'C' }, { name:'C++', mono:'C+' }, { name:'JavaScript', mono:'JS' }] },
  { id: 'web', title: 'Web development', subtitle: 'Browser interfaces', skills: [{ name:'HTML', mono:'Ht' }, { name:'CSS', mono:'Cs' }, { name:'JavaScript', mono:'JS' }] },
  { id: 'databases', title:'Databases', subtitle:'Foundational knowledge', skills:[{ name:'SQL', mono:'Sq' }, { name:'PostgreSQL', mono:'Pg' }, { name:'DBMS', mono:'Db' }] },
  { id: 'tools', title:'Tools & platforms', subtitle:'Familiar tools', skills:[{ name:'Git', mono:'Gt' }, { name:'GitHub', mono:'Gh' }, { name:'Visual Studio Code', mono:'VS' }, { name:'Vercel', mono:'Ve' }, { name:'Netlify', mono:'Ne' }] },
  { id: 'fundamentals', title:'CS fundamentals', subtitle:'Computer science', skills:[{ name:'Data structures and algorithms', mono:'DS' }, { name:'Computer organization and architecture', mono:'CA' }, { name:'Cybersecurity fundamentals', mono:'Cy' }] },
];
export const skillEvidence: Record<string, string[]> = Object.fromEntries(skillCategories.flatMap(cat => cat.skills.map(skill => [skill.name, [cat.title, cat.subtitle]])));
skillEvidence.C = ['Data Structures with C · RCPL'];
skillEvidence['Cybersecurity fundamentals'] = ['Cyber Job Simulation · Deloitte, Forage'];

export const seasons: Season[] = [
  { number: 1, title: 'The Beginning', period: '2022 – 2024', synopsis: 'My school years before engineering.', episodes: [
    { code:'S01 E01', title:'Secondary education', description:'Completed Class 10.', tags:['Class 10'], runtime:'2022', palette:ocean },
    { code:'S01 E02', title:'Senior secondary education', description:'Completed Class 12.', tags:['Class 12'], runtime:'2024', palette:amber }] },
  { number: 2, title: 'Computer Science', period: 'Expected 2028', synopsis: education[0].school, episodes: [
    { code:'S02 E01', title:education[0].degree, description:'Third-year engineering student in Uttar Pradesh.', tags:['B.Tech','CSE'], runtime:'Expected 2028', palette:violet }] },
  { number: 3, title: 'Applied Learning', period: 'Courses & simulations', synopsis:'Programming, cybersecurity and software engineering beyond the classroom.', episodes: certifications.map((c,i) => ({
    code:'S03 E0' + (i+1), title:c.name, description:c.issuer, tags:[c.name], runtime:['June 2026','December 2025','November 2024','Verified credential'][i], palette:amber })) },
  { number: 4, title: 'The Originals', period: 'Project collection', synopsis:'Two tools for studying and applying to jobs.', episodes:projects.map((p,i) => ({
    code:'S04 E0' + (i+1), title:p.title, description:p.logline, tags:p.stack, runtime:p.format, palette:p.palette })) },
  { number: 5, title: 'What’s Next', period:'Now', synopsis:'Taking the next step into software development.', episodes:[
    { code:'S05 E01', title:'Looking for an internship', description:'Seeking hands-on software engineering experience and opportunities to apply programming and problem-solving skills.', tags:['Software development'], runtime:'Current goal', palette:crimson }] },
];

export const topPicks: TopPick[] = [
  ...projects.map(p => ({ label:p.genre, title:p.title, detail:p.logline, palette:p.palette })),
  ...certifications.map(c => ({ label:'Learning', title:c.name, detail:c.issuer, palette:amber })),
  { label:'Education', title:'B.Tech CSE', detail:education[0].school, palette:ocean },
  { label:'Programming', title:'Python, C & C++', detail:'Alongside JavaScript for the web.', palette:jade },
  { label:'Database foundations', title:'SQL & PostgreSQL', detail:'Relational databases and DBMS fundamentals.', palette:violet },
  { label:'Next chapter', title:'Software development', detail:'Seeking an internship.', palette:crimson },
];
export const introSlides: IntroSlide[] = [
  { kicker:'Starring', title:profile.displayName, lines:[profile.role, profile.location] },
  { kicker:'Education', title:'B.Tech · CSE', lines:[education[0].school,'Third year · Expected graduation 2028'] },
  ...projects.map(p => ({kicker:'Project', title:p.title, lines:[p.logline], chips:p.features})),
  { kicker:'Skills', title:'Programming & the web', lines:['Python, C, C++ and JavaScript','HTML, CSS, SQL and PostgreSQL'] },
  { kicker:'Learning', title:'Courses & simulations', lines:certifications.map(c => c.name + ' · ' + c.issuer) },
  { kicker:'Next chapter', title:'Software development', lines:['Seeking an internship to build practical software and gain hands-on engineering experience.'] },
];

export type ProfileId = 'aman' | 'recruiter' | 'developer' | 'creative';
export type SectionId = 'about' | 'journey' | 'originals' | 'picks' | 'skills' | 'moments' | 'story';

export const viewerProfiles: {
  id: ProfileId;
  name: string;
  blurb: string;
  color: string;
  order: SectionId[];
}[] = [
  {
    id: 'aman',
    name: 'Aman',
    blurb: 'The full series, in order',
    color: '#e5132b',
    order: ['about', 'journey', 'originals', 'picks', 'skills', 'moments', 'story'],
  },
  {
    id: 'recruiter',
    name: 'Recruiter',
    blurb: 'Resume, achievements & skills first',
    color: '#4cc9ff',
    order: ['story', 'moments', 'skills', 'originals', 'about', 'journey', 'picks'],
  },
  {
    id: 'developer',
    name: 'Developer',
    blurb: 'Projects, stack & GitHub first',
    color: '#46e3a8',
    order: ['originals', 'skills', 'journey', 'moments', 'about', 'picks', 'story'],
  },
  {
    id: 'creative',
    name: 'Creative',
    blurb: 'The story arc & highlights first',
    color: '#ffb547',
    order: ['journey', 'picks', 'originals', 'moments', 'about', 'skills', 'story'],
  },
];

export const sectionMeta: Record<SectionId, { nav: string; card: string; meta: string; palette: Palette }> = {
  about: { nav: 'About', card: 'About Me', meta: 'The Pilot • Education & training', palette: violet },
  journey: { nav: 'Journey', card: 'My Journey', meta: `${seasons.length} Seasons • ${seasons.reduce((n, s) => n + s.episodes.length, 0)} Episodes`, palette: amber },
  originals: { nav: 'Originals', card: 'My Projects', meta: `${projects.length} Originals`, palette: crimson },
  picks: { nav: 'Top Picks', card: 'Top Picks', meta: 'Top 10 from the resume', palette: jade },
  skills: { nav: 'Skills', card: 'My Skills', meta: `${skillCategories.length} Categories`, palette: ocean },
  moments: { nav: 'Moments', card: 'My Highlights', meta: `${achievements.length} Moments • ${certifications.length} Credentials`, palette: crimson },
  story: { nav: 'Resume', card: 'The Full Story', meta: 'Resume • View & download', palette: violet },
};
