import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ApiService {
  base = 'https://localhost:7215/api';

  constructor(private http: HttpClient) { }

  login(data: any) {
    return this.http.post(`${this.base}/auth/login`, data);
  }

  getAppointments() {
    return this.http.get(`${this.base}/appointments`);
  }

  addAppointment(a: any) {
    return this.http.post(`${this.base}/appointments`, a);
  }
  updateAppointment(id: number, data: any) {

    return this.http.put(`${this.base}/appointments/${id}`, data);
  }

  deleteAppointment(id: number) {
    return this.http.delete(`${this.base}/appointments/${id}`);
  }

  getToday() {
    return this.http.get(`${this.base}/appointments/today`);
  }

  getNews() {
    return this.http.get(`${this.base}/news`);
  }
}
