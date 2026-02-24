import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MediaService } from '../../services/media.service';

@Component({
  selector: 'app-media-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './media-list.html', // Vinculación al archivo HTML
  styleUrl: './media-list.css'
})
export class MediaListComponent implements OnInit {
  mediaItems: any[] = [];

  constructor(private mediaService: MediaService) { }

  ngOnInit(): void {
    // Cargar datos al inicio
    this.cargarDatos();

    // 3. Quedarse escuchando: cuando el servicio avise, recargamos la lista
    this.mediaService.refreshNeeded$.subscribe(() => {
      this.cargarDatos();
    });
  }

  cargarDatos() {
    this.mediaService.getMedias().subscribe(data => this.mediaItems = data);
  }
}