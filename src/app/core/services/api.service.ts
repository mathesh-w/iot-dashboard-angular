import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { catchError, concat, debounce, debounceTime, distinctUntilChanged, finalize, forkJoin, merge, Observable, retry, switchMap, throwError } from 'rxjs';
import { LoggerService } from './logger.service';

type Method = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
type GroupApiMethod = 'ALL' | 'ONEBYONE' | 'INDEPENDENT';
type ApiParams = Record<string, string | number | boolean>;

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = environment.apiUrl;
  private readonly logger = inject(LoggerService);


  public commonApi<T>(
    method: Method = 'GET', endpoint: string,
     body: unknown = null, params: ApiParams = {},
  ): Observable<T> {

    let httpParams = new HttpParams({
      fromObject: Object.fromEntries(
        Object.entries(params).map(([key, value]) => [key, String(value)]),
      )
    });

    return this.http.request<T>(method,`${this.baseUrl}${endpoint}`, {
      body, params: method === 'POST' ? httpParams : undefined
    }).pipe(
      retry(1),

      catchError(err => {
        this.logger.error('API Error: ', err)

        return throwError(() => err)

      }),

      finalize(() => {
        this.logger.log('API Call Completed')
      })

    )
  }

  public searchApi (endpoint: string, searchTerm: Observable<string>, wait: number = 200) {

    return searchTerm.pipe(
      debounceTime(wait),

      distinctUntilChanged(),

      switchMap(term => {
        return this.commonApi('GET', endpoint, null, {search: term.trim()})
      })
    )

  }

  public groupApi<T>(apis: Record<string, Observable<T>>, callMethod: GroupApiMethod): Observable<unknown> {

    const requests = Object.values(apis);
    switch (callMethod) {
      case 'ALL':
        return forkJoin(apis)
        break;
      
      case 'INDEPENDENT':
        return merge(...requests) 
        break;
        
      case 'ONEBYONE': 
        return concat(...requests)
        break;  
    
      default:
        throw new Error(`Unknown GroupApiMethod: ${callMethod}`)
        break;
    }

  }

}
