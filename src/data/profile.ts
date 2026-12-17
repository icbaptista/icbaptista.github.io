// Everything about you that appears on more than one page lives here.
export const profile = {
  name: 'Inês Castro',
  role: 'AI Researcher · AI Engineer',
  affiliation: 'SARDINE Lab, Instituto de Telecomunicações',
  photo: '/photo.png',
  cvPdf: '', // add a phone-free CV at public/cv.pdf, then set this to '/cv.pdf'
  bio: [
    'I am an AI researcher at the SARDINE Lab, Instituto de Telecomunicações, working on sustainable and multimodal AI systems, including vision-language models.',
    'My MSc thesis, done at the Champalimaud Foundation, studied interpretability for long-context and memory-augmented video-language models through the lens of human episodic memory. Before research, I built RAG systems on Azure at Glintt and mobile computer-vision apps at Altice Labs.',
  ],
  interests: ['Vision-language models', 'Memory in neural networks', 'Interpretability', 'Multimodal & sustainable AI'],
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/in%C3%AAs-castro-baptista/' },
    // { label: 'GitHub', href: 'https://github.com/<username>' },
    // { label: 'Google Scholar', href: 'https://scholar.google.com/citations?user=<id>' },
    // { label: 'Email', href: 'mailto:<address>' },
  ],
};
