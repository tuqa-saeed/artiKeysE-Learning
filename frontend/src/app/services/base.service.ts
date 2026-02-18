import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
//import { environment } from '../../environments/environment';

export abstract class BaseService<T> {
    public apiUrl = 'http://127.0.0.1:8000/api';//move to env.ts

  protected baseUrl = `${this.apiUrl}/v1`;

  constructor(protected http: HttpClient, protected endpoint: string) {}

  getAll(page: number = 1): Observable<any> {
    const params = new HttpParams().set('page', page.toString());
    return this.http.get<any>(`${this.baseUrl}/${this.endpoint}`, { params });
  }

  getById(id: number): Observable<T> {
    return this.http.get<T>(`${this.baseUrl}/${this.endpoint}/${id}`);
  }

  create(data: any): Observable<T> {
    const payload = this.prepareData(data);
    return this.http.post<T>(`${this.baseUrl}/${this.endpoint}`, payload);
  }


  update(id: number, data: any): Observable<T> {

  const payload = this.prepareData(data);

  
  if (payload instanceof FormData) {
    payload.append('_method', 'PUT');
    return this.http.post<T>(
      `${this.baseUrl}/${this.endpoint}/${id}`,
      payload
    );
  }

 
  return this.http.put<T>(
    `${this.baseUrl}/${this.endpoint}/${id}`,
    payload
  );
}

  delete(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${this.endpoint}/${id}`);
  }

  /* private prepareData(data: any): FormData | any {
    const hasFile = Object.values(data).some(val => val instanceof File);
    if (!hasFile) return data;

    const formData = new FormData();
    Object.keys(data).forEach(key => {
      if (data[key] !== null && data[key] !== undefined) {
        formData.append(key, data[key]);
      }
    });
    return formData;
  } */
 private prepareData(data: any): FormData | any {
  const hasFile = Object.values(data).some(val => val instanceof File);
  if (!hasFile) return data; 

  const formData = new FormData();
  Object.keys(data).forEach(key => {
    const value = data[key];

    if (value !== null && value !== undefined) {
      if (typeof value === 'boolean') {
       
        formData.append(key, value ? '1' : '0');
      } else if (typeof value === 'number') {
        
        formData.append(key, value.toString());
      } else {
        formData.append(key, value);
      }
    }
  });

  return formData;
}
}