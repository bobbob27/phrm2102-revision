import { readRevisionData } from './infra.mjs';

export const slug = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const sorted = (items) => items.sort((a, b) => a.label.localeCompare(b.label, 'en-AU'));

export function createStudyCatalog(site = readRevisionData()) {
  return Object.fromEntries(Object.entries(site.courses).map(([id, course]) => {
    const classes = new Set();
    const medicines = new Map();
    const topics = course.areas.map((area) => {
      const topicClasses = area.groups.map(([name, ...names]) => {
        classes.add(name);
        for (const label of names) {
          const id = slug(label);
          const item = medicines.get(id) || { id, label, classes: [] };
          if (!item.classes.includes(name)) item.classes.push(name);
          medicines.set(id, item);
        }
        return name;
      });
      return { id: area.id, label: area.title, focus: area.focus || '', classes: topicClasses };
    });
    const processes = site.processes.map((process) => ({
      id: process.id, label: process.name,
      classes: Object.keys(process.contexts).filter((name) => classes.has(name)),
    })).filter((process) => process.classes.length);
    return [id, { code: course.code, topics, medicine: sorted([...medicines.values()]), process: sorted(processes) }];
  }));
}

export function studySelection(catalog, courseId, topicId) {
  const course = Object.hasOwn(catalog, courseId) ? catalog[courseId] : undefined;
  const topic = course?.topics.find(({ id }) => id === topicId);
  if (!topic) throw new Error('Choose a topic from the selected course.');
  return { course, topic };
}
