import { Component, Output, EventEmitter, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { User } from '../../../models/user';

@Component({
  selector: 'app-owner-header',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './owner-header.component.html'
})
export class OwnerHeaderComponent {

  @Input() assignees: User[] = [];

  @Output() filtersChanged = new EventEmitter<any>();

  searchText = '';
  selectedAssignee = '';
  selectedPriority = '';

  emitFilters() {
    this.filtersChanged.emit({
      searchText: this.searchText,
      assignee: this.selectedAssignee,
      priority: this.selectedPriority
    });
  }

}