import { Component, inject, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IssueService } from '../../../services/issue.service';
import { Issue } from '../../../models/issue';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-kanban',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './kanban.component.html',
  styleUrls: ['./kanban.component.css']
}) export class KanbanComponent implements OnChanges {

  @Input() issues: Issue[] = [];
  @Input() assigneeMap: Map<string, string> = new Map();

  todo: Issue[] = [];
  dev: Issue[] = [];
  testing: Issue[] = [];
  done: Issue[] = [];

  ngOnChanges() {

    const data = this.issues ?? [];


    this.todo = data.filter(i => i.status === 'TO_DO');
    this.dev = data.filter(i => i.status === 'DEVELOPMENT');
    this.testing = data.filter(i => i.status === 'TESTING');
    this.done = data.filter(i => i.status === 'COMPLETED');

  }
getFirstName(name?: string): string {
  if (!name) return 'Unassigned';
  return name.split(' ')[0];
}

getInitials(name?: string): string {
  if (!name) return '?';

  const parts = name.trim().split(' ');

  if (parts.length === 1)
    return parts[0][0].toUpperCase();

  return (parts[0][0] + parts[1][0]).toUpperCase();
}


getAvatarColor(name?: string): string {
  if (!name) return '#6c757d';

  const colors = [
    '#374151',
    '#1f2937',
    '#0f766e',
    '#1e3a8a',
    '#7c2d12',
    '#581c87',
    '#78350f'
  ];

  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }

  return colors[Math.abs(hash) % colors.length];
}
}