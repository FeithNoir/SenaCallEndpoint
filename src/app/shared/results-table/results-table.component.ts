import { Component, input } from '@angular/core';
import { User } from '../../core/interfaces/user.interface';

@Component({
  selector: 'app-results-table',
  imports: [],
  templateUrl: './results-table.component.html',
  styleUrl: './results-table.component.css'
})
export class ResultsTableComponent {
  users  = input<User[]>([]);
  loading = input<boolean>(false);
}
