// Pure Node.js verification script to check math and grading system
const GRADING_SCALE = [
  { minMarks: 90, maxMarks: 100, grade: 'A+', gradePoint: 10 },
  { minMarks: 80, maxMarks: 89, grade: 'A', gradePoint: 9 },
  { minMarks: 70, maxMarks: 79, grade: 'B+', gradePoint: 8 },
  { minMarks: 60, maxMarks: 69, grade: 'B', gradePoint: 7 },
  { minMarks: 50, maxMarks: 59, grade: 'C', gradePoint: 6 },
  { minMarks: 45, maxMarks: 49, grade: 'D', gradePoint: 5 },
  { minMarks: 40, maxMarks: 44, grade: 'E', gradePoint: 4 },
  { minMarks: 0, maxMarks: 39, grade: 'F', gradePoint: 0 },
];

function getGradeForMarks(marks) {
  for (const boundary of GRADING_SCALE) {
    if (marks >= boundary.minMarks && marks <= boundary.maxMarks) {
      return { grade: boundary.grade, gradePoint: boundary.gradePoint };
    }
  }
  return marks < 0 ? { grade: 'F', gradePoint: 0 } : { grade: 'A+', gradePoint: 10 };
}

const SUBJECTS = [
  { id: 'maths', name: 'Maths', credits: 4 },
  { id: 'uhv', name: 'UHV', credits: 3 },
  { id: 'dsa', name: 'DSA', credits: 4 },
  { id: 'dlco', name: 'DLCO', credits: 4 },
  { id: 'dstl', name: 'DSTL', credits: 4 },
  { id: 'dsa_lab', name: 'DSA Lab', credits: 1 },
  { id: 'dlco_lab', name: 'DLCO Lab', credits: 1 },
  { id: 'linux_lab', name: 'Linux Lab', credits: 1 },
  { id: 'mini_proj', name: 'Mini Proj', credits: 1 },
  { id: 'css', name: 'CSS', credits: 0 },
];

console.log('--- 1. Testing Grade Boundaries ---');
const tests = [
  [100, 'A+', 10], [90, 'A+', 10],
  [89, 'A', 9], [80, 'A', 9],
  [79, 'B+', 8], [70, 'B+', 8],
  [69, 'B', 7], [60, 'B', 7],
  [59, 'C', 6], [50, 'C', 6],
  [49, 'D', 5], [45, 'D', 5],
  [44, 'E', 4], [40, 'E', 4],
  [39, 'F', 0], [0, 'F', 0]
];

tests.forEach(([m, g, gp]) => {
  const res = getGradeForMarks(m);
  if (res.grade !== g || res.gradePoint !== gp) {
    throw new Error(`Failed for marks ${m}: got ${res.grade} (${res.gradePoint}), expected ${g} (${gp})`);
  }
});
console.log('✓ All 16 boundary tests passed!');

console.log('--- 2. Testing Semester III CSE-R Credit Structure ---');
const totalCredits = SUBJECTS.reduce((sum, s) => sum + s.credits, 0);
console.log(`Total calculated credits: ${totalCredits}`);
if (totalCredits !== 23) {
  throw new Error(`Expected 23 total credits, got ${totalCredits}`);
}
console.log('✓ Total credits check: 23 credits confirmed!');

console.log('--- 3. Testing Mathematical Formula Sample 1 ---');
// Sample 1: All 90s
const all90s = SUBJECTS.map(s => ({
  ...s,
  marks: 90,
  gp: getGradeForMarks(90).gradePoint,
  pts: s.credits * getGradeForMarks(90).gradePoint
}));
const totalPts1 = all90s.reduce((sum, s) => sum + s.pts, 0);
const sgpa1 = totalPts1 / totalCredits;
console.log(`All 90 marks -> Weighted points: ${totalPts1}, SGPA: ${sgpa1.toFixed(2)} / 10.00`);
if (sgpa1 !== 10) throw new Error('SGPA for all 90+ should be 10.00');

console.log('--- 4. Testing Mathematical Formula Sample 2 (User Example) ---');
const sample2Marks = {
  maths: 85,    // 4 * 9 = 36
  uhv: 75,      // 3 * 8 = 24
  dsa: 92,      // 4 * 10 = 40
  dlco: 88,     // 4 * 9 = 36
  dstl: 82,     // 4 * 9 = 36
  dsa_lab: 95,  // 1 * 10 = 10
  dlco_lab: 90, // 1 * 10 = 10
  linux_lab: 91,// 1 * 10 = 10
  mini_proj: 92,// 1 * 10 = 10
  css: 88,      // 0 * 9 = 0
};

let weightedSum = 0;
SUBJECTS.forEach(s => {
  const m = sample2Marks[s.id];
  const gp = getGradeForMarks(m).gradePoint;
  const weighted = s.credits * gp;
  weightedSum += weighted;
  console.log(`  ${s.name} (${s.credits} Cr): Marks=${m} -> GP=${gp} -> Weighted=${weighted}`);
});

const calculatedSGPA = (weightedSum / totalCredits).toFixed(2);
console.log(`Total Weighted Sum: ${weightedSum}`);
console.log(`Calculated SGPA: ${calculatedSGPA}`);
if (weightedSum !== 212) throw new Error(`Expected 212 weighted sum, got ${weightedSum}`);
if (calculatedSGPA !== '9.22') throw new Error(`Expected 9.22 SGPA, got ${calculatedSGPA}`);

console.log('--- ALL MATHEMATICAL CHECKS PASSED PERFECTLY! ---');
