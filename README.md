# SGPA Calculator — IET Lucknow (Institute of Engineering and Technology)

A modern, responsive, and mathematically accurate **Semester Grade Point Average (SGPA) Calculator** specifically designed for **IET Lucknow (Institute of Engineering and Technology, Lucknow)** students following the official Autonomous / AKTU grading scheme and syllabus configuration.

---

## 🌟 Key Features

- **Exact IET Lucknow Semester III CSE-R Curriculum**: Preconfigured with all 10 subjects in official sequence with respective credits (Total: 23 Credits).
- **Exact 8-Tier Grading System**: Auto-maps obtained marks (0–100) to official Letter Grades (`A+`, `A`, `B+`, `B`, `C`, `D`, `E`, `F`) and Grade Points (10 down to 0).
- **Credit-Weighted SGPA Formula**: Strict implementation of $\text{SGPA} = \frac{\sum (\text{Credits} \times \text{Grade Point})}{\text{Total Credits}}$.
- **CSS Audit Course Rule**: Handles non-credit audit course `CSS` (0 credits) by displaying its grade while excluding it from denominator and numerator.
- **Real-Time Grade Feedback**: Shows live letter grade and grade point preview chips as marks are typed.
- **Minimalist Monochrome Theme**: Clean black-and-white aesthetic, refined typography, subtle shadows, and smooth transitions.
- **Robust Validation**: Rejects non-integer entries, negative values, and numbers above 100 with clear contextual alerts.
- **Quick Test Presets**: High Scorer, Good Performance, and Pass Threshold presets for instant one-click testing.
- **Interactive Result Breakdown**: Full statistical summary card, percentage conversion, and comprehensive subject-wise breakdown table.
- **Print & Export**: One-click print styling and summary copying to clipboard.
- **Zero Backend / 100% Client-Side**: Safe, fast, and works completely offline without storing personal data.

---

## 📚 Curriculum Structure: Semester III — CSE Regular

| # | Subject Name | Code | Credits | Type |
|---|---|---|:---:|---|
| 01 | Maths (Mathematics III) | KAS-302 | **4** | Theory |
| 02 | UHV (Universal Human Values) | KVE-301 | **3** | Theory |
| 03 | DSA (Data Structures & Algorithms) | KCS-301 | **4** | Theory |
| 04 | DLCO (Digital Logic & Computer Org.) | KCS-302 | **4** | Theory |
| 05 | DSTL (Discrete Structures & Theory of Logic) | KCS-303 | **4** | Theory |
| 06 | DSA Lab | KCS-351 | **1** | Practical |
| 07 | DLCO Lab | KCS-352 | **1** | Practical |
| 08 | Linux Lab | KCS-353 | **1** | Practical |
| 09 | Mini Proj (Mini Project / Internship) | KCS-354 | **1** | Practical |
| 10 | CSS (Computer System Security) | KNC-301 | **0** | Audit (Non-Credit) |

**Total Weighted Credits:** **23 Credits**

---

## 🎯 Official Grading System

| Minimum Marks | Maximum Marks | Grade | Grade Point | Remarks |
|:---:|:---:|:---:|:---:|---|
| 90 | 100 | **A+** | 10 | Outstanding |
| 80 | 89 | **A** | 9 | Excellent |
| 70 | 79 | **B+** | 8 | Very Good |
| 60 | 69 | **B** | 7 | Good |
| 50 | 59 | **C** | 6 | Average |
| 45 | 49 | **D** | 5 | Pass |
| 40 | 44 | **E** | 4 | Poor / Marginal |
| 0 | 39 | **F** | 0 | Fail |

---

## 🧮 SGPA Calculation Formula

$$\text{SGPA} = \frac{\sum (\text{Credits}_i \times \text{Grade Point}_i)}{\text{Total Credits}}$$

For Semester III (CSE Regular):

$$\text{SGPA} = \frac{4 \times \text{Maths GP} + 3 \times \text{UHV GP} + 4 \times \text{DSA GP} + 4 \times \text{DLCO GP} + 4 \times \text{DSTL GP} + 1 \times \text{DSA Lab GP} + 1 \times \text{DLCO Lab GP} + 1 \times \text{Linux Lab GP} + 1 \times \text{Mini Proj GP}}{23}$$

---

## 🚀 Getting Started

### Prerequisites

- Node.js (v18.0.0 or higher)
- npm or pnpm

### Installation & Run

```bash
# Clone or navigate to the directory
cd "c:\PERSONAL WORK\sgpa calculator"

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## 🏗️ Project Architecture

```
sgpa-calculator/
├── src/
│   ├── config/
│   │   ├── gradingConfig.ts   # Official 8-tier grading scale & grade detector
│   │   └── subjectConfig.ts   # Semester III CSE-R subjects, credits & dropdown options
│   ├── types/
│   │   └── calculator.ts      # TypeScript interfaces and contracts
│   ├── utils/
│   │   └── calculator.ts      # Input validator, SGPA calculation engine & presets
│   ├── components/
│   │   ├── Header.tsx                 # IET Lucknow branding & header
│   │   ├── SemesterBranchSelector.tsx # Semester & Branch dropdown selectors
│   │   ├── SubjectRow.tsx             # Interactive subject input row with live grade chip
│   │   ├── QuickActions.tsx           # Calculate SGPA & Reset All buttons
│   │   ├── ResultSection.tsx          # Large SGPA card & subject breakdown table
│   │   ├── GradeReferenceTable.tsx    # Official 4-column grading scale table
│   │   ├── FormulaSection.tsx         # Mathematical formula display & explanation
│   │   └── Footer.tsx                 # Minimalist footer
│   ├── App.tsx                # Main container & state management
│   ├── main.tsx               # React DOM entry point
│   └── index.css              # Tailwind directives & print styles
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

---

## 📄 License

Open-source under MIT License. Crafted for the engineering students of **IET Lucknow**.
