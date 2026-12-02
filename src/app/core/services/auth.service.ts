import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { API_ENDPOINTS } from '../api/api-endpoints';

export interface Credentials {
  email: string;
  password: string;
}

export interface LoginResponse {
  status: boolean;
  message: string;
  data?: {
    email: string;
    token: string;
  }
};

@Service()
export class AuthService {

  private readonly tokenKey = 'access_token';
  private readonly url = API_ENDPOINTS['user'];

  private http = inject(ApiService);

  public getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  public isAuthenticated(): boolean {
    return !!this.getToken();
  }

  public getUserRole(): string | null {
    return localStorage.getItem('user_role');
  }

  // public logout(): void {
  //   localStorage.removeItem(this.tokenKey);
  //   localStorage.removeItem('user_role');
  // }

  public login(credentials: Credentials): Observable<LoginResponse> {
    return this.http.commonApi<LoginResponse>('POST', this.url.login, credentials);
  }

  public logout(credentials: Partial<Credentials>): Observable<LoginResponse> {
    return this.http.commonApi<LoginResponse>('POST', this.url.logout, credentials)
  }


}
