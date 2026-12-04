import { Subject, SubjectResult, CalculationResult } from '../types/calculator';
import { getGradeForMarks } from '../config/gradingConfig';

export interface ValidationState {
  isValid: boolean;
  error?: string;
  parsedMarks?: number;
}

/**
 * Validates a single marks input string.
 * Must be integer between 0 and 100.
 */
export function validateMarksInput(value: string): ValidationState {
  const trimmed = value.trim();

  if (trimmed === '') {
    return {
      isValid: false,
      error: 'Marks are required',
    };
  }

  // Check if it is a valid integer (no decimals, no special characters, no scientific notation)
  if (!/^\d+$/.test(trimmed)) {
    if (trimmed.includes('.')) {
      return {
        isValid: false,
        error: 'Only integer marks allowed (no decimals)',
      };
    }
    if (trimmed.startsWith('-')) {
      return {
        isValid: false,
        error: 'Marks cannot be negative',
      };
    }
    return {
      isValid: false,
      error: 'Please enter a valid whole number',
    };
  }

  const num = parseInt(trimmed, 10);

  if (num < 0) {
    return {
      isValid: false,
      error: 'Marks cannot be less than 0',
    };
  }

  if (num > 100) {
    return {
      isValid: false,
      error: 'Marks cannot exceed 100',
    };
  }

  return {
    isValid: true,
    parsedMarks: num,
  };
}

/**
 * Calculates SGPA strictly according to the formula:
 * SGPA = Σ (Credits × Grade Point) / Total Credits
 * Audit courses have 0 credits, so they naturally contribute 0 to numerator and 0 to denominator.
 */
export function calculateSGPAResult(
  subjects: Subject[],
  marksMap: Record<string, string>
): {
  success: boolean;
  errors: Record<string, string>;
  result?: CalculationResult;
} {
  const errors: Record<string, string> = {};
  const subjectResults: SubjectResult[] = [];
  let totalWeightedPoints = 0;
  let totalCredits = 0;

  for (const subject of subjects) {
    const rawVal = marksMap[subject.id] ?? '';
    const validation = validateMarksInput(rawVal);

    if (!validation.isValid || validation.parsedMarks === undefined) {
      errors[subject.id] = validation.error || 'Invalid marks';
    } else {
      const marks = validation.parsedMarks;
      const { grade, gradePoint } = getGradeForMarks(marks);
      const creditPoints = subject.credits * gradePoint;

      if (subject.credits > 0) {
        totalCredits += subject.credits;
        totalWeightedPoints += creditPoints;
      }

      subjectResults.push({
        subject,
        marks,
        grade,
        gradePoint,
        creditPoints,
      });
    }
  }

  if (Object.keys(errors).length > 0) {
    return {
      success: false,
      errors,
    };
  }

  if (totalCredits === 0) {
    return {
      success: false,
      errors: { general: 'Total credits cannot be zero' },
    };
  }

  const rawSGPA = totalWeightedPoints / totalCredits;
  const roundedSGPA = Math.round(rawSGPA * 100) / 100;
  // Standard conversion or percentage approximation
  const percentageEquivalent = Math.round(roundedSGPA * 10 * 100) / 100;

  return {
    success: true,
    errors: {},
    result: {
      totalCredits,
      totalWeightedPoints,
      sgpa: roundedSGPA,
      percentageEquivalent,
      subjects: subjectResults,
      calculatedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
    },
  };
}

/**
 * Dynamically generates sample presets for any subject list
 */
export function generatePresetsForSubjects(subjects: Subject[]): Record<string, { label: string; description: string; marks: Record<string, string> }> {
  const topperMarks: Record<string, string> = {};
  const avgMarks: Record<string, string> = {};
  const passMarks: Record<string, string> = {};

  const topperValues = [92, 95, 91, 94, 96, 90, 93, 91, 95, 88];
  const avgValues = [78, 74, 82, 76, 80, 85, 75, 78, 80, 72];
  const passValues = [55, 62, 58, 48, 52, 65, 60, 56, 60, 50];

  subjects.forEach((s, idx) => {
    topperMarks[s.id] = String(topperValues[idx % topperValues.length]);
    avgMarks[s.id] = String(avgValues[idx % avgValues.length]);
    passMarks[s.id] = String(passValues[idx % passValues.length]);
  });

  return {
    topper: {
      label: 'High Scorer (9+)',
      description: 'Outstanding scores (90-96) across all courses',
      marks: topperMarks,
    },
    average: {
      label: 'Average (7.5-8)',
      description: 'Solid consistent scores (70-85)',
      marks: avgMarks,
    },
    passing: {
      label: 'Passing (5-6)',
      description: 'Passing range scores (48-65)',
      marks: passMarks,
    },
  };
}

/**
 * Static presets for Semester III CSE (backwards compatibility)
 */
export const SAMPLE_PRESETS: Record<string, { label: string; description: string; marks: Record<string, string> }> = {
  topper: {
    label: 'High Scorer (9+)',
    description: 'Outstanding performance across theory and practicals',
    marks: {
      maths: '92',
      uhv: '88',
      dsa: '94',
      dlco: '91',
      dstl: '90',
      dsa_lab: '95',
      dlco_lab: '92',
      linux_lab: '90',
      mini_proj: '94',
      css: '85',
    },
  },
  average: {
    label: 'Average (7.5-8)',
    description: 'Typical solid semester performance',
    marks: {
      maths: '76',
      uhv: '72',
      dsa: '81',
      dlco: '74',
      dstl: '78',
      dsa_lab: '85',
      dlco_lab: '82',
      linux_lab: '80',
      mini_proj: '80',
      css: '70',
    },
  },
  passing: {
    label: 'Passing (5-6)',
    description: 'Clear passing performance across subjects',
    marks: {
      maths: '55',
      uhv: '62',
      dsa: '58',
      dlco: '48',
      dstl: '52',
      dsa_lab: '65',
      dlco_lab: '62',
      linux_lab: '60',
      mini_proj: '60',
      css: '50',
    },
  },
};
