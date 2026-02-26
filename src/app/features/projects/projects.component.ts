import { Component, signal, computed } from '@angular/core';

export type FilterKey = 'all' | 'active' | 'completed' | 'on-hold';
export type ProjectStatus = 'active' | 'completed' | 'on-hold';

export interface Project {
  id: number;
  name: string;
  description: string;
  status: ProjectStatus;
  progress: number;
  dueDate: string;
  members: number;
  tags: string[];
}

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.css',
  host: { class: 'page-host' }
})
export class ProjectsComponent {
  activeFilter = signal<FilterKey>('all');

  filters = [
    { key: 'all' as FilterKey, label: 'All' },
    { key: 'active' as FilterKey, label: 'Active' },
    { key: 'completed' as FilterKey, label: 'Completed' },
    { key: 'on-hold' as FilterKey, label: 'On Hold' },
  ];

  projects: Project[] = [
    {
      id: 1,
      name: 'Website Redesign',
      description: 'Full redesign of the corporate website with new branding and improved UX.',
      status: 'active',
      progress: 68,
      dueDate: 'Mar 15, 2025',
      members: 4,
      tags: ['Design', 'Frontend'],
    },
    {
      id: 2,
      name: 'Mobile App v2',
      description: 'Second version of the mobile application with new features and bug fixes.',
      status: 'active',
      progress: 45,
      dueDate: 'Apr 1, 2025',
      members: 6,
      tags: ['Mobile', 'React Native'],
    },
    {
      id: 3,
      name: 'API Integration',
      description: 'Integration with third-party payment and analytics APIs.',
      status: 'completed',
      progress: 100,
      dueDate: 'Feb 1, 2025',
      members: 3,
      tags: ['Backend', 'API'],
    },
    {
      id: 4,
      name: 'Marketing Campaign',
      description: 'Q1 digital marketing campaign across social media and email.',
      status: 'on-hold',
      progress: 30,
      dueDate: 'Mar 30, 2025',
      members: 2,
      tags: ['Marketing'],
    },
    {
      id: 5,
      name: 'Data Dashboard',
      description: 'Internal analytics dashboard for tracking KPIs and business metrics.',
      status: 'active',
      progress: 55,
      dueDate: 'Apr 20, 2025',
      members: 5,
      tags: ['Analytics', 'Frontend'],
    },
    {
      id: 6,
      name: 'Legacy Migration',
      description: 'Migration of legacy PHP system to modern Node.js microservices.',
      status: 'completed',
      progress: 100,
      dueDate: 'Jan 20, 2025',
      members: 4,
      tags: ['Backend', 'DevOps'],
    },
  ];

  filteredProjects = computed(() => {
    const f = this.activeFilter();
    return f === 'all'
      ? this.projects
      : this.projects.filter((p) => p.status === f);
  });

  allCount = computed(() => this.projects.length);
  activeCount = computed(() => this.projects.filter((p) => p.status === 'active').length);
  completedCount = computed(() => this.projects.filter((p) => p.status === 'completed').length);
  onHoldCount = computed(() => this.projects.filter((p) => p.status === 'on-hold').length);

  setFilter(filter: FilterKey): void {
    this.activeFilter.set(filter);
  }

  getStatusLabel(status: ProjectStatus): string {
    const labels: Record<ProjectStatus, string> = {
      active: 'Active',
      completed: 'Completed',
      'on-hold': 'On Hold',
    };
    return labels[status];
  }
}