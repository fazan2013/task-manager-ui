import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private username = 'admin';
  private password = 'password123';

  constructor() {}

  getAuthHeader(): string {
    return btoa(`${this.username}:${this.password}`);
  }
}
