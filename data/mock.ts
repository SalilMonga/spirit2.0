export const roles = [
  'Engineering',
  'Legal',
  'Marketing',
  'Operations',
  'Finance',
  'Aviation/Ops',
  'Investor',
] as const;

export type Role = (typeof roles)[number];

export type Contributor = {
  id: number;
  name: string;
  role: Role;
  points: number;
  claimed: number;
  completed: number;
  founder: boolean;
};

export const contributors: Contributor[] = [
  { id: 1, name: 'Ava Chen', role: 'Engineering', points: 230, claimed: 5, completed: 4, founder: true },
  { id: 2, name: 'Marcus Bell', role: 'Operations', points: 180, claimed: 4, completed: 3, founder: true },
  { id: 3, name: 'Priya Singh', role: 'Legal', points: 160, claimed: 3, completed: 3, founder: false },
  { id: 4, name: 'Diego Morales', role: 'Marketing', points: 145, claimed: 4, completed: 2, founder: false },
];

export type TaskColumn = 'Urgent' | 'Strategy' | 'Build' | 'Marketing' | 'Done';

export type Task = {
  id: number;
  title: string;
  column: TaskColumn;
  role: Role;
  difficulty: 'Low' | 'Medium' | 'High';
  claimedBy?: string;
};

export const initialTasks: Task[] = [
  { id: 101, title: 'FAA pathway research summary', column: 'Urgent', role: 'Legal', difficulty: 'High' },
  { id: 102, title: 'Waitlist landing copy revamp', column: 'Marketing', role: 'Marketing', difficulty: 'Medium' },
  { id: 103, title: 'MVP dashboard wireframes', column: 'Build', role: 'Engineering', difficulty: 'Medium' },
  { id: 104, title: 'Investor narrative one-pager', column: 'Strategy', role: 'Investor', difficulty: 'High' },
  { id: 105, title: 'Crew operations SOP draft', column: 'Done', role: 'Aviation/Ops', difficulty: 'High', claimedBy: 'Marcus Bell' },
];
