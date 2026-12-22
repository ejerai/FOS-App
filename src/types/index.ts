export type FileKind = 'pdf' | 'doc' | 'xls' | 'vid' | 'img';

export type Tone = 'amber' | 'blue' | 'violet' | 'green' | 'indigo' | 'sand';

export type DemoId = 'compress-image' | 'convert-format' | 'image-to-pdf' | 'documents' | 'video' | 'radial';

export interface Feature {
  id: DemoId;
  title: string;
  description: string;
  tone: Tone;
  /** HTML visual (mini UI) yang ditampilkan di dalam kartu. */
  visual: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FormatCell {
  text: string;
  yes?: boolean;
}

export interface FormatTab {
  id: string;
  label: string;
  icon: FileKind;
  columns: string[];
  rows: FormatCell[][];
}

export interface Persona {
  title: string;
  description: string;
  emoji: string;
  tint: string;
}

export interface Step {
  title: string;
  description: string;
}

/** Legal page content: each section holds paragraphs (p) and/or lists (ul). */
export type LegalBlock = { p: string } | { ul: string[] };

export interface LegalSection {
  id: string;
  title: string;
  blocks: LegalBlock[];
}

export interface LegalDoc {
  id: 'privacy' | 'terms';
  title: string;
  intro: string;
  sections: LegalSection[];
}
