import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Subject, tap } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class MediaService {
  private apiUrl = '/api/media';
  
  private _refreshNeeded$ = new Subject<void>();

  get refreshNeeded$() {
    return this._refreshNeeded$;
  }

  constructor(private http: HttpClient) {}

  getMedias() {
    return this.http.get<any[]>(this.apiUrl);
  }

  saveMedia(media: any) {
    return this.http.post(this.apiUrl, media).pipe(
      tap(() => {
        // 2. Tocamos el timbre después de guardar con éxito
        this._refreshNeeded$.next();
      })
    );
  }
}