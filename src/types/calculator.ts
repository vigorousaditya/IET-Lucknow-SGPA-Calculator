export interface Subject {
  id: string;
  name: string;
  fullName: string;
  credits: number;
  code?: string;
  category: 'theory' | 'lab' | 'project' | 'audit';
}

export interface GradeBoundary {
  minMarks: number;
  maxMarks: number;
  grade: string;
  gradePoint: number;
  description: string;
}

export interface SubjectResult {
  subject: Subject;
  marks: number;
  grade: string;
  gradePoint: number;
  creditPoints: number; // credits * gradePoint
}

export interface CalculationResult {
  totalCredits: number;
  totalWeightedPoints: number;
  sgpa: number;
  percentageEquivalent: number;
  subjects: SubjectResult[];
  calculatedAt: string;
}
