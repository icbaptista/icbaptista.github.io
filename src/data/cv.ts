export type Entry = { when: string; what: string; where: string; desc?: string };

export const experience: Entry[] = [
  { when: 'Mar 2026 – now', what: 'AI Researcher', where: 'Instituto de Telecomunicações · SARDINE Lab', desc: 'Research assistant working on sustainable and multimodal AI systems, including vision-language models.' },
  { when: 'Jan – Dec 2025', what: 'AI MSc Research Fellow', where: 'Champalimaud Foundation', desc: 'Master’s thesis on interpretability for long-context and memory-augmented video-language models, from a human episodic-memory perspective.' },
  { when: 'Aug – Dec 2024', what: 'AI Research Engineer (intern)', where: 'Glintt Global', desc: 'Developed, maintained and evaluated RAG systems on Azure: retrieval, vector search and databases.' },
  { when: 'Jun 2023 – Mar 2024', what: 'Android Developer', where: 'Altice Labs', desc: 'Smart fitness coach app with real-time exercise form monitoring, in Flutter with computer vision. Led client meetings.' },
];

export const education: Entry[] = [
  { when: '2023 – 2025', what: 'MSc Software Engineering', where: 'Aveiro University', desc: 'Specialised in data and AI: deep learning, NLP, data engineering, large-scale and cloud computing.' },
  { when: '2021 – 2023', what: 'BSc Computer Science', where: 'Aveiro University', desc: 'Software design, APIs, full-stack, databases, security, CI/CD. Favourite subjects: AI, machine learning, distributed systems.' },
  { when: '2019 – 2021', what: 'Computational Engineering', where: 'Aveiro University', desc: 'Physics (quantum physics and waves), Calculus III and computer simulation in MATLAB.' },
];

export type Venture = { year: string; name: string; tagline: string; prize: string; desc: string };

// Things you built and pitched yourself, shown apart from employment.
export const ventures: Venture[] = [
  { year: '2023', name: 'SUSANO', tagline: 'A secure conversational LLM for companies’ private data', prize: '1st prize · Empreende+ entrepreneurship contest', desc: 'Our pitch: a conversational LLM tailored to a company’s private data, designed with security first.' },
  { year: '2022', name: 'SmartGains', tagline: 'A smart fitness coach that watches your form', prize: '1st prize · Aveiro Tech City Hackathon', desc: 'Built with my team at the hackathon: a Flutter app that uses computer vision to coach your workouts.' },
  { year: '2022', name: 'Debating Society', tagline: 'Founded the university’s debating society', prize: 'Founder · Aveiro University', desc: 'Founded it in 2022 and still run it, learning how associations work and how to manage a team.' },
];

export const awards: Entry[] = [
  { when: '2023', what: 'Empreende+ entrepreneurship contest — 1st prize', where: 'Aveiro', desc: 'Pitch for SUSANO, a secure conversational LLM for companies’ private data.' },
  { when: '2022', what: 'Aveiro Tech City Hackathon — 1st prize', where: 'Aveiro', desc: 'SmartGains, a smart fitness coach app built in Flutter with computer vision.' },
  { when: '2021', what: 'Merit scholarship', where: 'Aveiro University', desc: 'For incoming students with grades above 17.5 (mine: 18.4).' },
];

export const leadership: Entry[] = [
  { when: '2022 – now', what: 'Founder, Debating Society', where: 'Aveiro University', desc: 'Founded and run the university debating society.' },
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
