export type TaskStatus = 'todo' | 'in-progress' | 'done';
export type TaskPriority = 'low' | 'medium' | 'high';

export interface KanbanTask {
  id: string;
  title: string;
  description: string;
  priority: TaskPriority;
  status: TaskStatus;
}

export const COLUMN_CONFIG: { status: TaskStatus; name: string }[] = [
  { status: 'todo', name: 'To Do' },
  { status: 'in-progress', name: 'In Progress' },
  { status: 'done', name: 'Done' },
];

export const INITIAL_TASKS: KanbanTask[] = [
  { id: '1', title: 'Research competitors', description: 'Analyze top 5 competitor dashboards', priority: 'high', status: 'todo' },
  { id: '2', title: 'Design wireframes', description: 'Create low-fidelity wireframes for new features', priority: 'medium', status: 'todo' },
  { id: '3', title: 'Setup CI pipeline', description: 'Configure GitHub Actions for automated builds', priority: 'high', status: 'in-progress' },
  { id: '4', title: 'Write unit tests', description: 'Add tests for shared components', priority: 'medium', status: 'in-progress' },
  { id: '5', title: 'Update README', description: 'Document new installation steps', priority: 'low', status: 'done' },
  { id: '6', title: 'Fix sidebar bug', description: 'Resolve hover state issue on mobile', priority: 'high', status: 'done' },
];
