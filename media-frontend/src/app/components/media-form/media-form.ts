import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MediaService } from '../../services/media.service';

@Component({
  selector: 'app-media-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './media-form.html', // Vinculación al archivo HTML
  styleUrl: './media-form.css'
})
export class MediaFormComponent {
  nuevoMedio = { title: '', type: '' };

  constructor(private mediaService: MediaService) {}

  enviarDatos() {
    this.mediaService.saveMedia(this.nuevoMedio).subscribe({
      next: (res) => {
        alert('¡Guardado exitosamente!');
        this.nuevoMedio = { title: '', type: '' }; // Limpiar formulario
        // Opcional: Podrías usar un EventEmitter para avisar a la lista que se actualice
      },
      error: (err) => alert('Error al guardar')
    });
  }
}