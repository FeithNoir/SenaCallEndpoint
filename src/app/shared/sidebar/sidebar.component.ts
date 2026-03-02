import { Component, output, signal } from '@angular/core';

@Component({
  selector: 'app-sidebar',
  imports: [],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css'
})
export class SidebarComponent {
  // Outputs con la nueva API de Angular 17+
  listPublicUsers   = output<void>();
  searchPublicUser  = output<string>();
  listProtectedUsers  = output<void>();
  searchProtectedUser = output<string>();

  publicId    = signal('');
  protectedId = signal('');

  onSearchPublic() {
    if (!this.publicId()) {
      alert('Por favor, ingrese un ID.');
      return;
    }
    this.searchPublicUser.emit(this.publicId());
  }

  onSearchProtected() {
    if (!this.protectedId()) {
      alert('Por favor, ingrese un ID.');
      return;
    }
    this.searchProtectedUser.emit(this.protectedId());
  }
}
