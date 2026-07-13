export interface Curriculum { id: string; title: string; modules: Module[]; difficulty: 'beginner' | 'intermediate' | 'advanced'; estimatedHours: number; }
export interface Module { id: string; title: string; content: string; quizzes: Quiz[]; completed: boolean; score?: number; }
export interface Quiz { id: string; question: string; options: string[]; correctIndex: number; }
export function generatePersonalizedPath(skills: string[], goal: string): Curriculum {
  const modules: Module[] = [{ id: 'm1', title: 'Getting Started', content: 'Introduction to the topic.', quizzes: [{ id: 'q1', question: 'What is this about?', options: ['A', 'B', 'C', 'D'], correctIndex: 0 }], completed: false }];
  return { id: 'cur-' + Date.now(), title: Path to , modules, difficulty: skills.length < 3 ? 'beginner' : 'intermediate', estimatedHours: modules.length * 2 };
}
