import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MediaListComponent } from './components/media-list/media-list';
import { MediaFormComponent } from './components/media-form/media-form';

@Component({
  selector: 'app-root',
  standalone: true,
  // 1. Agregamos los componentes aquí para que Angular los pueda renderizar
  imports: [MediaListComponent, MediaFormComponent], 
  // 2. Verificamos que apunte a tu archivo app.html
  templateUrl: './app.html', 
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('media-frontend');
}
