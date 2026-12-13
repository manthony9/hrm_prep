// Topic metadata and exam-priority ranking.
// score / level / why are a study-planning judgment: how often each topic appears in the
// original question file, and how much analysis or legal reasoning a postgraduate final expects.
export const TOPICS = {
  A: {
    name: 'Performance management and appraisal',
    short: 'Performance appraisal',
    color: '#3056d3',
    score: 9.5,
    level: 'Very high',
    why: 'Six of the 27 questions, and the topic examiners use to test analysis rather than recall: appraisal validity, BARS vs. trait scales, legal defensibility and linking goals to strategy all reward a critical, evidence-based answer.',
  },
  B: {
    name: 'Compensation and pay equity',
    short: 'Compensation',
    color: '#e8590c',
    score: 9,
    level: 'Very high',
    why: 'Six questions built on theory (expectancy and equity theory), job evaluation and pay equity law. Equal pay for equal work vs. work of equal value is a classic postgraduate essay.',
  },
  C: {
    name: 'Employee benefits',
    short: 'Benefits',
    color: '#0c8599',
    score: 7.5,
    level: 'High',
    why: 'The most questions (seven), so it is certain to appear, but much of it is descriptive. The EI reform and diverse-workforce design questions are where marks for analysis sit.',
  },
  D: {
    name: 'Discipline and termination',
    short: 'Discipline',
    color: '#d6336c',
    score: 8,
    level: 'High',
    why: 'Three questions, but heavy legal content: just cause, reasonable notice and wrongful dismissal, plus an evaluation question (is progressive discipline realistic?) that needs a reasoned position.',
  },
  E: {
    name: 'Training and development',
    short: 'Training',
    color: '#7048e8',
    score: 6,
    level: 'Medium',
    why: 'Only one question, but the systematic training model and the shared responsibility for training are standard material that can anchor a longer answer.',
  },
  F: {
    name: 'Occupational health and safety',
    short: 'Health and safety',
    color: '#2b8a3e',
    score: 7,
    level: 'Medium-high',
    why: 'Four questions that in the original file were short definitions. Expect WHMIS, assumption of risk and JHSCs as shorter answers or parts of a longer legal-framework question.',
  },
  P: {
    name: 'Long-answer technique',
    short: 'Answer technique',
    color: '#343a40',
  },
};

// Topics in order of exam priority (highest first).
export const PRIORITY_ORDER = ['A', 'B', 'D', 'C', 'F', 'E'];

// Topics in course order.
export const COURSE_ORDER = ['A', 'B', 'C', 'D', 'E', 'F'];
