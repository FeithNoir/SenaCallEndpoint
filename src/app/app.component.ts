import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './shared/header/header.component';
import { SidebarComponent } from './shared/sidebar/sidebar.component';
import { ResultsTableComponent } from './shared/results-table/results-table.component';
import { UserModalComponent } from './shared/user-modal/user-modal.component';
import { User } from './core/interfaces/user.interface';
import { ApiService } from './core/services/api.service';
import { ApiResponse } from './core/interfaces/api-response.interface';

@Component({
  selector: 'app-root',
  imports: [HeaderComponent, SidebarComponent, ResultsTableComponent, UserModalComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'SenaCallEndpoint';

  private api = inject(ApiService);

  users        = signal<User[]>([]);
  selectedUser = signal<User | null>(null);
  loading      = signal(false);

  ngOnInit() {
    this.loadPublicUsers();
  }

  loadPublicUsers() {
    this.fetchAndRender(() => this.api.getPublicUsers());
  }

  searchPublicUser(id: string) {
    this.loading.set(true);
    this.api.getPublicUserById(id).subscribe({
      next: (user) => {
        this.loading.set(false);
        this.selectedUser.set(user);
      },
      error: (err) => {
        this.loading.set(false);
        alert(`Error: ${err.message}`);
      }
    });
  }

  loadProtectedUsers() {
    this.fetchAndRender(() => this.api.getProtectedUsers());
  }

  searchProtectedUser(id: string) {
    this.loading.set(true);
    this.api.getProtectedUserById(id).subscribe({
      next: (user) => {
        console.log(user);
        
        this.loading.set(false);
        this.selectedUser.set(user);
      },
      error: (err) => {
        this.loading.set(false);
        alert(`Error: ${err.message}`);
      }
    });
  }

  closeModal() {
    this.selectedUser.set(null);
  }

  private fetchAndRender(apiCall: () => any) {
    this.loading.set(true);
    this.users.set([]);
    apiCall().subscribe({
      next: (data: ApiResponse) => {
        this.users.set(data.data);
        this.loading.set(false);
      },
      error: (err: Error) => {
        alert(`Error: ${err.message}`);
        this.loading.set(false);
      }
    });
  }
}
