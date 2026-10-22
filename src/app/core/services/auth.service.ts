import { Service } from '@angular/core';

@Service()
export class AuthService {
    
  private readonly tokenKey = 'access_token';

  public getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  public isAuthenticated(): boolean {
    return !!this.getToken();
  }

  public getUserRole(): string | null {
    return localStorage.getItem('user_role');
  }

  public logout(): void {
    localStorage.removeItem(this.tokenKey);
    localStorage.removeItem('user_role');
  }
}
