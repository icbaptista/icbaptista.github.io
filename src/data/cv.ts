export type Entry = { when: string; what: string; where: string; desc?: string };

export const experience: Entry[] = [
  { when: 'Mar 2026 – now', what: 'AI Researcher', where: 'Instituto de Telecomunicações · SARDINE Lab', desc: 'Research assistant working on sustainable and multimodal AI systems, including vision-language models.' },
  { when: 'Jan – Dec 2025', what: 'AI MSc Research Fellow', where: 'Champalimaud Foundation', desc: 'Master’s thesis on interpretability for long-context and memory-augmented video-language models, from a human episodic-memory perspective.' },
  { when: 'Jun 2023 – Mar 2024', what: 'Android Developer', where: 'Altice Labs', desc: 'Smart fitness coach app with real-time exercise form monitoring, in Flutter with computer vision. Led client meetings.' },
];

export const education: Entry[] = [
  { when: '2023 – 2025', what: 'MSc Software Engineering', where: 'Aveiro University', desc: 'Specialised in data and AI: deep learning, NLP, data engineering, large-scale and cloud computing.' },
  { when: '2021 – 2023', what: 'BSc Computer Science', where: 'Aveiro University', desc: 'Software design, APIs, full-stack, databases, security, CI/CD. Favourite subjects: AI, machine learning, distributed systems.' },
  { when: '2019 – 2021', what: 'Computational Engineering', where: 'Aveiro University', desc: 'Physics (quantum physics and waves), Calculus III and computer simulation in MATLAB.' },
];

export const awards: Entry[] = [
  { when: '2023', what: 'Empreende+ entrepreneurship contest — 1st prize', where: 'Aveiro', desc: 'Pitch for SUSANO, a secure conversational LLM for companies’ private data.' },
  { when: '2022', what: 'Aveiro Tech City Hackathon — 1st prize', where: 'Aveiro', desc: 'SmartGains, a smart fitness coach app built in Flutter with computer vision.' },
  { when: '2021', what: 'Merit scholarship', where: 'Aveiro University', desc: 'For incoming students with grades above 17.5 (mine: 18.4).' },
];

export const leadership: Entry[] = [
  { when: '2022 – now', what: 'Founder, Debating Society', where: 'Aveiro University', desc: 'Founded the university’s debating society and still run it: organising debates and managing the team.' },
];

export type Media = {
  year: string;
  kind: 'Talk' | 'Video' | 'Blog' | 'Press';
  title: string;
  where: string;
  href: string;
  thumb?: string;  // image in public/media/; YouTube links get their thumbnail automatically
  credit?: string; // photo credit shown on hover
};

// Talks, videos, blog posts and press. Newest first. Paste links from LinkedIn's Featured section here.
export const media: Media[] = [
  // { year: '2025', kind: 'Blog', title: '...', where: 'European Leadership Academy', href: 'https://...' },
  // { year: '2024', kind: 'Video', title: '...', where: 'YouTube', href: 'https://www.youtube.com/watch?v=...' },
  // { year: '2023', kind: 'Press', title: '...', where: 'Universidade de Aveiro news', href: 'https://www.ua.pt/...', thumb: '/media/ua-empreende-2023.jpg', credit: 'Universidade de Aveiro' },
  { year: '2022', kind: 'Press', title: 'Hackathon to help identify sports talent — on our winning team, SmartGains', where: 'Altice Labs blog', href: 'https://www.alticelabs.com/blog/hackathon-to-help-identify-sports-talent/', thumb: '/media/altice-hackathon-2022.jpg', credit: 'Altice Labs' },
];

export const skills: { title: string; items: string[] }[] = [
  { title: 'AI & ML', items: ['PyTorch', 'Deep learning', 'Vision-language models', 'Computer vision', 'NLP', 'RAG & vector search'] },
  { title: 'Engineering', items: ['Python', 'C / C++', 'Java', 'Docker', 'Linux', 'Distributed systems', 'SQL & NoSQL', 'PySpark'] },
  { title: 'Cloud & apps', items: ['AWS', 'Azure', 'Flutter', 'React Native', 'Full-stack'] },
];

export const languages = [
  { name: 'Portuguese', level: 'Native' },
  { name: 'English', level: 'Fluent' },
  { name: 'German', level: 'Basic' },
  { name: 'French', level: 'Basic' },
];
