export interface CertificationItem {
  id: string;
  category: 'qa' | 'cloud' | 'dev-ai';
  categoryLabel: string;
  badge: string;
  issuer: string;
  department?: string;
  title: string;
  date: string;
  credId: string;
  verifyUrl?: string;
  desc: string;
  file: string;
  skills: string[];
}

export const allCertifications: CertificationItem[] = [
  {
    id: 'genai-qa',
    category: 'qa',
    categoryLabel: 'QA & AI',
    badge: 'vial-circle-check',
    issuer: 'Simplilearn (SkillUp)',
    title: 'Software Testing with Generative AI',
    date: 'August 31, 2026',
    credId: 'Code: 10675900',
    desc: 'Official Certificate of Completion covering AI-driven test design, automated scenario generation, and modern QA workflows.',
    file: '/cert_software_testing_genai_simplilearn.pdf',
    skills: ['GenAI in QA', 'Test Automation', 'Prompt Engineering', 'STLC']
  },
  {
    id: 'intro-qa',
    category: 'qa',
    categoryLabel: 'QA & Testing',
    badge: 'list-check',
    issuer: 'Simplilearn (SkillUp)',
    title: 'Introduction to Software Testing',
    date: 'September 6, 2026',
    credId: 'Code: 10699881',
    desc: 'Official Certificate of Completion covering fundamental QA principles, STLC & SDLC lifecycle, test case design (BVA, EP), and defect tracking.',
    file: '/cert_intro_to_software_testing.pdf',
    skills: ['STLC / SDLC', 'Test Case Design', 'Defect Life Cycle', 'Black-Box Testing']
  },
  {
    id: 'python-uom',
    category: 'dev-ai',
    categoryLabel: 'Programming',
    badge: 'code',
    issuer: 'University of Moratuwa (CODL)',
    department: 'Dept. of Computer Science & Engineering',
    title: 'Python for Beginners',
    date: 'March 25, 2024',
    credId: 'Code: RnPFR5JZxA',
    verifyUrl: 'https://open.uom.lk/verify',
    desc: 'Official E-Certificate conducted by Department of Computer Science & Engineering, Faculty of Engineering, University of Moratuwa covering core syntax, data structures, algorithms, and procedural programming.',
    file: '/cert_python_for_beginners_uom.pdf',
    skills: ['Python 3', 'Data Structures', 'Algorithmic Logic', 'Automation Scripting']
  },
  {
    id: 'uom-web',
    category: 'dev-ai',
    categoryLabel: 'Web & UI',
    badge: 'graduation-cap',
    issuer: 'University of Moratuwa (CODL)',
    department: 'Dept. of Information Technology',
    title: 'Web Design for Beginners',
    date: 'March 21, 2024',
    credId: 'Code: 3FIAuhLtm6',
    verifyUrl: 'https://open.uom.lk/verify',
    desc: 'Official E-Certificate conducted by Department of Information Technology, Faculty of Information Technology, University of Moratuwa covering HTML5 semantic markup, CSS3 styling, responsive layouts, and UX standards.',
    file: '/cert_web_design_uom.pdf',
    skills: ['HTML5 & CSS3', 'Responsive Layout', 'UI/UX Standards', 'DOM Tree']
  },
  {
    id: 'aws',
    category: 'cloud',
    categoryLabel: 'Cloud Computing',
    badge: 'cloud',
    issuer: 'Amazon Web Services (AWS)',
    title: 'AWS Cloud Practitioner Essentials',
    date: 'July 18, 2026',
    credId: 'AWS Verified Credential',
    desc: 'Foundational credential covering AWS global infrastructure, core cloud compute (EC2, Lambda), storage (S3), database (RDS), IAM security, and cloud architecture.',
    file: '/cert_aws_cloud_practitioner.pdf',
    skills: ['AWS Cloud', 'IAM Security', 'EC2 & S3', 'Cloud Architecture']
  },
  {
    id: 'cyber',
    category: 'cloud',
    categoryLabel: 'Cybersecurity',
    badge: 'shield-halved',
    issuer: 'Cisco Networking Academy',
    title: 'Introduction to Cybersecurity',
    date: 'July 19, 2026',
    credId: 'Cisco Verified (QR)',
    desc: 'Official Cisco credential covering cyber threat vectors, defense-in-depth, network security principles, data privacy (PDPA), and vulnerability mitigation.',
    file: '/cert_intro_cybersecurity.pdf',
    skills: ['Threat Mitigation', 'Network Defense', 'Data Privacy', 'Security Posture']
  },
  {
    id: 'ai',
    category: 'dev-ai',
    categoryLabel: 'AI & Data',
    badge: 'brain',
    issuer: 'Simplilearn (SkillUp)',
    title: 'Introduction to Artificial Intelligence',
    date: 'July 19, 2026',
    credId: 'Code: 10486363',
    desc: 'Official Certificate of Completion covering foundational AI principles, machine learning paradigms (supervised/unsupervised), neural networks, and computer vision.',
    file: '/cert_intro_to_ai.pdf',
    skills: ['Machine Learning', 'Neural Networks', 'AI Ethics', 'Model Evaluation']
  }
];

// Leadership & Extracurricular Activities Data Structure
