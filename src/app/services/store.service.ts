import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import type { Store, StoreList } from '../../types/store.types';

@Injectable({
  providedIn: 'root'
})
export class StoreService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = '/api/stores';

  getAllStores(): Observable<StoreList> {
    return this.http.get<StoreList>(this.baseUrl);
  }

  getStoreById(projectStoreId: number): Observable<Store> {
    return this.http.get<Store>(`${this.baseUrl}/${projectStoreId}`);
  }
}
