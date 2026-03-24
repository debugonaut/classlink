// Full timetable data — hardcoded for offline/PWA use
// Division A and Division B, all days, all batches

export const TIMETABLE = [
  // ─── DIVISION A — MONDAY ───
  { day: 'MON', start: '08:30', end: '09:25', subject: 'OOP Java', subjectFull: 'Object Oriented Programming (Java)', teacher: 'PAM', teacherName: 'Ms. Poonam Manjare', division: 'A', batches: ['A2'], type: 'lab' },
  { day: 'MON', start: '08:30', end: '09:25', subject: 'ES Lab',   subjectFull: 'Entrepreneurship Skills Lab',        teacher: 'KSD', teacherName: 'Ms. Kanchan Dhote',   division: 'A', batches: ['A3'], type: 'lab' },
  { day: 'MON', start: '09:25', end: '10:20', subject: 'ES',       subjectFull: 'Entrepreneurship Skills',            teacher: 'KSD', teacherName: 'Ms. Kanchan Dhote',   division: 'A', batches: ['A1','A2','A3','A4'], type: 'theory' },
  { day: 'MON', start: '09:25', end: '10:20', subject: 'EI',       subjectFull: 'Engineering Informatics',            teacher: 'SR',  teacherName: 'Ms. Shweta Rane',     division: 'A', batches: ['A1','A2','A3','A4'], type: 'theory' },
  { day: 'MON', start: '13:15', end: '14:10', subject: 'OOP Java', subjectFull: 'Object Oriented Programming (Java)', teacher: 'PAM', teacherName: 'Ms. Poonam Manjare',  division: 'A', batches: ['A1'], type: 'lab' },
  { day: 'MON', start: '13:15', end: '14:10', subject: 'ES Lab',   subjectFull: 'Entrepreneurship Skills Lab',        teacher: 'KSD', teacherName: 'Ms. Kanchan Dhote',   division: 'A', batches: ['A2'], type: 'lab' },
  { day: 'MON', start: '13:15', end: '14:10', subject: 'EI Lab',   subjectFull: 'Engineering Informatics Lab',        teacher: 'PD',  teacherName: 'Mr. Pankaj Devre',    division: 'A', batches: ['A4'], type: 'lab' },
  { day: 'MON', start: '14:10', end: '15:05', subject: 'EAD Adv Java', subjectFull: 'Enterprise Application Development', teacher: 'TBT', teacherName: 'Ms. Tejas Tambe', division: 'A', batches: ['A4'], type: 'lab' },
  { day: 'MON', start: '14:10', end: '15:05', subject: 'EI Lab',   subjectFull: 'Engineering Informatics Lab',        teacher: 'PPL', teacherName: 'Ms. Pranali Lokhande', division: 'A', batches: ['A1'], type: 'lab' },

  // ─── DIVISION A — TUESDAY ───
  { day: 'TUE', start: '08:30', end: '09:25', subject: 'TOC',  subjectFull: 'Theory of Computation',              teacher: 'VDR', teacherName: 'Mr. Vaibhav Rewaskar', division: 'A', batches: ['A1','A2','A3','A4'], type: 'theory' },
  { day: 'TUE', start: '09:25', end: '10:20', subject: 'AM',   subjectFull: 'Applied Mathematics',                teacher: 'SRK', teacherName: 'Mr. Suhas Kothavle',  division: 'A', batches: ['A1','A2','A3','A4'], type: 'theory' },
  { day: 'TUE', start: '10:30', end: '11:25', subject: 'ADS',  subjectFull: 'Advanced Data Structures',           teacher: 'NSG', teacherName: 'Ms. Nita Gore',       division: 'A', batches: ['A1','A2','A3','A4'], type: 'theory' },
  { day: 'TUE', start: '11:25', end: '12:20', subject: 'DBMS', subjectFull: 'Database Management System',         teacher: 'GNT', teacherName: 'Ms. Gauri Thite',     division: 'A', batches: ['A1','A2','A3','A4'], type: 'theory' },
  { day: 'TUE', start: '13:15', end: '14:10', subject: 'ES Lab',   subjectFull: 'Entrepreneurship Skills Lab',    teacher: 'KSD', teacherName: 'Ms. Kanchan Dhote',   division: 'A', batches: ['A1'], type: 'lab' },
  { day: 'TUE', start: '13:15', end: '14:10', subject: 'OOP Java', subjectFull: 'Object Oriented Programming',    teacher: 'GNT', teacherName: 'Ms. Gauri Thite',     division: 'A', batches: ['A2'], type: 'lab' },
  { day: 'TUE', start: '13:15', end: '14:10', subject: 'AM Lab',   subjectFull: 'Applied Mathematics Lab',        teacher: 'SRK', teacherName: 'Mr. Suhas Kothavle',  division: 'A', batches: ['A3'], type: 'lab' },
  { day: 'TUE', start: '13:15', end: '14:10', subject: 'EAD Adv Java', subjectFull: 'Enterprise Application Development', teacher: 'TBT', teacherName: 'Ms. Tejas Tambe', division: 'A', batches: ['A4'], type: 'lab' },
  { day: 'TUE', start: '14:10', end: '15:05', subject: 'ADS Lab',  subjectFull: 'Advanced Data Structures Lab',   teacher: 'NSG', teacherName: 'Ms. Nita Gore',       division: 'A', batches: ['A3'], type: 'lab' },
  { day: 'TUE', start: '14:10', end: '15:05', subject: 'DBMS Lab', subjectFull: 'Database Management System Lab', teacher: 'GNT', teacherName: 'Ms. Gauri Thite',     division: 'A', batches: ['A1'], type: 'lab' },
  { day: 'TUE', start: '14:10', end: '15:05', subject: 'EI Lab',   subjectFull: 'Engineering Informatics Lab',    teacher: 'RK',  teacherName: 'Ms. Rutuja Kadam',    division: 'A', batches: ['A2'], type: 'lab' },

  // ─── DIVISION A — WEDNESDAY ───
  { day: 'WED', start: '08:30', end: '09:25', subject: 'TOC',  subjectFull: 'Theory of Computation',              teacher: 'VDR', teacherName: 'Mr. Vaibhav Rewaskar', division: 'A', batches: ['A1','A2','A3','A4'], type: 'theory' },
  { day: 'WED', start: '09:25', end: '10:20', subject: 'EI',   subjectFull: 'Engineering Informatics',            teacher: 'SR',  teacherName: 'Ms. Shweta Rane',     division: 'A', batches: ['A1','A2','A3','A4'], type: 'theory' },
  { day: 'WED', start: '10:30', end: '11:25', subject: 'AM',   subjectFull: 'Applied Mathematics',                teacher: 'SRK', teacherName: 'Mr. Suhas Kothavle',  division: 'A', batches: ['A1','A2','A3','A4'], type: 'theory' },
  { day: 'WED', start: '11:25', end: '12:20', subject: 'DBMS', subjectFull: 'Database Management System',         teacher: 'GNT', teacherName: 'Ms. Gauri Thite',     division: 'A', batches: ['A1','A2','A3','A4'], type: 'theory' },
  { day: 'WED', start: '12:20', end: '13:15', subject: 'ADS',  subjectFull: 'Advanced Data Structures',           teacher: 'NSG', teacherName: 'Ms. Nita Gore',       division: 'A', batches: ['A1','A2','A3','A4'], type: 'theory' },
  { day: 'WED', start: '13:15', end: '14:10', subject: 'AM',   subjectFull: 'Applied Mathematics',                teacher: 'SRK', teacherName: 'Mr. Suhas Kothavle',  division: 'A', batches: ['A1','A2','A3','A4'], type: 'theory' },
  { day: 'WED', start: '14:10', end: '15:05', subject: 'ADS Lab',  subjectFull: 'Advanced Data Structures Lab',   teacher: 'NSG', teacherName: 'Ms. Nita Gore',       division: 'A', batches: ['A1'], type: 'lab' },
  { day: 'WED', start: '14:10', end: '15:05', subject: 'AM Lab',   subjectFull: 'Applied Mathematics Lab',        teacher: 'SRK', teacherName: 'Mr. Suhas Kothavle',  division: 'A', batches: ['A2'], type: 'lab' },
  { day: 'WED', start: '14:10', end: '15:05', subject: 'OOP Java', subjectFull: 'Object Oriented Programming',    teacher: 'PAM', teacherName: 'Ms. Poonam Manjare',  division: 'A', batches: ['A3'], type: 'lab' },
  { day: 'WED', start: '14:10', end: '15:05', subject: 'DBMS Lab', subjectFull: 'Database Management System Lab', teacher: 'GNT', teacherName: 'Ms. Gauri Thite',     division: 'A', batches: ['A4'], type: 'lab' },

  // ─── DIVISION A — THURSDAY ───
  { day: 'THU', start: '08:30', end: '10:20', subject: 'ADS Lab',  subjectFull: 'Advanced Data Structures Lab',   teacher: 'NSG', teacherName: 'Ms. Nita Gore',       division: 'A', batches: ['A2'], type: 'lab' },
  { day: 'THU', start: '08:30', end: '10:20', subject: 'DBMS Lab', subjectFull: 'Database Management System Lab', teacher: 'GNT', teacherName: 'Ms. Gauri Thite',     division: 'A', batches: ['A3'], type: 'lab' },
  { day: 'THU', start: '10:30', end: '11:25', subject: 'OOP Java', subjectFull: 'Object Oriented Programming',    teacher: 'PAM', teacherName: 'Ms. Poonam Manjare',  division: 'A', batches: ['A3'], type: 'lab' },
  { day: 'THU', start: '10:30', end: '11:25', subject: 'DBMS Lab', subjectFull: 'Database Management System Lab', teacher: 'GNT', teacherName: 'Ms. Gauri Thite',     division: 'A', batches: ['A2'], type: 'lab' },
  { day: 'THU', start: '11:25', end: '12:20', subject: 'ADS',     subjectFull: 'Advanced Data Structures',        teacher: 'NSG', teacherName: 'Ms. Nita Gore',       division: 'A', batches: ['A4'], type: 'lab' },
  { day: 'THU', start: '11:25', end: '12:20', subject: 'AM Lab',   subjectFull: 'Applied Mathematics Lab',        teacher: 'SRK', teacherName: 'Mr. Suhas Kothavle',  division: 'A', batches: ['A4'], type: 'lab' },

  // ─── DIVISION A — FRIDAY ───
  { day: 'FRI', start: '08:30', end: '09:25', subject: 'AM Lab',   subjectFull: 'Applied Mathematics Lab',        teacher: 'SRK', teacherName: 'Mr. Suhas Kothavle',  division: 'A', batches: ['A1'], type: 'lab' },
  { day: 'FRI', start: '08:30', end: '10:20', subject: 'OOP Java', subjectFull: 'Object Oriented Programming',    teacher: 'PAM', teacherName: 'Ms. Poonam Manjare',  division: 'A', batches: ['A1'], type: 'lab' },
  { day: 'FRI', start: '10:30', end: '11:25', subject: 'EI',       subjectFull: 'Engineering Informatics',        teacher: 'TBT', teacherName: 'Ms. Tejas Tambe',     division: 'A', batches: ['A3'], type: 'theory' },
  { day: 'FRI', start: '10:30', end: '11:25', subject: 'ES Lab',   subjectFull: 'Entrepreneurship Skills Lab',    teacher: 'KSD', teacherName: 'Ms. Kanchan Dhote',   division: 'A', batches: ['A4'], type: 'lab' },
  { day: 'FRI', start: '11:25', end: '12:20', subject: 'TOC',  subjectFull: 'Theory of Computation',              teacher: 'VDR', teacherName: 'Mr. Vaibhav Rewaskar', division: 'A', batches: ['A1','A2','A3','A4'], type: 'theory' },
  { day: 'FRI', start: '12:20', end: '13:15', subject: 'DBMS', subjectFull: 'Database Management System',         teacher: 'GNT', teacherName: 'Ms. Gauri Thite',     division: 'A', batches: ['A1','A2','A3','A4'], type: 'theory' },
  { day: 'FRI', start: '13:15', end: '15:05', subject: 'Project',  subjectFull: 'Project',                        teacher: '',    teacherName: '',                    division: 'A', batches: ['A1','A2','A3','A4'], type: 'project' },

  // ─── DIVISION B — MONDAY ───
  { day: 'MON', start: '08:30', end: '09:25', subject: 'ADS',      subjectFull: 'Advanced Data Structures',       teacher: 'PDK', teacherName: 'Ms. Pratiksha Kale',   division: 'B', batches: ['B4'], type: 'lab' },
  { day: 'MON', start: '08:30', end: '09:25', subject: 'DBMS Lab', subjectFull: 'Database Management System Lab', teacher: 'JSM', teacherName: 'Ms. Jaya Mane',       division: 'B', batches: ['B1'], type: 'lab' },
  { day: 'MON', start: '08:30', end: '09:25', subject: 'OOP Java', subjectFull: 'Object Oriented Programming',    teacher: 'PUN', teacherName: 'Ms. Priyanka Nalawade', division: 'B', batches: ['B2'], type: 'lab' },
  { day: 'MON', start: '08:30', end: '09:25', subject: 'ES Lab',   subjectFull: 'Entrepreneurship Skills Lab',    teacher: 'PLP', teacherName: 'Dr. Padmalochan Pradhan', division: 'B', batches: ['B3'], type: 'lab' },
  { day: 'MON', start: '13:15', end: '14:10', subject: 'AM Lab',   subjectFull: 'Applied Mathematics Lab',        teacher: 'SPD', teacherName: 'Dr. Sayalee Deshmukh', division: 'B', batches: ['B1'], type: 'lab' },
  { day: 'MON', start: '13:15', end: '14:10', subject: 'DBMS Lab', subjectFull: 'Database Management System Lab', teacher: 'JSM', teacherName: 'Ms. Jaya Mane',       division: 'B', batches: ['B2'], type: 'lab' },
  { day: 'MON', start: '13:15', end: '14:10', subject: 'OOP Java', subjectFull: 'Object Oriented Programming',    teacher: 'PAM', teacherName: 'Ms. Poonam Manjare',  division: 'B', batches: ['B3'], type: 'lab' },
  { day: 'MON', start: '13:15', end: '14:10', subject: 'ES Lab',   subjectFull: 'Entrepreneurship Skills Lab',    teacher: 'PLP', teacherName: 'Dr. Padmalochan Pradhan', division: 'B', batches: ['B4'], type: 'lab' },

  // ─── DIVISION B — TUESDAY ───
  { day: 'TUE', start: '08:30', end: '09:25', subject: 'ADS',  subjectFull: 'Advanced Data Structures',           teacher: 'PDK', teacherName: 'Ms. Pratiksha Kale',  division: 'B', batches: ['B1','B2','B3','B4'], type: 'theory' },
  { day: 'TUE', start: '09:25', end: '10:20', subject: 'AM',   subjectFull: 'Applied Mathematics',                teacher: 'SPD', teacherName: 'Dr. Sayalee Deshmukh', division: 'B', batches: ['B1','B2','B3','B4'], type: 'theory' },
  { day: 'TUE', start: '10:30', end: '11:25', subject: 'TOC',  subjectFull: 'Theory of Computation',              teacher: 'VDR', teacherName: 'Mr. Vaibhav Rewaskar', division: 'B', batches: ['B1','B2','B3','B4'], type: 'theory' },
  { day: 'TUE', start: '11:25', end: '12:20', subject: 'DBMS', subjectFull: 'Database Management System',         teacher: 'JSM', teacherName: 'Ms. Jaya Mane',       division: 'B', batches: ['B1','B2','B3','B4'], type: 'theory' },
  { day: 'TUE', start: '13:15', end: '14:10', subject: 'AM Lab',   subjectFull: 'Applied Mathematics Lab',        teacher: 'SPD', teacherName: 'Dr. Sayalee Deshmukh', division: 'B', batches: ['B2'], type: 'lab' },
  { day: 'TUE', start: '13:15', end: '14:10', subject: 'OOP Java', subjectFull: 'Object Oriented Programming',    teacher: 'PUN', teacherName: 'Ms. Priyanka Nalawade', division: 'B', batches: ['B1'], type: 'lab' },
  { day: 'TUE', start: '13:15', end: '14:10', subject: 'OOP Java', subjectFull: 'Object Oriented Programming',    teacher: 'PAM', teacherName: 'Ms. Poonam Manjare',  division: 'B', batches: ['B3'], type: 'lab' },
  { day: 'TUE', start: '13:15', end: '14:10', subject: 'EI Lab',   subjectFull: 'Engineering Informatics Lab',    teacher: 'PD',  teacherName: 'Mr. Pankaj Devre',    division: 'B', batches: ['B4'], type: 'lab' },
  { day: 'TUE', start: '14:10', end: '15:05', subject: 'DBMS Lab', subjectFull: 'Database Management System Lab', teacher: 'JSM', teacherName: 'Ms. Jaya Mane',       division: 'B', batches: ['B4'], type: 'lab' },

  // ─── DIVISION B — WEDNESDAY ───
  { day: 'WED', start: '08:30', end: '09:25', subject: 'EI Lab',   subjectFull: 'Engineering Informatics Lab',    teacher: 'PD',  teacherName: 'Mr. Pankaj Devre',    division: 'B', batches: ['B1'], type: 'lab' },
  { day: 'WED', start: '10:30', end: '11:25', subject: 'DBMS', subjectFull: 'Database Management System',         teacher: 'JSM', teacherName: 'Ms. Jaya Mane',       division: 'B', batches: ['B1','B2','B3','B4'], type: 'theory' },
  { day: 'WED', start: '11:25', end: '12:20', subject: 'TOC',  subjectFull: 'Theory of Computation',              teacher: 'VDR', teacherName: 'Mr. Vaibhav Rewaskar', division: 'B', batches: ['B1','B2','B3','B4'], type: 'theory' },
  { day: 'WED', start: '14:10', end: '15:05', subject: 'DBMS Lab', subjectFull: 'Database Management System Lab', teacher: 'JSM', teacherName: 'Ms. Jaya Mane',       division: 'B', batches: ['B3'], type: 'lab' },
  { day: 'WED', start: '14:10', end: '15:05', subject: 'EI Lab',   subjectFull: 'Engineering Informatics Lab',    teacher: 'PPL', teacherName: 'Ms. Pranali Lokhande', division: 'B', batches: ['B2'], type: 'lab' },
  { day: 'WED', start: '14:10', end: '15:05', subject: 'ES Lab',   subjectFull: 'Entrepreneurship Skills Lab',    teacher: 'PLP', teacherName: 'Dr. Padmalochan Pradhan', division: 'B', batches: ['B1'], type: 'lab' },

  // ─── DIVISION B — THURSDAY ───
  { day: 'THU', start: '08:30', end: '09:25', subject: 'AM',   subjectFull: 'Applied Mathematics',                teacher: 'SPD', teacherName: 'Dr. Sayalee Deshmukh', division: 'B', batches: ['B1','B2','B3','B4'], type: 'theory' },
  { day: 'THU', start: '09:25', end: '10:20', subject: 'EI',   subjectFull: 'Engineering Informatics',            teacher: 'PD',  teacherName: 'Mr. Pankaj Devre',    division: 'B', batches: ['B1','B2','B3','B4'], type: 'theory' },
  { day: 'THU', start: '10:30', end: '11:25', subject: 'ADS',  subjectFull: 'Advanced Data Structures',           teacher: 'PDK', teacherName: 'Ms. Pratiksha Kale',  division: 'B', batches: ['B1','B2','B3','B4'], type: 'theory' },
  { day: 'THU', start: '11:25', end: '12:20', subject: 'ES',   subjectFull: 'Entrepreneurship Skills',            teacher: 'PLP', teacherName: 'Dr. Padmalochan Pradhan', division: 'B', batches: ['B1','B2','B3','B4'], type: 'theory' },
  { day: 'THU', start: '12:20', end: '13:15', subject: 'TOC',  subjectFull: 'Theory of Computation',              teacher: 'VDR', teacherName: 'Mr. Vaibhav Rewaskar', division: 'B', batches: ['B1','B2','B3','B4'], type: 'theory' },
  { day: 'THU', start: '13:15', end: '14:10', subject: 'DBMS', subjectFull: 'Database Management System',         teacher: 'JSM', teacherName: 'Ms. Jaya Mane',       division: 'B', batches: ['B1','B2','B3','B4'], type: 'theory' },
  { day: 'THU', start: '14:10', end: '15:05', subject: 'ADS Lab',  subjectFull: 'Advanced Data Structures Lab',   teacher: 'NSG', teacherName: 'Ms. Nita Gore',       division: 'B', batches: ['B1'], type: 'lab' },
  { day: 'THU', start: '14:10', end: '15:05', subject: 'EI Lab',   subjectFull: 'Engineering Informatics Lab',    teacher: 'PD',  teacherName: 'Mr. Pankaj Devre',    division: 'B', batches: ['B3'], type: 'lab' },
  { day: 'THU', start: '14:10', end: '15:05', subject: 'ES Lab',   subjectFull: 'Entrepreneurship Skills Lab',    teacher: 'PLP', teacherName: 'Dr. Padmalochan Pradhan', division: 'B', batches: ['B2'], type: 'lab' },
  { day: 'THU', start: '14:10', end: '15:05', subject: 'EAD Adv Java', subjectFull: 'Enterprise Application Development', teacher: 'GNT', teacherName: 'Ms. Gauri Thite', division: 'B', batches: ['B4'], type: 'lab' },

  // ─── DIVISION B — FRIDAY ───
  { day: 'FRI', start: '08:30', end: '09:25', subject: 'OOP Java', subjectFull: 'Object Oriented Programming',    teacher: 'PUN', teacherName: 'Ms. Priyanka Nalawade', division: 'B', batches: ['B2'], type: 'lab' },
  { day: 'FRI', start: '08:30', end: '09:25', subject: 'ADS',      subjectFull: 'Advanced Data Structures',       teacher: 'NSG', teacherName: 'Ms. Nita Gore',       division: 'B', batches: ['B3'], type: 'lab' },
  { day: 'FRI', start: '08:30', end: '09:25', subject: 'AM Lab',   subjectFull: 'Applied Mathematics Lab',        teacher: 'PLP', teacherName: 'Dr. Padmalochan Pradhan', division: 'B', batches: ['B4'], type: 'lab' },
  { day: 'FRI', start: '10:30', end: '11:25', subject: 'OOP Java', subjectFull: 'Object Oriented Programming',    teacher: 'PUN', teacherName: 'Ms. Priyanka Nalawade', division: 'B', batches: ['B1'], type: 'lab' },
  { day: 'FRI', start: '10:30', end: '11:25', subject: 'ADS',      subjectFull: 'Advanced Data Structures',       teacher: 'NSG', teacherName: 'Ms. Nita Gore',       division: 'B', batches: ['B2'], type: 'lab' },
  { day: 'FRI', start: '10:30', end: '11:25', subject: 'AM Lab',   subjectFull: 'Applied Mathematics Lab',        teacher: 'PLP', teacherName: 'Dr. Padmalochan Pradhan', division: 'B', batches: ['B3'], type: 'lab' },
  { day: 'FRI', start: '10:30', end: '11:25', subject: 'EAD Adv Java', subjectFull: 'Enterprise Application Development', teacher: 'GNT', teacherName: 'Ms. Gauri Thite', division: 'B', batches: ['B4'], type: 'lab' },
  { day: 'FRI', start: '11:25', end: '12:20', subject: 'EI',   subjectFull: 'Engineering Informatics',            teacher: 'PD',  teacherName: 'Mr. Pankaj Devre',    division: 'B', batches: ['B1','B2','B3','B4'], type: 'theory' },
  { day: 'FRI', start: '12:20', end: '13:15', subject: 'AM',   subjectFull: 'Applied Mathematics',                teacher: 'SPD', teacherName: 'Dr. Sayalee Deshmukh', division: 'B', batches: ['B1','B2','B3','B4'], type: 'theory' },
  { day: 'FRI', start: '13:15', end: '15:05', subject: 'Project',  subjectFull: 'Project',                        teacher: '',    teacherName: '',                    division: 'B', batches: ['B1','B2','B3','B4'], type: 'project' },
];

/**
 * Get today's slots for a specific division and batch.
 */
export function getTodaySlots(division, batch) {
  const dayNames = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
  const today = dayNames[new Date().getDay()];

  return TIMETABLE
    .filter(slot =>
      slot.day === today &&
      slot.division === division &&
      slot.batches.includes(batch)
    )
    .sort((a, b) => a.start.localeCompare(b.start));
}

/**
 * Check if a posted link is visible to a student (division + batch match).
 */
export function linkMatchesStudent(link, division, batch) {
  if (link.division !== division && link.division !== 'BOTH') return false;
  if (link.batches.includes('ALL') || link.batches.includes(batch)) return true;
  return false;
}

/**
 * Check if a time slot has ended (current time is past end_time).
 */
export function isSlotEnded(endTime) {
  const now = new Date();
  const [h, m] = endTime.split(':').map(Number);
  const end = new Date();
  end.setHours(h, m, 0, 0);
  return now > end;
}

/**
 * Check if a time slot is currently active.
 */
export function isSlotActive(startTime, endTime) {
  const now = new Date();
  const [sh, sm] = startTime.split(':').map(Number);
  const [eh, em] = endTime.split(':').map(Number);
  const start = new Date(); start.setHours(sh, sm, 0, 0);
  const end = new Date();   end.setHours(eh, em, 0, 0);
  return now >= start && now <= end;
}
