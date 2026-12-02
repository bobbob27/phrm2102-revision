'use strict';

const courseCatalog = {
  phrm2102: {
    code: 'PHRM2102',
    name: 'Pharmacy Practice and Medicines Management 2B',
    profile: 'https://course-profiles.uq.edu.au/course-profiles/PHRM2102-60343-7660',
    areas: revisionAreas,
  },
  phrm3101: {
    ...phrm3101Data,
    code: 'PHRM3101',
    name: 'Pharmacy Practice and Medicines Management 3A',
    profile: 'https://course-profiles.uq.edu.au/course-profiles/PHRM3101-20151-7620',
  },
};
const requestedCourse = new URLSearchParams(location.search).get('course');
const hasRequestedCourse = Object.hasOwn(courseCatalog, requestedCourse);
const activeCourseId = hasRequestedCourse ? requestedCourse : 'phrm2102';
const activeCourse = courseCatalog[activeCourseId];
const activeClassNotes = { ...classNotes, ...activeCourse.classNotes };
const activeMedicineNotes = {
  ...medicineNotes,
  ...Object.fromEntries(Object.entries(activeCourse.medicineNotes || {}).map(([name, notes]) =>
    [name, { ...medicineNotes[name], ...notes }])),
};
const activeMedicineReferences = { ...medicineReferences, ...activeCourse.medicineReferences };
const activeAreaReferences = { ...areaReferences, ...activeCourse.areaReferences };

function courseProcessNotes() {
  const shared = window.PHRM_PROCESS_NOTES || [];
  if (activeCourseId === 'phrm2102') return shared;

  const classes = new Set(activeCourse.areas.flatMap((area) => area.groups.map(([name]) => name)));
  const processes = new Map([...shared, ...activeCourse.processes].map((process) => [process.id, process]));
  return [...processes.values()].flatMap((process) => {
    const contexts = Object.fromEntries(Object.entries(process.contexts).filter(([name]) => classes.has(name)));
    return Object.keys(contexts).length || activeCourse.processes.some((entry) => entry.id === process.id)
      ? [{ ...process, contexts }] : [];
  });
}
