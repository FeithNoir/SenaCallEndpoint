import { Component, input, output } from '@angular/core';
import { User } from '../../core/interfaces/user.interface';

@Component({
  selector: 'app-user-modal',
  imports: [],
  templateUrl: './user-modal.component.html',
  styleUrl: './user-modal.component.css'
})
export class UserModalComponent {
  user  = input<User | null>(null);
  close = output<void>();
}
