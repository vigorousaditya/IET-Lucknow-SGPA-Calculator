import { Subject } from '../types/calculator';

export interface SemesterOption {
  value: string;
  label: string;
  isAvailable: boolean;
}

export interface BranchOption {
  value: string;
  label: string;
  fullName: string;
  isAvailable: boolean;
}

export const SEMESTER_OPTIONS: SemesterOption[] = [
  { value: 'I', label: 'Semester I', isAvailable: true },
  { value: 'II', label: 'Semester II', isAvailable: true },
  { value: 'III', label: 'Semester III', isAvailable: true },
  { value: 'IV', label: 'Semester IV', isAvailable: true },
  { value: 'V', label: 'Semester V', isAvailable: true },
  { value: 'VI', label: 'Semester VI', isAvailable: true },
  { value: 'VII', label: 'Semester VII', isAvailable: true },
  { value: 'VIII', label: 'Semester VIII', isAvailable: true },
];

export const BRANCH_OPTIONS: BranchOption[] = [
  { value: 'CSE-R', label: 'CSE-R', fullName: 'Computer Science & Engineering (Regular)', isAvailable: true },
  { value: 'CSE-AI', label: 'CSE-AI', fullName: 'Computer Science & Engineering (Artificial Intelligence)', isAvailable: true },
  { value: 'CSE-SF', label: 'CSE-SF', fullName: 'Computer Science & Engineering (Self Finance)', isAvailable: true },
  { value: 'ECE', label: 'ECE', fullName: 'Electronics & Communication Engineering', isAvailable: true },
  { value: 'EE', label: 'EE', fullName: 'Electrical Engineering', isAvailable: true },
  { value: 'ME', label: 'ME', fullName: 'Mechanical Engineering', isAvailable: true },
  { value: 'CE', label: 'CE', fullName: 'Civil Engineering', isAvailable: true },
  { value: 'CHE', label: 'CHE', fullName: 'Chemical Engineering', isAvailable: true },
];

/* =========================================================================
   FIRST YEAR CURRICULUM (Sem I & Sem II — Physics & Chemistry Cycles)
   ========================================================================= */

const CHEM_CYCLE_SEM_I: Subject[] = [
  { id: 'maths1', name: 'Maths', fullName: 'Engineering Mathematics-I', code: 'IAS103', credits: 4, category: 'theory' },
  { id: 'chem', name: 'Chemistry', fullName: 'Engineering Chemistry', code: 'IAS102', credits: 4, category: 'theory' },
  { id: 'ece', name: 'ECE', fullName: 'Fundamentals of Electronics Engineering', code: 'IEC101', credits: 3, category: 'theory' },
  { id: 'mech', name: 'Mechanical', fullName: 'Fundamentals of Mechanical Engineering', code: 'IME101', credits: 3, category: 'theory' },
  { id: 'soft_skills', name: 'Soft Skills', fullName: 'Soft Skills & Professional Communication', code: 'IAS105', credits: 2, category: 'theory' },
  { id: 'ai', name: 'AI', fullName: 'Artificial Intelligence', code: 'ICS102', credits: 2, category: 'theory' },
  { id: 'chem_lab', name: 'Chem Lab', fullName: 'Engineering Chemistry Lab', code: 'IAS152', credits: 1, category: 'lab' },
  { id: 'ece_lab', name: 'ECE Lab', fullName: 'Electronics Engineering Lab', code: 'IEC151', credits: 1, category: 'lab' },
  { id: 'eng_lab', name: 'English Lab', fullName: 'English Language Lab', code: 'IAS155', credits: 1, category: 'lab' },
  { id: 'ws_lab', name: 'Workshop', fullName: 'Workshop Practice Lab', code: 'IWS151', credits: 1, category: 'lab' },
];

const PHYSICS_CYCLE_SEM_I: Subject[] = [
  { id: 'maths1', name: 'Maths', fullName: 'Engineering Mathematics-I', code: 'IAS103', credits: 4, category: 'theory' },
  { id: 'phy', name: 'Physics', fullName: 'Engineering Physics', code: 'IAS101', credits: 4, category: 'theory' },
  { id: 'ee', name: 'EE', fullName: 'Fundamentals of Electrical Engineering', code: 'IEE101', credits: 3, category: 'theory' },
  { id: 'pps', name: 'PPS', fullName: 'Programming for Problem Solving', code: 'ICS101', credits: 3, category: 'theory' },
  { id: 'evs', name: 'EVS', fullName: 'Environment and Ecology', code: 'IAS104', credits: 2, category: 'theory' },
  { id: 'iks', name: 'IKS', fullName: 'Indian Knowledge System', code: 'IVA101', credits: 2, category: 'theory' },
  { id: 'phy_lab', name: 'Physics Lab', fullName: 'Engineering Physics Lab', code: 'IAS151', credits: 1, category: 'lab' },
  { id: 'ee_lab', name: 'EE Lab', fullName: 'Basic Electrical Engineering Lab', code: 'IEE151', credits: 1, category: 'lab' },
  { id: 'pps_lab', name: 'PPS Lab', fullName: 'Programming for Problem Solving Lab', code: 'ICS151', credits: 1, category: 'lab' },
  { id: 'graphics_lab', name: 'Graphics Lab', fullName: 'Engineering Graphics & Design Lab', code: 'ICE151', credits: 1, category: 'lab' },
];

const CHEM_CYCLE_SEM_II: Subject[] = [
  { id: 'maths2', name: 'Maths', fullName: 'Engineering Mathematics-II', code: 'IAS203', credits: 4, category: 'theory' },
  { id: 'chem', name: 'Chemistry', fullName: 'Engineering Chemistry', code: 'IAS202', credits: 4, category: 'theory' },
  { id: 'ece', name: 'ECE', fullName: 'Fundamentals of Electronics Engineering', code: 'IEC201', credits: 3, category: 'theory' },
  { id: 'mech', name: 'Mechanical', fullName: 'Fundamentals of Mechanical Engineering', code: 'IME201', credits: 3, category: 'theory' },
  { id: 'soft_skills', name: 'Soft Skills', fullName: 'Soft Skills & Professional Communication', code: 'IAS205', credits: 2, category: 'theory' },
  { id: 'ai', name: 'AI', fullName: 'Artificial Intelligence', code: 'ICS202', credits: 2, category: 'theory' },
  { id: 'chem_lab', name: 'Chem Lab', fullName: 'Engineering Chemistry Lab', code: 'IAS252', credits: 1, category: 'lab' },
  { id: 'ece_lab', name: 'ECE Lab', fullName: 'Electronics Engineering Lab', code: 'IEC251', credits: 1, category: 'lab' },
  { id: 'eng_lab', name: 'English Lab', fullName: 'English Language Lab', code: 'IAS255', credits: 1, category: 'lab' },
  { id: 'ws_lab', name: 'Workshop', fullName: 'Workshop Practice Lab', code: 'IWS251', credits: 1, category: 'lab' },
];

const PHYSICS_CYCLE_SEM_II: Subject[] = [
  { id: 'maths2', name: 'Maths', fullName: 'Engineering Mathematics-II', code: 'IAS203', credits: 4, category: 'theory' },
  { id: 'phy', name: 'Physics', fullName: 'Engineering Physics', code: 'IAS201', credits: 4, category: 'theory' },
  { id: 'ee', name: 'EE', fullName: 'Fundamentals of Electrical Engineering', code: 'IEE201', credits: 3, category: 'theory' },
  { id: 'pps', name: 'PPS', fullName: 'Programming for Problem Solving', code: 'ICS201', credits: 3, category: 'theory' },
  { id: 'evs', name: 'EVS', fullName: 'Environment and Ecology', code: 'IAS204', credits: 2, category: 'theory' },
  { id: 'iks', name: 'IKS', fullName: 'Indian Knowledge System', code: 'IVA201', credits: 2, category: 'theory' },
  { id: 'phy_lab', name: 'Physics Lab', fullName: 'Engineering Physics Lab', code: 'IAS251', credits: 1, category: 'lab' },
  { id: 'ee_lab', name: 'EE Lab', fullName: 'Basic Electrical Engineering Lab', code: 'IEE251', credits: 1, category: 'lab' },
  { id: 'pps_lab', name: 'PPS Lab', fullName: 'Programming for Problem Solving Lab', code: 'ICS251', credits: 1, category: 'lab' },
  { id: 'graphics_lab', name: 'Graphics Lab', fullName: 'Engineering Graphics & Design Lab', code: 'ICE251', credits: 1, category: 'lab' },
];

/* =========================================================================
   CSE REGULAR & CSE-SF & CSE-AI CURRICULUM
   ========================================================================= */

export const SEMESTER_III_CSE_SUBJECTS: Subject[] = [
  { id: 'maths', name: 'Maths IV / IDC', fullName: 'Mathematics IV/ IDC', code: 'KAS-302', credits: 4, category: 'theory' },
  { id: 'uhv', name: 'UHV / Tech Comm', fullName: 'Universal Human Values/ Tech Comm', code: 'KVE-301', credits: 3, category: 'theory' },
  { id: 'dsa', name: 'DSA', fullName: 'Data Structures and Algorithms', code: 'KCS-301', credits: 4, category: 'theory' },
  { id: 'dlco', name: 'DLCO', fullName: 'Digital Logic and Computer Organization', code: 'KCS-302', credits: 4, category: 'theory' },
  { id: 'dstl', name: 'DSTL', fullName: 'Discrete Structures and Theory of Logic', code: 'KCS-303', credits: 4, category: 'theory' },
  { id: 'dsa_lab', name: 'DSA Lab', fullName: 'Data Structures and Algorithms Lab', code: 'KCS-351', credits: 1, category: 'lab' },
  { id: 'dlco_lab', name: 'DLCO Lab', fullName: 'Digital Logic and Computer Organization Lab', code: 'KCS-352', credits: 1, category: 'lab' },
  { id: 'linux_lab', name: 'Linux Lab', fullName: 'Linux Administration / Tools Lab', code: 'KCS-353', credits: 1, category: 'lab' },
  { id: 'mini_proj', name: 'Mini Proj', fullName: 'Mini Project or Internship Assessment', code: 'KCS-354', credits: 1, category: 'project' },
  { id: 'css', name: 'CSS / Python', fullName: 'Computer System Security (Audit Non-Credit)', code: 'KNC-301', credits: 0, category: 'audit' },
];

const CSE_SEM_IV_SUBJECTS: Subject[] = [
  { id: 'maths4', name: 'Maths IV / IDC', fullName: 'Mathematics IV / Inter-Departmental Course', code: 'KAS-402', credits: 4, category: 'theory' },
  { id: 'tech_comm', name: 'Tech Comm', fullName: 'Technical Communication', code: 'KAS-401', credits: 3, category: 'theory' },
  { id: 'os', name: 'Operating Systems', fullName: 'Operating Systems', code: 'KCS-401', credits: 4, category: 'theory' },
  { id: 'java', name: 'OOPs with Java', fullName: 'Object Oriented Programming with Java', code: 'KCS-402', credits: 4, category: 'theory' },
  { id: 'tafl', name: 'TAFL', fullName: 'Theory of Automata and Formal Languages', code: 'KCS-403', credits: 4, category: 'theory' },
  { id: 'os_lab', name: 'OS Lab', fullName: 'Operating Systems Lab', code: 'KCS-451', credits: 1, category: 'lab' },
  { id: 'java_lab', name: 'Java Lab', fullName: 'Java Programming Lab', code: 'KCS-452', credits: 1, category: 'lab' },
  { id: 'py_lab', name: 'Python Lab', fullName: 'Python Programming Lab', code: 'KCS-453', credits: 1, category: 'lab' },
  { id: 'web_proj', name: 'Web Tech Mini Proj', fullName: 'Web Technology Mini Project', code: 'KCS-454', credits: 1, category: 'project' },
  { id: 'py_audit', name: 'CSS / Python Programming', fullName: 'Python Programming (Audit Non-Credit)', code: 'KNC-402', credits: 0, category: 'audit' },
];

const CSE_SEM_V_SUBJECTS: Subject[] = [
  { id: 'dbms', name: 'DBMS', fullName: 'Database Management Systems', code: 'KCS-501', credits: 4, category: 'theory' },
  { id: 'daa', name: 'DAA', fullName: 'Design and Analysis of Algorithms', code: 'KCS-502', credits: 4, category: 'theory' },
  { id: 'compiler', name: 'Compiler Design', fullName: 'Compiler Design', code: 'KCS-503', credits: 4, category: 'theory' },
  { id: 'dept_elec1', name: 'Dept Elective-I', fullName: 'Departmental Elective I', code: 'KCS-051', credits: 3, category: 'theory' },
  { id: 'dept_elec2', name: 'Dept Elective-II', fullName: 'Departmental Elective II', code: 'KCS-055', credits: 3, category: 'theory' },
  { id: 'dbms_lab', name: 'DBMS Lab', fullName: 'Database Management Systems Lab', code: 'KCS-551', credits: 1, category: 'lab' },
  { id: 'daa_lab', name: 'DAA Lab', fullName: 'Design and Analysis of Algorithms Lab', code: 'KCS-552', credits: 1, category: 'lab' },
  { id: 'comp_lab', name: 'Compiler Lab', fullName: 'Compiler Design Lab', code: 'KCS-553', credits: 1, category: 'lab' },
  { id: 'mini_proj5', name: 'Mini Project', fullName: 'Mini Project / Internship Assessment', code: 'KCS-554', credits: 1, category: 'project' },
  { id: 'const_audit', name: 'Constitution of India', fullName: 'Constitution of India (Audit Non-Credit)', code: 'KNC-501', credits: 0, category: 'audit' },
];

const CSE_SEM_VI_SUBJECTS: Subject[] = [
  { id: 'se', name: 'Software Engineering', fullName: 'Software Engineering', code: 'KCS-601', credits: 4, category: 'theory' },
  { id: 'ai', name: 'Artificial Intelligence', fullName: 'Artificial Intelligence', code: 'KCS-602', credits: 4, category: 'theory' },
  { id: 'cn', name: 'Computer Networks', fullName: 'Computer Networks', code: 'KCS-603', credits: 4, category: 'theory' },
  { id: 'dept_elec3', name: 'Dept Elective-III', fullName: 'Departmental Elective III', code: 'KCS-061', credits: 3, category: 'theory' },
  { id: 'open_elec1', name: 'Open Elective-I', fullName: 'Open Elective Course I', code: 'KOE-061', credits: 3, category: 'theory' },
  { id: 'se_lab', name: 'SE Lab', fullName: 'Software Engineering Lab', code: 'KCS-651', credits: 1, category: 'lab' },
  { id: 'ai_lab', name: 'AI Lab', fullName: 'Artificial Intelligence Lab', code: 'KCS-652', credits: 1, category: 'lab' },
  { id: 'cn_lab', name: 'Networks Lab', fullName: 'Computer Networks Lab', code: 'KCS-653', credits: 1, category: 'lab' },
  { id: 'startup', name: 'Seminar / Startup', fullName: 'Seminar / Startup Assessment', code: 'KCS-654', credits: 1, category: 'project' },
  { id: 'itk_audit', name: 'Indian Traditional Knowledge', fullName: 'Essence of Indian Traditional Knowledge (Audit)', code: 'KNC-602', credits: 0, category: 'audit' },
];

const CSE_SEM_VII_SUBJECTS: Subject[] = [
  { id: 'pme', name: 'Project Mgmt & Entr', fullName: 'Project Management & Entrepreneurship', code: 'IHU701', credits: 3, category: 'theory' },
  { id: 'dept_elec4', name: 'Dept Elective-IV', fullName: 'Departmental Elective IV', code: 'KCS-071', credits: 3, category: 'theory' },
  { id: 'open_elec2', name: 'Open Elective-II', fullName: 'Open Elective Course II', code: 'IOE-071', credits: 3, category: 'theory' },
  { id: 'open_elec3', name: 'Open Elective-III', fullName: 'Open Elective Course III', code: 'IOE-081', credits: 3, category: 'theory' },
  { id: 'proj1', name: 'Project Stage-I', fullName: 'B.Tech Final Year Project Stage-I', code: 'KCS-751', credits: 4, category: 'project' },
  { id: 'internship', name: 'Internship Assessment', fullName: 'Industrial Training / Internship Assessment', code: 'KCS-752', credits: 2, category: 'project' },
];

const CSE_SEM_VIII_SUBJECTS: Subject[] = [
  { id: 'proj2', name: 'Project Stage-II', fullName: 'B.Tech Final Year Project Stage-II / Industrial Project', code: 'KCS-851', credits: 12, category: 'project' },
];

/* =========================================================================
   ELECTRONICS & COMMUNICATION ENGINEERING (ECE)
   ========================================================================= */

const ECE_SEM_III_SUBJECTS: Subject[] = [
  { id: 'maths_ece3', name: 'Maths IV / ESC', fullName: 'Mathematics IV / Engineering Science Course', code: 'IAS302', credits: 4, category: 'theory' },
  { id: 'techcomm_ece', name: 'Tech Comm / UHV', fullName: 'Technical Communication / Human Values', code: 'IAS301', credits: 3, category: 'theory' },
  { id: 'edc', name: 'EDC', fullName: 'Electronic Devices and Circuits', code: 'IEC301', credits: 4, category: 'theory' },
  { id: 'dld', name: 'DLD', fullName: 'Digital Logic Design', code: 'IEC302', credits: 4, category: 'theory' },
  { id: 'emft_ece', name: 'EMFT & Wave Prop', fullName: 'Electromagnetic Field Theory & Wave Propagation', code: 'IEC303', credits: 4, category: 'theory' },
  { id: 'edc_lab', name: 'EDC Lab', fullName: 'Electronic Devices and Circuits Lab', code: 'IEC351', credits: 1, category: 'lab' },
  { id: 'dld_lab', name: 'DLD Lab', fullName: 'Digital Logic Design Lab', code: 'IEC352', credits: 1, category: 'lab' },
  { id: 'cir_lab', name: 'Circuit Sim Lab', fullName: 'Circuit Simulation Lab', code: 'IEC353', credits: 1, category: 'lab' },
  { id: 'mini_ece3', name: 'Mini Project', fullName: 'Mini Project / Internship Assessment', code: 'IEC354', credits: 1, category: 'project' },
  { id: 'css_ece3', name: 'CSS / Python', fullName: 'CSS / Python (Audit Non-Credit)', code: 'INC301', credits: 0, category: 'audit' },
];

const ECE_SEM_IV_SUBJECTS: Subject[] = [
  { id: 'maths_ece4', name: 'Maths IV / ESC', fullName: 'Mathematics IV / Engineering Science Course', code: 'IAS402', credits: 4, category: 'theory' },
  { id: 'uhv_ece4', name: 'UHV / Tech Comm', fullName: 'Universal Human Values / Technical Communication', code: 'IVE401', credits: 3, category: 'theory' },
  { id: 'coa_ece', name: 'COA', fullName: 'Computer Organization & Architecture', code: 'IEC401', credits: 4, category: 'theory' },
  { id: 'nas_ece', name: 'NAS', fullName: 'Network Analysis and Synthesis', code: 'IEC402', credits: 4, category: 'theory' },
  { id: 'ss_ece', name: 'Signal & Systems', fullName: 'Signal and Systems', code: 'IEC403', credits: 4, category: 'theory' },
  { id: 'coa_lab', name: 'COA Lab', fullName: 'Computer Organization & Architecture Lab', code: 'IEC451', credits: 1, category: 'lab' },
  { id: 'nas_lab', name: 'NAS Lab', fullName: 'Network Analysis and Synthesis Lab', code: 'IEC452', credits: 1, category: 'lab' },
  { id: 'ss_lab', name: 'Signal & Systems Lab', fullName: 'Signal and Systems Lab', code: 'IEC453', credits: 1, category: 'lab' },
  { id: 'sensor_lab', name: 'Sensor & Inst Lab', fullName: 'Sensor & Instrumentation Lab', code: 'IEC454', credits: 1, category: 'lab' },
  { id: 'py_ece4', name: 'CSS / Python', fullName: 'CSS / Python (Audit Non-Credit)', code: 'INC402', credits: 0, category: 'audit' },
];

const ECE_SEM_V_SUBJECTS: Subject[] = [
  { id: 'ic', name: 'Integrated Circuits', fullName: 'Integrated Circuits', code: 'IEC501', credits: 4, category: 'theory' },
  { id: 'micro_ece', name: 'Microprocessor & MC', fullName: 'Microprocessor and Microcontroller', code: 'IEC502', credits: 4, category: 'theory' },
  { id: 'comm_ece', name: 'Principles of Comm', fullName: 'Principles of Communication', code: 'IEC503', credits: 4, category: 'theory' },
  { id: 'dept_elec_ece1', name: 'Dept Elective-I', fullName: 'Departmental Elective I', code: 'IEC051', credits: 3, category: 'theory' },
  { id: 'dept_elec_ece2', name: 'Dept Elective-II', fullName: 'Departmental Elective II', code: 'IEC055', credits: 3, category: 'theory' },
  { id: 'ic_lab', name: 'IC Lab', fullName: 'Integrated Circuits Lab', code: 'IEC551', credits: 1, category: 'lab' },
  { id: 'micro_ece_lab', name: 'Microprocessor Lab', fullName: 'Microprocessor & Microcontroller Lab', code: 'IEC552', credits: 1, category: 'lab' },
  { id: 'comm_ece_lab1', name: 'Comm Lab-I', fullName: 'Communication Lab I', code: 'IEC553', credits: 1, category: 'lab' },
  { id: 'mini_ece5', name: 'Mini Project', fullName: 'Mini Project / Internship Assessment', code: 'IEC554', credits: 1, category: 'project' },
  { id: 'const_ece5', name: 'Constitution of India', fullName: 'Constitution of India (Audit Non-Credit)', code: 'INC501', credits: 0, category: 'audit' },
];

const ECE_SEM_VI_SUBJECTS: Subject[] = [
  { id: 'digi_comm', name: 'Digital Communication', fullName: 'Digital Communication', code: 'IEC601', credits: 4, category: 'theory' },
  { id: 'control_ece', name: 'Control Systems', fullName: 'Control Systems', code: 'IEC602', credits: 4, category: 'theory' },
  { id: 'microwave', name: 'Microwave & Radar', fullName: 'Microwave and Radar Engineering', code: 'IEC603', credits: 4, category: 'theory' },
  { id: 'dept_elec_ece3', name: 'Dept Elective-III', fullName: 'Departmental Elective III', code: 'IEC061', credits: 3, category: 'theory' },
  { id: 'open_elec_ece1', name: 'Open Elective-I', fullName: 'Open Elective Course I', code: 'IOE061', credits: 3, category: 'theory' },
  { id: 'digi_comm_lab', name: 'Comm Lab-II', fullName: 'Digital Communication Lab', code: 'IEC651', credits: 1, category: 'lab' },
  { id: 'control_ece_lab', name: 'Control System Lab', fullName: 'Control Systems Lab', code: 'IEC652', credits: 1, category: 'lab' },
  { id: 'micro_wave_lab', name: 'Microwave Lab', fullName: 'Microwave and Antenna Lab', code: 'IEC653', credits: 1, category: 'lab' },
  { id: 'startup_ece', name: 'Seminar / Startup', fullName: 'Seminar / Startup Assessment', code: 'IEC654', credits: 1, category: 'project' },
  { id: 'itk_ece6', name: 'Indian Traditional Knowledge', fullName: 'Essence of Indian Traditional Knowledge (Audit)', code: 'INC602', credits: 0, category: 'audit' },
];

const ECE_SEM_VII_SUBJECTS: Subject[] = [
  { id: 'pme_ece', name: 'Project Mgmt & Entr', fullName: 'Project Management & Entrepreneurship', code: 'IHU701', credits: 3, category: 'theory' },
  { id: 'dept_elec_ece4', name: 'Dept Elective-IV', fullName: 'Departmental Elective IV', code: 'IEC071', credits: 3, category: 'theory' },
  { id: 'open_elec_ece2', name: 'Open Elective-II', fullName: 'Open Elective Course II', code: 'IOE071', credits: 3, category: 'theory' },
  { id: 'open_elec_ece3', name: 'Open Elective-III', fullName: 'Open Elective Course III', code: 'IOE081', credits: 3, category: 'theory' },
  { id: 'proj1_ece', name: 'Project Stage-I', fullName: 'B.Tech Final Year Project Stage-I', code: 'IEC751', credits: 4, category: 'project' },
  { id: 'intern_ece', name: 'Internship Assessment', fullName: 'Industrial Training / Internship Assessment', code: 'IEC752', credits: 2, category: 'project' },
];

const ECE_SEM_VIII_SUBJECTS: Subject[] = [
  { id: 'proj2_ece', name: 'Project Stage-II', fullName: 'B.Tech Final Year Project Stage-II / Industrial Project', code: 'IEC851', credits: 12, category: 'project' },
];

/* =========================================================================
   ELECTRICAL ENGINEERING (EE)
   ========================================================================= */

const EE_SEM_III_SUBJECTS: Subject[] = [
  { id: 'idc_ee3', name: 'IDC / Maths III', fullName: 'Inter-Departmental Course / Mathematics III', code: 'IAS303', credits: 4, category: 'theory' },
  { id: 'techcomm_ee', name: 'Tech Comm / UHV', fullName: 'Technical Communication / Human Values', code: 'IAS301', credits: 3, category: 'theory' },
  { id: 'emft_ee', name: 'EMFT', fullName: 'Electromagnetic Field Theory', code: 'IEE301', credits: 4, category: 'theory' },
  { id: 'emi_ee', name: 'EMI', fullName: 'Electrical Measurement & Instrumentation', code: 'IEE302', credits: 4, category: 'theory' },
  { id: 'signals_ee', name: 'Signals & Systems', fullName: 'Basic Signals and Systems', code: 'IEE303', credits: 4, category: 'theory' },
  { id: 'signals_ee_lab', name: 'Signals Lab', fullName: 'Basic Signals & Systems Lab', code: 'IEE351', credits: 1, category: 'lab' },
  { id: 'emi_ee_lab', name: 'EMI Lab', fullName: 'Measurement & Instrumentation Lab', code: 'IEE352', credits: 1, category: 'lab' },
  { id: 'ws_ee_lab', name: 'Electrical Workshop', fullName: 'Electrical Workshop Practice Lab', code: 'IEE353', credits: 1, category: 'lab' },
  { id: 'mini_ee3', name: 'Mini Project', fullName: 'Mini Project / Internship Assessment', code: 'IEE354', credits: 1, category: 'project' },
  { id: 'css_ee3', name: 'CSS / Python', fullName: 'CSS / Python (Audit Non-Credit)', code: 'INC301', credits: 0, category: 'audit' },
];

const EE_SEM_IV_SUBJECTS: Subject[] = [
  { id: 'maths_ee4', name: 'Maths III / IDC', fullName: 'Mathematics III / Inter-Departmental Course', code: 'IAS403', credits: 4, category: 'theory' },
  { id: 'uhv_ee4', name: 'UHV / Tech Comm', fullName: 'Universal Human Values / Technical Communication', code: 'IVE401', credits: 3, category: 'theory' },
  { id: 'ade_ee', name: 'Analog & Digi Elec', fullName: 'Analog and Digital Electronics', code: 'IEE401', credits: 4, category: 'theory' },
  { id: 'mach1_ee', name: 'Electrical Machines-I', fullName: 'Electrical Machines I', code: 'IEE402', credits: 4, category: 'theory' },
  { id: 'nas_ee', name: 'NAS', fullName: 'Network Analysis and Synthesis', code: 'IEE403', credits: 4, category: 'theory' },
  { id: 'ade_ee_lab', name: 'ADE Lab', fullName: 'Analog and Digital Electronics Lab', code: 'IEE451', credits: 1, category: 'lab' },
  { id: 'mach1_ee_lab', name: 'Machines-I Lab', fullName: 'Electrical Machines I Lab', code: 'IEE452', credits: 1, category: 'lab' },
  { id: 'nas_ee_lab', name: 'Network Lab', fullName: 'Network Analysis and Synthesis Lab', code: 'IEE453', credits: 1, category: 'lab' },
  { id: 'mini_ee4', name: 'Mini Project-II', fullName: 'Mini Project-II / Simulation Lab', code: 'IEE454', credits: 1, category: 'project' },
  { id: 'py_ee4', name: 'CSS / Python', fullName: 'CSS / Python (Audit Non-Credit)', code: 'INC402', credits: 0, category: 'audit' },
];

const EE_SEM_V_SUBJECTS: Subject[] = [
  { id: 'ps1', name: 'Power System-I', fullName: 'Power System I', code: 'IEE501', credits: 4, category: 'theory' },
  { id: 'control_ee', name: 'Control Systems', fullName: 'Control Systems', code: 'IEE502', credits: 4, category: 'theory' },
  { id: 'mach2_ee', name: 'Electrical Machines-II', fullName: 'Electrical Machines II', code: 'IEE503', credits: 4, category: 'theory' },
  { id: 'dept_elec_ee1', name: 'Dept Elective-I', fullName: 'Departmental Elective I', code: 'IEE051', credits: 3, category: 'theory' },
  { id: 'dept_elec_ee2', name: 'Dept Elective-II', fullName: 'Departmental Elective II', code: 'IEE055', credits: 3, category: 'theory' },
  { id: 'ps1_lab', name: 'Power System-I Lab', fullName: 'Power System I Lab', code: 'IEE551', credits: 1, category: 'lab' },
  { id: 'control_ee_lab', name: 'Control System Lab', fullName: 'Control Systems Lab', code: 'IEE552', credits: 1, category: 'lab' },
  { id: 'mach2_ee_lab', name: 'Machines-II Lab', fullName: 'Electrical Machines II Lab', code: 'IEE553', credits: 1, category: 'lab' },
  { id: 'mini_ee5', name: 'Mini Project', fullName: 'Mini Project / Internship Assessment', code: 'IEE554', credits: 1, category: 'project' },
  { id: 'const_ee5', name: 'Constitution of India', fullName: 'Constitution of India (Audit Non-Credit)', code: 'INC501', credits: 0, category: 'audit' },
];

const EE_SEM_VI_SUBJECTS: Subject[] = [
  { id: 'ps2', name: 'Power System-II', fullName: 'Power System II', code: 'IEE601', credits: 4, category: 'theory' },
  { id: 'micro_ee', name: 'Microprocessor & MC', fullName: 'Microprocessor and Microcontroller', code: 'IEE602', credits: 4, category: 'theory' },
  { id: 'power_elec', name: 'Power Electronics', fullName: 'Power Electronics', code: 'IEE603', credits: 4, category: 'theory' },
  { id: 'dept_elec_ee3', name: 'Dept Elective-III', fullName: 'Departmental Elective III', code: 'IEE061', credits: 3, category: 'theory' },
  { id: 'open_elec_ee1', name: 'Open Elective-I', fullName: 'Open Elective Course I', code: 'IOE061', credits: 3, category: 'theory' },
  { id: 'ps2_lab', name: 'Power System-II Lab', fullName: 'Power System II Lab', code: 'IEE651', credits: 1, category: 'lab' },
  { id: 'micro_ee_lab', name: 'Microprocessor Lab', fullName: 'Microprocessor and Microcontroller Lab', code: 'IEE652', credits: 1, category: 'lab' },
  { id: 'power_elec_lab', name: 'Power Electronics Lab', fullName: 'Power Electronics Lab', code: 'IEE653', credits: 1, category: 'lab' },
  { id: 'startup_ee', name: 'Seminar / Startup', fullName: 'Seminar / Startup Assessment', code: 'IEE654', credits: 1, category: 'project' },
  { id: 'itk_ee6', name: 'Indian Traditional Knowledge', fullName: 'Essence of Indian Traditional Knowledge (Audit)', code: 'INC602', credits: 0, category: 'audit' },
];

const EE_SEM_VII_SUBJECTS: Subject[] = [
  { id: 'pme_ee', name: 'Project Mgmt & Entr', fullName: 'Project Management & Entrepreneurship', code: 'IHU701', credits: 3, category: 'theory' },
  { id: 'dept_elec_ee4', name: 'Dept Elective-IV', fullName: 'Program Elective IV', code: 'IEE071', credits: 3, category: 'theory' },
  { id: 'open_elec_ee2', name: 'Open Elective-II', fullName: 'Open Elective Course II', code: 'IOE071', credits: 3, category: 'theory' },
  { id: 'open_elec_ee3', name: 'Open Elective-III', fullName: 'Open Elective Course III', code: 'IOE081', credits: 3, category: 'theory' },
  { id: 'proj1_ee', name: 'Project Stage-I', fullName: 'B.Tech Final Year Project Stage-I', code: 'IEE751', credits: 4, category: 'project' },
  { id: 'intern_ee', name: 'Internship Assessment', fullName: 'Industrial Training / Internship Assessment', code: 'IEE752', credits: 2, category: 'project' },
];

const EE_SEM_VIII_SUBJECTS: Subject[] = [
  { id: 'proj2_ee', name: 'Project Stage-II', fullName: 'B.Tech Final Year Project Stage-II / Industrial Project', code: 'IEE851', credits: 12, category: 'project' },
];

/* =========================================================================
   MECHANICAL ENGINEERING (ME)
   ========================================================================= */

const ME_SEM_III_SUBJECTS: Subject[] = [
  { id: 'idc_me3', name: 'IDC / Maths III', fullName: 'Inter-Departmental Course / Mathematics III', code: 'IAS302', credits: 4, category: 'theory' },
  { id: 'techcomm_me', name: 'Tech Comm / UHV', fullName: 'Technical Communication / Human Values', code: 'IAS301', credits: 3, category: 'theory' },
  { id: 'thermo_me', name: 'Thermodynamics', fullName: 'Thermodynamics', code: 'IME301', credits: 4, category: 'theory' },
  { id: 'fm_me', name: 'Fluid Mechanics', fullName: 'Fluid Mechanics', code: 'IME302', credits: 4, category: 'theory' },
  { id: 'mat_me', name: 'Materials Engg', fullName: 'Materials Engineering', code: 'IME303', credits: 4, category: 'theory' },
  { id: 'fm_me_lab', name: 'Fluid Mechanics Lab', fullName: 'Fluid Mechanics Lab', code: 'IME351', credits: 1, category: 'lab' },
  { id: 'mat_me_lab', name: 'Material Testing Lab', fullName: 'Material Testing Lab', code: 'IME352', credits: 1, category: 'lab' },
  { id: 'draw_me_lab', name: 'Machine Drawing Lab', fullName: 'Machine Drawing Lab', code: 'IME353', credits: 1, category: 'lab' },
  { id: 'mini_me3', name: 'Mini Project', fullName: 'Mini Project / Internship Assessment', code: 'IME354', credits: 1, category: 'project' },
  { id: 'css', name: 'CSS / Python', fullName: 'Computer System Security (Audit Non-Credit)', code: 'KNC-301', credits: 0, category: 'audit' },
];

const ME_SEM_IV_SUBJECTS: Subject[] = [
  { id: 'maths_me4', name: 'Maths IV / IDC', fullName: 'Mathematics IV / Inter-Departmental Course', code: 'IAS402', credits: 4, category: 'theory' },
  { id: 'uhv_me4', name: 'UHV / Tech Comm', fullName: 'Universal Human Values / Technical Communication', code: 'IVE401', credits: 3, category: 'theory' },
  { id: 'app_thermo', name: 'Applied Thermo', fullName: 'Applied Thermodynamics', code: 'IME401', credits: 4, category: 'theory' },
  { id: 'mom_me', name: 'Mech of Materials', fullName: 'Mechanics of Materials', code: 'IME402', credits: 4, category: 'theory' },
  { id: 'mfg_proc', name: 'Mfg Processes', fullName: 'Manufacturing Processes', code: 'IME403', credits: 4, category: 'theory' },
  { id: 'thermo_lab', name: 'Applied Thermo Lab', fullName: 'Applied Thermodynamics Lab', code: 'IME451', credits: 1, category: 'lab' },
  { id: 'mfg_lab', name: 'Mfg Lab', fullName: 'Manufacturing Processes Lab', code: 'IME452', credits: 1, category: 'lab' },
  { id: 'camd_lab', name: 'CAMD Lab', fullName: 'Computer Aided Machine Drawing Lab', code: 'IME453', credits: 1, category: 'lab' },
  { id: 'metro_lab', name: 'Metrology / Mini Proj', fullName: 'Measurement & Metrology Lab / Mini Project', code: 'IME454', credits: 1, category: 'lab' },
  { id: 'css', name: 'CSS / Python', fullName: 'Computer System Security (Audit Non-Credit)', code: 'KNC-301', credits: 0, category: 'audit' },
];

const ME_SEM_V_SUBJECTS: Subject[] = [
  { id: 'hmt', name: 'Heat & Mass Transfer', fullName: 'Heat and Mass Transfer', code: 'IME501', credits: 4, category: 'theory' },
  { id: 'design_me', name: 'Machine Design', fullName: 'Machine Design', code: 'IME502', credits: 4, category: 'theory' },
  { id: 'unconv_mfg', name: 'Unconventional Mfg', fullName: 'Unconventional Manufacturing Processes', code: 'IME503', credits: 4, category: 'theory' },
  { id: 'dept_elec_me1', name: 'Dept Elective-I', fullName: 'Program Elective I', code: 'IME051', credits: 3, category: 'theory' },
  { id: 'dept_elec_me2', name: 'Dept Elective-II', fullName: 'Program Elective II', code: 'IME055', credits: 3, category: 'theory' },
  { id: 'hmt_lab', name: 'HMT Lab', fullName: 'Heat and Mass Transfer Lab', code: 'IME551', credits: 1, category: 'lab' },
  { id: 'design_lab', name: 'Machine Design Lab', fullName: 'Machine Design Lab', code: 'IME552', credits: 1, category: 'lab' },
  { id: 'ic_eng_lab', name: 'I.C. Engine Lab', fullName: 'I.C. Engines Lab', code: 'IME553', credits: 1, category: 'lab' },
  { id: 'mini_me5', name: 'Mini Project', fullName: 'Mini Project / Internship Assessment', code: 'IME554', credits: 1, category: 'project' },
  { id: 'const_me5', name: 'Constitution of India', fullName: 'Constitution of India (Audit Non-Credit)', code: 'INC501', credits: 0, category: 'audit' },
];

const ME_SEM_VI_SUBJECTS: Subject[] = [
  { id: 'rac', name: 'RAC', fullName: 'Refrigeration and Air-Conditioning', code: 'IME601', credits: 4, category: 'theory' },
  { id: 'tom', name: 'Theory of Machines', fullName: 'Theory of Machines', code: 'IME602', credits: 4, category: 'theory' },
  { id: 'ind_eng', name: 'Industrial Engg', fullName: 'Industrial Engineering', code: 'IME603', credits: 4, category: 'theory' },
  { id: 'dept_elec_me3', name: 'Dept Elective-III', fullName: 'Program Elective III', code: 'IME061', credits: 3, category: 'theory' },
  { id: 'open_elec_me1', name: 'Open Elective-I', fullName: 'Open Elective Course I', code: 'IOE061', credits: 3, category: 'theory' },
  { id: 'rac_lab', name: 'RAC Lab', fullName: 'Refrigeration and Air-Conditioning Lab', code: 'IME651', credits: 1, category: 'lab' },
  { id: 'tom_lab', name: 'TOM Lab', fullName: 'Theory of Machines Lab', code: 'IME652', credits: 1, category: 'lab' },
  { id: 'fluid_mach_lab', name: 'Fluid Machinery Lab', fullName: 'Fluid Machinery Lab', code: 'IME653', credits: 1, category: 'lab' },
  { id: 'startup_me', name: 'Seminar / Startup', fullName: 'Seminar / Startup Assessment', code: 'IME654', credits: 1, category: 'project' },
  { id: 'itk_me6', name: 'Indian Traditional Knowledge', fullName: 'Essence of Indian Traditional Knowledge (Audit)', code: 'INC602', credits: 0, category: 'audit' },
];

const ME_SEM_VII_SUBJECTS: Subject[] = [
  { id: 'pme_me', name: 'Project Mgmt & Entr', fullName: 'Project Management & Entrepreneurship', code: 'IMU701', credits: 3, category: 'theory' },
  { id: 'dept_elec_me4', name: 'Dept Elective-IV', fullName: 'Program Elective IV', code: 'IME071', credits: 3, category: 'theory' },
  { id: 'open_elec_me2', name: 'Open Elective-II', fullName: 'Open Elective Course II', code: 'IOE071', credits: 3, category: 'theory' },
  { id: 'open_elec_me3', name: 'Open Elective-III', fullName: 'Open Elective Course III', code: 'IOE081', credits: 3, category: 'theory' },
  { id: 'proj1_me', name: 'Project Stage-I', fullName: 'B.Tech Final Year Project Stage-I', code: 'IME751', credits: 4, category: 'project' },
  { id: 'intern_me', name: 'Internship Assessment', fullName: 'Industrial Training / Internship Assessment', code: 'IME752', credits: 2, category: 'project' },
];

const ME_SEM_VIII_SUBJECTS: Subject[] = [
  { id: 'proj2_me', name: 'Project Stage-II', fullName: 'B.Tech Final Year Project Stage-II / Industrial Project', code: 'IME851', credits: 12, category: 'project' },
];

/* =========================================================================
   CIVIL ENGINEERING (CE)
   ========================================================================= */

const CE_SEM_III_SUBJECTS: Subject[] = [
  { id: 'maths_ce3', name: 'Maths III', fullName: 'Mathematics III', code: 'IAS303', credits: 4, category: 'theory' },
  { id: 'uhv_ce4', name: 'UHV', fullName: 'Universal Human Values', code: 'IVE401', credits: 3, category: 'theory' },
  { id: 'mos_ce', name: 'Engineering Mechanics', fullName: 'Engineering Mechanics', code: 'ICE301', credits: 4, category: 'theory' },
  { id: 'fm_ce', name: 'Fluid Mechanics', fullName: 'Fluid Mechanics', code: 'ICE302', credits: 4, category: 'theory' },
  { id: 'survey_ce', name: 'Surveying & Geomatics', fullName: 'Surveying and Geomatics', code: 'ICE303', credits: 4, category: 'theory' },
  { id: 'mos_ce_lab', name: 'BPD Lab', fullName: 'BPD Lab', code: 'ICE351', credits: 1, category: 'lab' },
  { id: 'fm_ce_lab', name: 'Fluid Mechanics Lab', fullName: 'Fluid Mechanics Lab', code: 'ICE352', credits: 1, category: 'lab' },
  { id: 'survey_ce_lab', name: 'Surveying Lab', fullName: 'Surveying and Geomatics Lab', code: 'ICE353', credits: 1, category: 'lab' },
  { id: 'mini_ce3', name: 'Mini Project', fullName: 'Mini Project / Internship Assessment', code: 'ICE354', credits: 1, category: 'project' },
  { id: 'css_ce3', name: 'CSS', fullName: 'Computer System Security (Audit Non-Credit)', code: 'INC301', credits: 0, category: 'audit' },
];

const CE_SEM_IV_SUBJECTS: Subject[] = [
  { id: 'idc_ce4', name: 'IDC', fullName: 'Inter-Departmental Course', code: 'IOE042', credits: 4, category: 'theory' },
  { id: 'techcomm_ce', name: 'Tech Comm', fullName: 'Technical Communication', code: 'IAS301', credits: 3, category: 'theory' },
  { id: 'sa_ce', name: 'Structural Analysis', fullName: 'Structural Analysis', code: 'ICE401', credits: 4, category: 'theory' },
  { id: 'bmc_ce', name: 'Building Materials', fullName: 'Building Materials & Construction', code: 'ICE402', credits: 4, category: 'theory' },
  { id: 'he_ce', name: 'Hydraulic Engg', fullName: 'Hydraulic Engineering', code: 'ICE403', credits: 4, category: 'theory' },
  { id: 'sa_ce_lab', name: 'SA Lab', fullName: 'Structural Analysis Lab', code: 'ICE451', credits: 1, category: 'lab' },
  { id: 'bmc_ce_lab', name: 'Building Materials Lab', fullName: 'Building Materials Lab', code: 'ICE452', credits: 1, category: 'lab' },
  { id: 'he_ce_lab', name: 'Hydraulic Engg Lab', fullName: 'Hydraulic Engineering Lab', code: 'ICE453', credits: 1, category: 'lab' },
  { id: 'cad_ce_lab', name: 'CAD Lab', fullName: 'Civil CAD Lab', code: 'ICE454', credits: 1, category: 'lab' },
  { id: 'py_ce4', name: 'Python Programming', fullName: 'Python Programming (Audit Non-Credit)', code: 'INC402', credits: 0, category: 'audit' },
];

const CE_SEM_V_SUBJECTS: Subject[] = [
  { id: 'geo_ce', name: 'Geotechnical Engg', fullName: 'Geotechnical Engineering', code: 'ICE501', credits: 4, category: 'theory' },
  { id: 'rcc_ce', name: 'Design of RC Struct', fullName: 'Design of Concrete Structures', code: 'ICE502', credits: 4, category: 'theory' },
  { id: 'trans_ce', name: 'Transportation Engg', fullName: 'Transportation Engineering', code: 'ICE503', credits: 4, category: 'theory' },
  { id: 'dept_elec_ce1', name: 'Dept Elective-I', fullName: 'Departmental Elective I', code: 'ICE051', credits: 3, category: 'theory' },
  { id: 'dept_elec_ce2', name: 'Dept Elective-II', fullName: 'Departmental Elective II', code: 'ICE055', credits: 3, category: 'theory' },
  { id: 'geo_ce_lab', name: 'Geotechnical Lab', fullName: 'Geotechnical Engineering Lab', code: 'ICE551', credits: 1, category: 'lab' },
  { id: 'concrete_lab', name: 'Concrete Lab', fullName: 'Concrete Testing Lab', code: 'ICE552', credits: 1, category: 'lab' },
  { id: 'trans_ce_lab', name: 'Transportation Lab', fullName: 'Transportation Engineering Lab', code: 'ICE553', credits: 1, category: 'lab' },
  { id: 'mini_ce5', name: 'Mini Project', fullName: 'Mini Project / Internship Assessment', code: 'ICE554', credits: 1, category: 'project' },
  { id: 'const_ce5', name: 'Constitution of India', fullName: 'Constitution of India (Audit Non-Credit)', code: 'INC501', credits: 0, category: 'audit' },
];

const CE_SEM_VI_SUBJECTS: Subject[] = [
  { id: 'steel_ce', name: 'Steel Structures', fullName: 'Design of Steel Structures', code: 'ICE601', credits: 4, category: 'theory' },
  { id: 'env_ce', name: 'Environmental Engg', fullName: 'Environmental Engineering', code: 'ICE602', credits: 4, category: 'theory' },
  { id: 'wre_ce', name: 'Water Resource Engg', fullName: 'Water Resources Engineering', code: 'ICE603', credits: 4, category: 'theory' },
  { id: 'dept_elec_ce3', name: 'Dept Elective-III', fullName: 'Departmental Elective III', code: 'ICE061', credits: 3, category: 'theory' },
  { id: 'open_elec_ce1', name: 'Open Elective-I', fullName: 'Open Elective Course I', code: 'IOE061', credits: 3, category: 'theory' },
  { id: 'env_ce_lab', name: 'Environmental Lab', fullName: 'Environmental Engineering Lab', code: 'ICE651', credits: 1, category: 'lab' },
  { id: 'struct_det_lab', name: 'Structural Detailing Lab', fullName: 'Structural Detailing Lab', code: 'ICE652', credits: 1, category: 'lab' },
  { id: 'qs_ce_lab', name: 'Quantity Surveying Lab', fullName: 'Quantity Surveying & Estimation Lab', code: 'ICE653', credits: 1, category: 'lab' },
  { id: 'startup_ce', name: 'Seminar / Startup', fullName: 'Seminar / Startup Assessment', code: 'ICE654', credits: 1, category: 'project' },
  { id: 'itk_ce6', name: 'Indian Traditional Knowledge', fullName: 'Essence of Indian Traditional Knowledge (Audit)', code: 'INC602', credits: 0, category: 'audit' },
];

const CE_SEM_VII_SUBJECTS: Subject[] = [
  { id: 'pme_ce', name: 'Project Mgmt & Entr', fullName: 'Project Management & Entrepreneurship', code: 'IHU701', credits: 3, category: 'theory' },
  { id: 'dept_elec_ce4', name: 'Dept Elective-IV', fullName: 'Departmental Elective IV', code: 'ICE071', credits: 3, category: 'theory' },
  { id: 'open_elec_ce2', name: 'Open Elective-II', fullName: 'Open Elective Course II', code: 'IOE071', credits: 3, category: 'theory' },
  { id: 'open_elec_ce3', name: 'Open Elective-III', fullName: 'Open Elective Course III', code: 'IOE081', credits: 3, category: 'theory' },
  { id: 'proj1_ce', name: 'Project Stage-I', fullName: 'B.Tech Final Year Project Stage-I', code: 'ICE751', credits: 4, category: 'project' },
  { id: 'intern_ce', name: 'Internship Assessment', fullName: 'Industrial Training / Internship Assessment', code: 'ICE752', credits: 2, category: 'project' },
];

const CE_SEM_VIII_SUBJECTS: Subject[] = [
  { id: 'proj2_ce', name: 'Project Stage-II', fullName: 'B.Tech Final Year Project Stage-II / Industrial Project', code: 'ICE851', credits: 12, category: 'project' },
];

/* =========================================================================
   CHEMICAL ENGINEERING (CHE)
   ========================================================================= */

const CHE_SEM_III_SUBJECTS: Subject[] = [
  { id: 'maths_che3', name: 'ESC / Maths IV', fullName: 'Engineering Science Course / Mathematics IV', code: 'KAS302', credits: 4, category: 'theory' },
  { id: 'techcomm_che', name: 'Tech Comm / UHV', fullName: 'Technical Communication / Human Values', code: 'KAS301', credits: 3, category: 'theory' },
  { id: 'meb_che', name: 'Material & Energy Bal', fullName: 'Material & Energy Balance Computations', code: 'KCH301', credits: 4, category: 'theory' },
  { id: 'fm_che', name: 'Fluid Mechanics', fullName: 'Chemical Engineering Fluid Mechanics', code: 'KCH302', credits: 4, category: 'theory' },
  { id: 'hto_che', name: 'Heat Transfer Ops', fullName: 'Heat Transfer Operations', code: 'KCH303', credits: 3, category: 'theory' },
  { id: 'fm_che_lab', name: 'Fluid Mechanics Lab', fullName: 'Fluid Mechanics Lab', code: 'KCH351', credits: 1, category: 'lab' },
  { id: 'hto_che_lab', name: 'Heat Transfer Lab', fullName: 'Heat Transfer Lab', code: 'KCH352', credits: 1, category: 'lab' },
  { id: 'soft_che_lab', name: 'Soft Computing Lab', fullName: 'Soft Computing Lab', code: 'KCH353', credits: 1, category: 'lab' },
  { id: 'mini_che3', name: 'Mini Project', fullName: 'Mini Project / Internship Assessment', code: 'KCH354', credits: 1, category: 'project' },
  { id: 'css', name: 'CSS / Python', fullName: 'Computer System Security (Audit Non-Credit)', code: 'KNC-301', credits: 0, category: 'audit' },
];

const CHE_SEM_IV_SUBJECTS: Subject[] = [
  { id: 'maths_che4', name: 'Maths IV / ESC', fullName: 'Mathematics IV / Engineering Science Course', code: 'KAS402', credits: 4, category: 'theory' },
  { id: 'uhv_che4', name: 'UHV / Tech Comm', fullName: 'Universal Human Values / Technical Communication', code: 'KVE401', credits: 3, category: 'theory' },
  { id: 'mo_che', name: 'Mechanical Operations', fullName: 'Mechanical Operations', code: 'KCH401', credits: 3, category: 'theory' },
  { id: 'cre1_che', name: 'CRE-I', fullName: 'Chemical Reaction Engineering I', code: 'KCH402', credits: 4, category: 'theory' },
  { id: 'thermo_che', name: 'CE Thermodynamics', fullName: 'Chemical Engineering Thermodynamics', code: 'KCH403', credits: 4, category: 'theory' },
  { id: 'mo_che_lab', name: 'Mechanical Ops Lab', fullName: 'Mechanical Operations Lab', code: 'KCH451', credits: 1, category: 'lab' },
  { id: 'cre1_che_lab', name: 'CRE Lab', fullName: 'Chemical Reaction Engineering Lab', code: 'KCH452', credits: 1, category: 'lab' },
  { id: 'num_che_lab', name: 'Numerical Methods Lab', fullName: 'Numerical Methods Lab', code: 'KCH453', credits: 1, category: 'lab' },
  { id: 'css', name: 'CSS / Python', fullName: 'Computer System Security (Audit Non-Credit)', code: 'KNC-301', credits: 0, category: 'audit' },
];

const CHE_SEM_V_SUBJECTS: Subject[] = [
  { id: 'mt1_che', name: 'Mass Transfer-I', fullName: 'Mass Transfer Operations I', code: 'KCH501', credits: 4, category: 'theory' },
  { id: 'cre2_che', name: 'CRE-II', fullName: 'Chemical Reaction Engineering II', code: 'KCH502', credits: 4, category: 'theory' },
  { id: 'pdc_che', name: 'Process Dynamics & Ctl', fullName: 'Process Dynamics and Control', code: 'KCH503', credits: 4, category: 'theory' },
  { id: 'dept_elec_che1', name: 'Dept Elective-I', fullName: 'Departmental Elective I', code: 'KCH051', credits: 3, category: 'theory' },
  { id: 'dept_elec_che2', name: 'Dept Elective-II', fullName: 'Departmental Elective II', code: 'KCH055', credits: 3, category: 'theory' },
  { id: 'mt1_che_lab', name: 'Mass Transfer Lab-I', fullName: 'Mass Transfer Lab I', code: 'KCH551', credits: 1, category: 'lab' },
  { id: 'pdc_che_lab', name: 'PDC Lab', fullName: 'Process Dynamics and Control Lab', code: 'KCH552', credits: 1, category: 'lab' },
  { id: 'mod_che_lab', name: 'Process Modelling Lab', fullName: 'Process Modelling and Simulation Lab', code: 'KCH553', credits: 1, category: 'lab' },
  { id: 'mini_che5', name: 'Mini Project', fullName: 'Mini Project / Internship Assessment', code: 'KCH554', credits: 1, category: 'project' },
  { id: 'const_che5', name: 'Constitution of India', fullName: 'Constitution of India (Audit Non-Credit)', code: 'KNC501', credits: 0, category: 'audit' },
];

const CHE_SEM_VI_SUBJECTS: Subject[] = [
  { id: 'mt2_che', name: 'Mass Transfer-II', fullName: 'Mass Transfer Operations II', code: 'KCH601', credits: 4, category: 'theory' },
  { id: 'tp_che', name: 'Transport Phenomenon', fullName: 'Transport Phenomenon', code: 'KCH602', credits: 4, category: 'theory' },
  { id: 'ct_che', name: 'Chemical Technology', fullName: 'Chemical Technology', code: 'KCH603', credits: 4, category: 'theory' },
  { id: 'dept_elec_che3', name: 'Dept Elective-III', fullName: 'Departmental Elective III', code: 'KCH061', credits: 3, category: 'theory' },
  { id: 'open_elec_che1', name: 'Open Elective-I', fullName: 'Open Elective Course I', code: 'KOE061', credits: 3, category: 'theory' },
  { id: 'ct_che_lab', name: 'Chemical Tech Lab', fullName: 'Chemical Technology Lab', code: 'KCH651', credits: 1, category: 'lab' },
  { id: 'mt2_che_lab', name: 'Mass Transfer Lab-II', fullName: 'Mass Transfer Lab II', code: 'KCH652', credits: 1, category: 'lab' },
  { id: 'pres_che_lab', name: 'Tech Presentation', fullName: 'Technical Presentation Lab', code: 'KCH653', credits: 1, category: 'lab' },
  { id: 'itk_che6', name: 'Indian Traditional Knowledge', fullName: 'Essence of Indian Traditional Knowledge (Audit)', code: 'KNC602', credits: 0, category: 'audit' },
];

const CHE_SEM_VII_SUBJECTS: Subject[] = [
  { id: 'pme_che', name: 'Project Mgmt & Entr', fullName: 'Project Management & Entrepreneurship', code: 'KHU701', credits: 3, category: 'theory' },
  { id: 'dept_elec_che4', name: 'Dept Elective-IV', fullName: 'Departmental Elective IV', code: 'KCH071', credits: 3, category: 'theory' },
  { id: 'open_elec_che2', name: 'Open Elective-II', fullName: 'Open Elective Course II', code: 'KOE071', credits: 3, category: 'theory' },
  { id: 'open_elec_che3', name: 'Open Elective-III', fullName: 'Open Elective Course III', code: 'KOE081', credits: 3, category: 'theory' },
  { id: 'proj1_che', name: 'Project Stage-I', fullName: 'B.Tech Final Year Project Stage-I', code: 'KCH751', credits: 4, category: 'project' },
  { id: 'intern_che', name: 'Internship Assessment', fullName: 'Industrial Training / Internship Assessment', code: 'KCH752', credits: 2, category: 'project' },
];

const CHE_SEM_VIII_SUBJECTS: Subject[] = [
  { id: 'proj2_che', name: 'Project Stage-II', fullName: 'B.Tech Final Year Project Stage-II / Industrial Project', code: 'KCH851', credits: 12, category: 'project' },
];

/* =========================================================================
   CURRICULUM LOOKUP REGISTRY
   ========================================================================= */

export const CURRICULUM_DATABASE: Record<string, Record<string, Subject[]>> = {
  'CSE-R': {
    I: CHEM_CYCLE_SEM_I,
    II: PHYSICS_CYCLE_SEM_II,
    III: SEMESTER_III_CSE_SUBJECTS,
    IV: CSE_SEM_IV_SUBJECTS,
    V: CSE_SEM_V_SUBJECTS,
    VI: CSE_SEM_VI_SUBJECTS,
    VII: CSE_SEM_VII_SUBJECTS,
    VIII: CSE_SEM_VIII_SUBJECTS,
  },
  'CSE-AI': {
    I: PHYSICS_CYCLE_SEM_I,
    II: CHEM_CYCLE_SEM_II,
    III: SEMESTER_III_CSE_SUBJECTS,
    IV: CSE_SEM_IV_SUBJECTS,
    V: CSE_SEM_V_SUBJECTS,
    VI: CSE_SEM_VI_SUBJECTS,
    VII: CSE_SEM_VII_SUBJECTS,
    VIII: CSE_SEM_VIII_SUBJECTS,
  },
  'CSE-SF': {
    I: CHEM_CYCLE_SEM_I,
    II: PHYSICS_CYCLE_SEM_II,
    III: SEMESTER_III_CSE_SUBJECTS,
    IV: CSE_SEM_IV_SUBJECTS,
    V: CSE_SEM_V_SUBJECTS,
    VI: CSE_SEM_VI_SUBJECTS,
    VII: CSE_SEM_VII_SUBJECTS,
    VIII: CSE_SEM_VIII_SUBJECTS,
  },
  IT: {
    I: CHEM_CYCLE_SEM_I,
    II: PHYSICS_CYCLE_SEM_II,
    III: SEMESTER_III_CSE_SUBJECTS,
    IV: CSE_SEM_IV_SUBJECTS,
    V: CSE_SEM_V_SUBJECTS,
    VI: CSE_SEM_VI_SUBJECTS,
    VII: CSE_SEM_VII_SUBJECTS,
    VIII: CSE_SEM_VIII_SUBJECTS,
  },
  ECE: {
    I: PHYSICS_CYCLE_SEM_I,
    II: CHEM_CYCLE_SEM_II,
    III: ECE_SEM_III_SUBJECTS,
    IV: ECE_SEM_IV_SUBJECTS,
    V: ECE_SEM_V_SUBJECTS,
    VI: ECE_SEM_VI_SUBJECTS,
    VII: ECE_SEM_VII_SUBJECTS,
    VIII: ECE_SEM_VIII_SUBJECTS,
  },
  EE: {
    I: PHYSICS_CYCLE_SEM_I,
    II: CHEM_CYCLE_SEM_II,
    III: EE_SEM_III_SUBJECTS,
    IV: EE_SEM_IV_SUBJECTS,
    V: EE_SEM_V_SUBJECTS,
    VI: EE_SEM_VI_SUBJECTS,
    VII: EE_SEM_VII_SUBJECTS,
    VIII: EE_SEM_VIII_SUBJECTS,
  },
  ME: {
    I: PHYSICS_CYCLE_SEM_I,
    II: CHEM_CYCLE_SEM_II,
    III: ME_SEM_III_SUBJECTS,
    IV: ME_SEM_IV_SUBJECTS,
    V: ME_SEM_V_SUBJECTS,
    VI: ME_SEM_VI_SUBJECTS,
    VII: ME_SEM_VII_SUBJECTS,
    VIII: ME_SEM_VIII_SUBJECTS,
  },
  CE: {
    I: CHEM_CYCLE_SEM_I,
    II: PHYSICS_CYCLE_SEM_II,
    III: CE_SEM_III_SUBJECTS,
    IV: CE_SEM_IV_SUBJECTS,
    V: CE_SEM_V_SUBJECTS,
    VI: CE_SEM_VI_SUBJECTS,
    VII: CE_SEM_VII_SUBJECTS,
    VIII: CE_SEM_VIII_SUBJECTS,
  },
  CHE: {
    I: CHEM_CYCLE_SEM_I,
    II: PHYSICS_CYCLE_SEM_II,
    III: CHE_SEM_III_SUBJECTS,
    IV: CHE_SEM_IV_SUBJECTS,
    V: CHE_SEM_V_SUBJECTS,
    VI: CHE_SEM_VI_SUBJECTS,
    VII: CHE_SEM_VII_SUBJECTS,
    VIII: CHE_SEM_VIII_SUBJECTS,
  },
};

/**
 * Returns subjects for the specified branch and semester, defaulting safely to Semester III CSE-R
 */
export function getCurriculumSubjects(branch: string, semester: string): Subject[] {
  const branchMap = CURRICULUM_DATABASE[branch];
  if (branchMap && branchMap[semester]) {
    return branchMap[semester];
  }
  // Fallback to Semester III CSE-R
  return SEMESTER_III_CSE_SUBJECTS;
}
