import { Component, OnInit, inject } from '@angular/core';
import { Router } from '@angular/router';
import { DxDataGridModule } from 'devextreme-angular';
import type { RowClickEvent } from 'devextreme/ui/data_grid';

import { StoreService } from '../../services/store.service';
import type { Store } from '../../../types/store.types';

@Component({
  standalone: true,
  imports: [DxDataGridModule],
  templateUrl: './store-list.component.html',
})
export class StoreListComponent implements OnInit {
  private readonly storeService = inject(StoreService);
  private readonly router = inject(Router);

  stores: Store[] = [];
  loading = false;

  ngOnInit() {
    this.loadStores();
  }

  loadStores() {
    this.loading = true;
    this.storeService.getAllStores().subscribe({
      next: (stores) => {
        this.stores = stores;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }

  onRowClick(event: RowClickEvent<Store>) {
    const store = event.data;
    this.router.navigate(['/store', store.projectStoreId]);
  }
}
