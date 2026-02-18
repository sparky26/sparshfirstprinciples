export interface ChapterMeta {
  id: string
  number: number
  title: string
  subtitle: string
}

export const chapters: ChapterMeta[] = [
  { id: 'ai-fp-01', number: 1, title: 'The Wake-Up Call', subtitle: 'Why Everything You Know About AI in Audit Is Already Outdated' },
  { id: 'ai-fp-02', number: 2, title: 'The Thesis', subtitle: 'Why This Guide Exists — The Uncomfortable Truth About AI in Audit' },
  { id: 'ai-fp-03', number: 3, title: 'First Principles Thinking', subtitle: 'The Mental Model That Changes Everything' },
  { id: 'ai-fp-04', number: 4, title: 'The Data Foundation', subtitle: 'Why AI Is Only as Good as What You Feed It' },
  { id: 'ai-fp-05', number: 5, title: 'Rules vs. Probability', subtitle: 'The Two Engines of AI — and Why It Matters for Audit' },
  { id: 'ai-fp-06', number: 6, title: 'The Art of Decomposition', subtitle: 'Breaking Complex Problems into Solvable Pieces' },
  { id: 'ai-fp-07', number: 7, title: 'Evidence Standards in the AI Age', subtitle: 'When Can You Trust AI Output?' },
  { id: 'ai-fp-08', number: 8, title: 'What Generative AI Can and Cannot Do', subtitle: 'An Honest Assessment for Audit Professionals' },
  { id: 'ai-fp-09', number: 9, title: 'The Decision Tree', subtitle: 'A Practical Framework for AI Adoption' },
  { id: 'ai-fp-10', number: 10, title: 'Controls That Actually Work', subtitle: 'Building a Safety Net for AI-Assisted Audit' },
  { id: 'ai-fp-11', number: 11, title: 'Anatomy of an AI-Assisted Audit Failure', subtitle: 'An Interactive Case Study' },
  { id: 'ai-fp-12', number: 12, title: 'The CLEAR Framework and Vendor Assessment', subtitle: 'Evaluating AI Tools with Professional Scepticism' },
  { id: 'ai-fp-13', number: 13, title: 'The Dare', subtitle: 'Your 30-Day First Principles Challenge' },
]

export function getChapterByIndex(index: number): ChapterMeta | undefined {
  return chapters[index]
}

export function getChapterById(id: string): ChapterMeta | undefined {
  return chapters.find(ch => ch.id === id)
}

export function getAdjacentChapters(id: string): { prev?: ChapterMeta; next?: ChapterMeta } {
  const index = chapters.findIndex(ch => ch.id === id)
  return {
    prev: index > 0 ? chapters[index - 1] : undefined,
    next: index < chapters.length - 1 ? chapters[index + 1] : undefined,
  }
}
