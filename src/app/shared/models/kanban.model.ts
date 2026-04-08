export type ColumnStatus = 'todo' | 'in-progress' | 'done';
export type Priority = 'low' | 'medium' | 'high';

export interface Task {
  id: string;
  title: string;
  description: string;
  priority: Priority;
  status: ColumnStatus;
}

export const COLUMN_CONFIG: Record<ColumnStatus, { name: string; order: number }> = {
  'todo':        { name: 'To Do',       order: 0 },
  'in-progress': { name: 'In Progress', order: 1 },
  'done':        { name: 'Done',        order: 2 },
};

export const PRIORITY_COLORS: Record<Priority, { bg: string; text: string }> = {
  'low':    { bg: 'bg-success-100 dark:bg-success-500/20', text: 'text-success-600 dark:text-success-400' },
  'medium': { bg: 'bg-orange-100 dark:bg-orange-500/20',   text: 'text-orange-600 dark:text-orange-400' },
  'high':   { bg: 'bg-error-100 dark:bg-error-500/20',     text: 'text-error-600 dark:text-error-400' },
};

export const INITIAL_TASKS: Task[] = [
  { id: '1', title: 'Research competitors',  description: 'Analyze top 5 competitor dashboards', priority: 'high',   status: 'todo' },
  { id: '2', title: 'Design wireframes',     description: 'Create low-fidelity wireframes',      priority: 'medium', status: 'todo' },
  { id: '3', title: 'Set up CI/CD pipeline', description: 'Configure GitHub Actions workflow',    priority: 'high',   status: 'in-progress' },
  { id: '4', title: 'Write unit tests',      description: 'Cover core service methods',           priority: 'medium', status: 'in-progress' },
  { id: '5', title: 'Deploy staging build',  description: 'Push to staging environment',          priority: 'low',    status: 'done' },
  { id: '6', title: 'Update documentation',  description: 'Refresh README and API docs',          priority: 'low',    status: 'done' },
];
