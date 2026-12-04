import { GradeBoundary } from '../types/calculator';

export const GRADING_SCALE: GradeBoundary[] = [
  { minMarks: 90, maxMarks: 100, grade: 'A+', gradePoint: 10, description: 'Outstanding' },
  { minMarks: 80, maxMarks: 89, grade: 'A', gradePoint: 9, description: 'Excellent' },
  { minMarks: 70, maxMarks: 79, grade: 'B+', gradePoint: 8, description: 'Very Good' },
  { minMarks: 60, maxMarks: 69, grade: 'B', gradePoint: 7, description: 'Good' },
  { minMarks: 50, maxMarks: 59, grade: 'C', gradePoint: 6, description: 'Average' },
  { minMarks: 45, maxMarks: 49, grade: 'D', gradePoint: 5, description: 'Pass' },
  { minMarks: 40, maxMarks: 44, grade: 'E', gradePoint: 4, description: 'Poor / Marginal' },
  { minMarks: 0, maxMarks: 39, grade: 'F', gradePoint: 0, description: 'Fail' },
];

/**
 * Determines the grade and grade point for given marks (0 - 100)
 */
export function getGradeForMarks(marks: number): { grade: string; gradePoint: number; description: string } {
  // Clamp or locate in scale
  for (const boundary of GRADING_SCALE) {
    if (marks >= boundary.minMarks && marks <= boundary.maxMarks) {
      return {
        grade: boundary.grade,
        gradePoint: boundary.gradePoint,
        description: boundary.description,
      };
    }
  }

  // Fallback for edge cases
  if (marks < 0) {
    return { grade: 'F', gradePoint: 0, description: 'Fail' };
  }
  return { grade: 'A+', gradePoint: 10, description: 'Outstanding' };
}
