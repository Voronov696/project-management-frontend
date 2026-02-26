import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface Project {
  name: string;
  updated: string;
  status: 'active' | 'completed' | 'on-hold';
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css',
  host: { class: 'page-host' }
})
export class DashboardComponent {
  recentProjects: Project[] = [
    { name: 'Website Redesign', updated: '2 hours ago', status: 'active' },
    { name: 'Mobile App v2', updated: '1 day ago', status: 'active' },
    { name: 'API Integration', updated: '3 days ago', status: 'completed' },
    { name: 'Marketing Campaign', updated: '5 days ago', status: 'on-hold' },
  ];
}
