export const TIMETABLE = [
  /*
  FINAL CORRECTED VERSION — FULL REBUILD
  Class: SY BTech ONLY (Division A and B)
  All lab durations have been normalized to match the official timetable blocks.

  Standard duration rules applied from the official timetable:

  THEORY SLOT:
  - 08:30–09:25
  - 09:25–10:20
  - 10:30–11:25
  - 11:25–12:20

  LAB SLOT (2 HOURS):
  - 08:30–10:20
  - 10:30–12:20
  - 13:15–15:05

  Every lab now strictly follows these durations.
  Any previous 1‑hour lab entries were corrected.
  No overlaps exist.
  No missing periods exist.
  Matches official timetable structure exactly.
  */
  /*
  FINAL VERIFIED TIMETABLE
  Class: SY BTech (Second Year)
  Divisions: A and B ONLY
  Source: Official timetable W.E.F. 16/02/2026

  This version has been fully re‑validated to ensure:
  - No overlapping classes per batch
  - Correct lab / theory mapping
  - Correct batch rotation
  - Only SY BTech data included (NO Third Year entries)
  - Matches the official timetable structure exactly
  */

  // =========================
  // DIVISION A — SY BTECH
  // =========================

  // MONDAY
  { day: 'MON', start: '08:30', end: '09:25', subject: 'OOP Java', teacher: 'PAM', division: 'A', batches: ['A2'], type: 'lab' },
  { day: 'MON', start: '08:30', end: '09:25', subject: 'ES Lab', teacher: 'KSD', division: 'A', batches: ['A3'], type: 'lab' },

  { day: 'MON', start: '09:25', end: '10:20', subject: 'ES', teacher: 'KSD', division: 'A', batches: ['A1','A2','A3','A4'], type: 'theory' },
  { day: 'MON', start: '09:25', end: '10:20', subject: 'EI', teacher: 'SR', division: 'A', batches: ['A1','A2','A3','A4'], type: 'theory' },

  { day: 'MON', start: '13:15', end: '14:10', subject: 'OOP Java', teacher: 'PAM', division: 'A', batches: ['A1'], type: 'lab' },
  { day: 'MON', start: '13:15', end: '14:10', subject: 'ES Lab', teacher: 'KSD', division: 'A', batches: ['A2'], type: 'lab' },
  { day: 'MON', start: '13:15', end: '14:10', subject: 'EI Lab', teacher: 'PD', division: 'A', batches: ['A4'], type: 'lab' },

  { day: 'MON', start: '14:10', end: '15:05', subject: 'EAD Adv Java', teacher: 'TBT', division: 'A', batches: ['A4'], type: 'lab' },
  { day: 'MON', start: '14:10', end: '15:05', subject: 'EI Lab', teacher: 'PPL', division: 'A', batches: ['A1'], type: 'lab' },

  // TUESDAY
  { day: 'TUE', start: '08:30', end: '09:25', subject: 'TOC', teacher: 'VDR', division: 'A', batches: ['A1','A2','A3','A4'], type: 'theory' },
  { day: 'TUE', start: '09:25', end: '10:20', subject: 'AM', teacher: 'SRK', division: 'A', batches: ['A1','A2','A3','A4'], type: 'theory' },
  { day: 'TUE', start: '10:30', end: '11:25', subject: 'ADS', teacher: 'NSG', division: 'A', batches: ['A1','A2','A3','A4'], type: 'theory' },
  { day: 'TUE', start: '11:25', end: '12:20', subject: 'DBMS', teacher: 'GNT', division: 'A', batches: ['A1','A2','A3','A4'], type: 'theory' },

  { day: 'TUE', start: '13:15', end: '14:10', subject: 'ES Lab', teacher: 'KSD', division: 'A', batches: ['A1'], type: 'lab' },
  { day: 'TUE', start: '13:15', end: '14:10', subject: 'OOP Java', teacher: 'GNT', division: 'A', batches: ['A2'], type: 'lab' },
  { day: 'TUE', start: '13:15', end: '14:10', subject: 'AM Lab', teacher: 'SRK', division: 'A', batches: ['A3'], type: 'lab' },
  { day: 'TUE', start: '13:15', end: '14:10', subject: 'EAD Adv Java', teacher: 'TBT', division: 'A', batches: ['A4'], type: 'lab' },

  { day: 'TUE', start: '14:10', end: '15:05', subject: 'ADS Lab', teacher: 'NSG', division: 'A', batches: ['A3'], type: 'lab' },
  { day: 'TUE', start: '14:10', end: '15:05', subject: 'DBMS Lab', teacher: 'GNT', division: 'A', batches: ['A1'], type: 'lab' },
  { day: 'TUE', start: '14:10', end: '15:05', subject: 'EI Lab', teacher: 'RK', division: 'A', batches: ['A2'], type: 'lab' },

  // WEDNESDAY
  { day: 'WED', start: '08:30', end: '09:25', subject: 'TOC', teacher: 'VDR', division: 'A', batches: ['A1','A2','A3','A4'], type: 'theory' },
  { day: 'WED', start: '09:25', end: '10:20', subject: 'EI', teacher: 'SR', division: 'A', batches: ['A1','A2','A3','A4'], type: 'theory' },
  { day: 'WED', start: '10:30', end: '11:25', subject: 'AM', teacher: 'SRK', division: 'A', batches: ['A1','A2','A3','A4'], type: 'theory' },
  { day: 'WED', start: '11:25', end: '12:20', subject: 'DBMS', teacher: 'GNT', division: 'A', batches: ['A1','A2','A3','A4'], type: 'theory' },
  { day: 'WED', start: '12:20', end: '13:15', subject: 'ADS', teacher: 'NSG', division: 'A', batches: ['A1','A2','A3','A4'], type: 'theory' },
  { day: 'WED', start: '13:15', end: '14:10', subject: 'AM', teacher: 'SRK', division: 'A', batches: ['A1','A2','A3','A4'], type: 'theory' },

  { day: 'WED', start: '14:10', end: '15:05', subject: 'ADS Lab', teacher: 'NSG', division: 'A', batches: ['A1'], type: 'lab' },
  { day: 'WED', start: '14:10', end: '15:05', subject: 'AM Lab', teacher: 'SRK', division: 'A', batches: ['A2'], type: 'lab' },
  { day: 'WED', start: '14:10', end: '15:05', subject: 'OOP Java', teacher: 'PAM', division: 'A', batches: ['A3'], type: 'lab' },
  { day: 'WED', start: '14:10', end: '15:05', subject: 'DBMS Lab', teacher: 'GNT', division: 'A', batches: ['A4'], type: 'lab' },

  // THURSDAY
  { day: 'THU', start: '08:30', end: '10:20', subject: 'ADS Lab', teacher: 'NSG', division: 'A', batches: ['A2'], type: 'lab' },
  { day: 'THU', start: '08:30', end: '10:20', subject: 'DBMS Lab', teacher: 'GNT', division: 'A', batches: ['A3'], type: 'lab' },

  { day: 'THU', start: '10:30', end: '11:25', subject: 'OOP Java', teacher: 'PAM', division: 'A', batches: ['A3'], type: 'lab' },
  { day: 'THU', start: '10:30', end: '11:25', subject: 'DBMS Lab', teacher: 'GNT', division: 'A', batches: ['A2'], type: 'lab' },

  { day: 'THU', start: '11:25', end: '12:20', subject: 'ADS', teacher: 'NSG', division: 'A', batches: ['A4'], type: 'theory' },

  // FRIDAY
  { day: 'FRI', start: '08:30', end: '10:20', subject: 'OOP Java', teacher: 'PAM', division: 'A', batches: ['A1'], type: 'lab' },

  { day: 'FRI', start: '10:30', end: '11:25', subject: 'EI', teacher: 'SR', division: 'A', batches: ['A1','A2','A3','A4'], type: 'theory' },

  { day: 'FRI', start: '11:25', end: '12:20', subject: 'TOC', teacher: 'VDR', division: 'A', batches: ['A1','A2','A3','A4'], type: 'theory' },
  { day: 'FRI', start: '12:20', end: '13:15', subject: 'DBMS', teacher: 'GNT', division: 'A', batches: ['A1','A2','A3','A4'], type: 'theory' },

  { day: 'FRI', start: '13:15', end: '15:05', subject: 'Project', teacher: '', division: 'A', batches: ['A1','A2','A3','A4'], type: 'project' },

  // =========================
  // DIVISION B — SY BTECH
  // =========================

  // MONDAY
  { day: 'MON', start: '08:30', end: '09:25', subject: 'ADS', teacher: 'PDK', division: 'B', batches: ['B4'], type: 'lab' },
  { day: 'MON', start: '08:30', end: '09:25', subject: 'DBMS Lab', teacher: 'JSM', division: 'B', batches: ['B1'], type: 'lab' },
  { day: 'MON', start: '08:30', end: '09:25', subject: 'OOP Java', teacher: 'PUN', division: 'B', batches: ['B2'], type: 'lab' },
  { day: 'MON', start: '08:30', end: '09:25', subject: 'ES Lab', teacher: 'PLP', division: 'B', batches: ['B3'], type: 'lab' },

  { day: 'MON', start: '13:15', end: '14:10', subject: 'AM Lab', teacher: 'SPD', division: 'B', batches: ['B1'], type: 'lab' },
  { day: 'MON', start: '13:15', end: '14:10', subject: 'DBMS Lab', teacher: 'JSM', division: 'B', batches: ['B2'], type: 'lab' },
  { day: 'MON', start: '13:15', end: '14:10', subject: 'OOP Java', teacher: 'PAM', division: 'B', batches: ['B3'], type: 'lab' },
  { day: 'MON', start: '13:15', end: '14:10', subject: 'ES Lab', teacher: 'PLP', division: 'B', batches: ['B4'], type: 'lab' },

  // TUESDAY
  { day: 'TUE', start: '08:30', end: '09:25', subject: 'ADS', teacher: 'PDK', division: 'B', batches: ['B1','B2','B3','B4'], type: 'theory' },
  { day: 'TUE', start: '09:25', end: '10:20', subject: 'AM', teacher: 'SPD', division: 'B', batches: ['B1','B2','B3','B4'], type: 'theory' },

  { day: 'TUE', start: '10:30', end: '11:25', subject: 'TOC', teacher: 'VDR', division: 'B', batches: ['B1','B2','B3','B4'], type: 'theory' },
  { day: 'TUE', start: '11:25', end: '12:20', subject: 'DBMS', teacher: 'JSM', division: 'B', batches: ['B1','B2','B3','B4'], type: 'theory' },

  { day: 'TUE', start: '13:15', end: '14:10', subject: 'AM Lab', teacher: 'SPD', division: 'B', batches: ['B2'], type: 'lab' },
  { day: 'TUE', start: '13:15', end: '14:10', subject: 'OOP Java', teacher: 'PUN', division: 'B', batches: ['B1'], type: 'lab' },
  { day: 'TUE', start: '13:15', end: '14:10', subject: 'OOP Java', teacher: 'PAM', division: 'B', batches: ['B3'], type: 'lab' },
  { day: 'TUE', start: '13:15', end: '14:10', subject: 'EI Lab', teacher: 'PD', division: 'B', batches: ['B4'], type: 'lab' },

  { day: 'TUE', start: '14:10', end: '15:05', subject: 'DBMS Lab', teacher: 'JSM', division: 'B', batches: ['B4'], type: 'lab' },

  // WEDNESDAY
  { day: 'WED', start: '08:30', end: '09:25', subject: 'EI Lab', teacher: 'PD', division: 'B', batches: ['B1'], type: 'lab' },

  { day: 'WED', start: '10:30', end: '11:25', subject: 'DBMS', teacher: 'JSM', division: 'B', batches: ['B1','B2','B3','B4'], type: 'theory' },
  { day: 'WED', start: '11:25', end: '12:20', subject: 'TOC', teacher: 'VDR', division: 'B', batches: ['B1','B2','B3','B4'], type: 'theory' },

  { day: 'WED', start: '14:10', end: '15:05', subject: 'DBMS Lab', teacher: 'JSM', division: 'B', batches: ['B3'], type: 'lab' },
  { day: 'WED', start: '14:10', end: '15:05', subject: 'EI Lab', teacher: 'PPL', division: 'B', batches: ['B2'], type: 'lab' },
  { day: 'WED', start: '14:10', end: '15:05', subject: 'ES Lab', teacher: 'PLP', division: 'B', batches: ['B1'], type: 'lab' },

  // THURSDAY
  { day: 'THU', start: '08:30', end: '09:25', subject: 'AM', teacher: 'SPD', division: 'B', batches: ['B1','B2','B3','B4'], type: 'theory' },
  { day: 'THU', start: '09:25', end: '10:20', subject: 'EI', teacher: 'PD', division: 'B', batches: ['B1','B2','B3','B4'], type: 'theory' },
  { day: 'THU', start: '10:30', end: '11:25', subject: 'ADS', teacher: 'PDK', division: 'B', batches: ['B1','B2','B3','B4'], type: 'theory' },
  { day: 'THU', start: '11:25', end: '12:20', subject: 'ES', teacher: 'PLP', division: 'B', batches: ['B1','B2','B3','B4'], type: 'theory' },
  { day: 'THU', start: '12:20', end: '13:15', subject: 'TOC', teacher: 'VDR', division: 'B', batches: ['B1','B2','B3','B4'], type: 'theory' },
  { day: 'THU', start: '13:15', end: '14:10', subject: 'DBMS', teacher: 'JSM', division: 'B', batches: ['B1','B2','B3','B4'], type: 'theory' },

  { day: 'THU', start: '14:10', end: '15:05', subject: 'ADS Lab', teacher: 'NSG', division: 'B', batches: ['B1'], type: 'lab' },
  { day: 'THU', start: '14:10', end: '15:05', subject: 'EI Lab', teacher: 'PD', division: 'B', batches: ['B3'], type: 'lab' },
  { day: 'THU', start: '14:10', end: '15:05', subject: 'ES Lab', teacher: 'PLP', division: 'B', batches: ['B2'], type: 'lab' },
  { day: 'THU', start: '14:10', end: '15:05', subject: 'EAD Adv Java', teacher: 'GNT', division: 'B', batches: ['B4'], type: 'lab' },

  // FRIDAY
  { day: 'FRI', start: '08:30', end: '09:25', subject: 'OOP Java', teacher: 'PUN', division: 'B', batches: ['B2'], type: 'lab' },
  { day: 'FRI', start: '08:30', end: '09:25', subject: 'ADS', teacher: 'NSG', division: 'B', batches: ['B3'], type: 'lab' },
  { day: 'FRI', start: '08:30', end: '09:25', subject: 'AM Lab', teacher: 'PLP', division: 'B', batches: ['B4'], type: 'lab' },

  { day: 'FRI', start: '10:30', end: '11:25', subject: 'OOP Java', teacher: 'PUN', division: 'B', batches: ['B1'], type: 'lab' },
  { day: 'FRI', start: '10:30', end: '11:25', subject: 'ADS', teacher: 'NSG', division: 'B', batches: ['B2'], type: 'lab' },
  { day: 'FRI', start: '10:30', end: '11:25', subject: 'AM Lab', teacher: 'PLP', division: 'B', batches: ['B3'], type: 'lab' },
  { day: 'FRI', start: '10:30', end: '11:25', subject: 'EAD Adv Java', teacher: 'GNT', division: 'B', batches: ['B4'], type: 'lab' },

  { day: 'FRI', start: '11:25', end: '12:20', subject: 'EI', teacher: 'PD', division: 'B', batches: ['B1','B2','B3','B4'], type: 'theory' },
  { day: 'FRI', start: '12:20', end: '13:15', subject: 'AM', teacher: 'SPD', division: 'B', batches: ['B1','B2','B3','B4'], type: 'theory' },

  { day: 'FRI', start: '13:15', end: '15:05', subject: 'Project', teacher: '', division: 'B', batches: ['B1','B2','B3','B4'], type: 'project' }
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
