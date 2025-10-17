import {Component, inject, OnInit} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {StoreService} from '../../services/store.service';
import {DxButtonModule, DxDataGridModule, DxSwitchModule, DxTextBoxModule} from 'devextreme-angular';
import type {Store} from '../../../types/store.types';

@Component({
  selector: 'app-store-detail',
  standalone: true,
  imports: [DxButtonModule, DxDataGridModule, DxSwitchModule, DxTextBoxModule],
  templateUrl: './store-detail.component.html',
  styleUrl: './store-detail.component.scss'
})
export class StoreDetailComponent implements OnInit {
  private readonly storeService = inject(StoreService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  store: Store | null = null;
  loading = false;
  error: string | null = null;
  employeesDataSource: Array<{
    active: boolean;
    code: string;
    employee: string;
  }> = [];
  visitsDataSource: Array<{
    visitType: string;
    visitCount: string;
    recommendedTime: number;
    minTime: number;
  }> = [];
  scheduleDays = [
    { day: 'Пн', active: true },
    { day: 'Вт', active: true },
    { day: 'Ср', active: true },
    { day: 'Чт', active: true },
    { day: 'Пт', active: true },
    { day: 'Сб', active: true },
    { day: 'Вс', active: false }
  ];

  ngOnInit() {
    this.route.params.subscribe(params => {
      const projectStoreId = +params['id'];
      if (projectStoreId) {
        this.loadStore(projectStoreId);
      }
    });
  }

  loadStore(projectStoreId: number) {
    this.loading = true;
    this.error = null;

    this.storeService.getStoreById(projectStoreId).subscribe({
      next: (store) => {
        this.store = store;
        this.employeesDataSource = this.getEmployeesDataSource();
        this.visitsDataSource = this.getVisitsDataSource();
        this.loading = false;
      },
      error: (error) => {
        this.error = 'Ошибка загрузки данных магазина';
        this.loading = false;
      }
    });
  }

  goBack() {
    this.router.navigate(['/']);
  }

  getProjectCount(): number {
    if (!this.store) return 0;
    return 1;
  }

  getCoordinates(): string {
    if (!this.store) return 'Не указаны';
    return '11.11111, 22.22222';
  }

  getVisitsDataSource() {
    return [
      {
        visitType: 'Основной визит',
        visitCount: this.store ? `${this.store.projectName} 2 раза в неделю` : 'MARS 2 раза в неделю',
        recommendedTime: 38,
        minTime: 38
      },
      {
        visitType: 'Общий план по магазину',
        visitCount: '',
        recommendedTime: 304,
        minTime: 304
      },
      {
        visitType: 'Общий план по магазину без переезда',
        visitCount: '',
        recommendedTime: 304,
        minTime: 304
      },
      {
        visitType: 'Итого распределено',
        visitCount: '',
        recommendedTime: 108,
        minTime: 108
      }
    ];
  }

  getEmployeesDataSource() {
    if (!this.store) {
      return [];
    }

    const employees: Array<{
      active: boolean;
      code: string;
      employee: string;
    }> = [];

    this.store.merchs.forEach((merch, index) => {
      employees.push({
        active: true,
        code: `${this.store?.projectStoreCode}_${index + 1}`,
        employee: merch.fullName
      });
    });

    this.store.supervisors.forEach((supervisor, index) => {
      employees.push({
        active: true,
        code: `${this.store?.projectStoreCode}_SV_${index + 1}`,
        employee: supervisor.fullName
      });
    });

    return employees;
  }

  editEmployees() {
    console.log('Редактирование сотрудников');
  }

  editVisit(visitData: { visitType: string; visitCount: string; recommendedTime: number; minTime: number }) {
    console.log('Редактирование визита:', visitData);
  }

  toggleScheduleDay(day: { day: string; active: boolean }) {
    day.active = !day.active;
    console.log('График изменен');
  }

  editSchedule() {
    console.log('Редактирование графика работы');
  }
}
