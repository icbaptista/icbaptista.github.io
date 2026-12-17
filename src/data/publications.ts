export type Publication = {
  title: string;
  authors: string; // wrap your own name in ** to bold it
  venue: string;
  year: number;
  links?: { label: string; href: string }[];
  selected?: boolean; // show on the home page
  bibtex?: string;    // shown behind a [bibtex] toggle
};

export const publications: Publication[] = [
  {
    title: 'Interpretability for Long-Context and Memory-Augmented Video-Language Models: an Episodic Memory Perspective',
    authors: '**Inês Castro**',
    venue: 'MSc thesis, Aveiro University · research at the Champalimaud Foundation',
    year: 2025,
    selected: true,
    bibtex: `@mastersthesis{castro2025interpretability,
  author = {Castro, In{\\^e}s},
  title  = {Interpretability for Long-Context and Memory-Augmented
            Video-Language Models: an Episodic Memory Perspective},
  school = {University of Aveiro},
  year   = {2025}
}`,
  },
];
