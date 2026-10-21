import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { catchError, Observable, retry, switchMap } from 'rxjs';

type Method = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = environment.apiUrl;


  public commonApi<T>(
    endpoint: string, method: Method = 'GET', 
     body?: any = null, terms?: any = null,
  ): Observable {

    let httpParams = new HttpParams({
      fromObject: terms || {}
    });

    return this.http.request(method,`${this.baseUrl}${endpoint}`, {
      body, params: httpParams
    }).pipe(
      retry(1),

      catchError(err => {
        
      })
    )
  }
}
