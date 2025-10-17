import { http, HttpResponse, delay } from 'msw';
import storeData from '../../store.json';
import type { StoreList } from '../types/store.types';

export const handlers = [
  // GET запрос для получения списка магазинов
  http.get('/api/stores', async () => {
    // Задержка 1 секунда перед ответом
    await delay(1000);
    
    return HttpResponse.json(storeData as StoreList, {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }),

  // GET запрос для получения конкретного магазина по projectStoreId
  http.get('/api/stores/:projectStoreId', async ({ params }) => {
    await delay(1000);
    
    const projectStoreId = parseInt(params['projectStoreId'] as string);
    const store = storeData.find(s => s.projectStoreId === projectStoreId);
    
    if (!store) {
      return HttpResponse.json(
        { error: 'Store not found' },
        { status: 404 }
      );
    }
    
    return HttpResponse.json(store, {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }),

  // GET запрос для получения магазинов по региону
  http.get('/api/stores/region/:region', async ({ params }) => {
    await delay(1000);
    
    const region = params['region'] as string;
    if (!region) {
      return HttpResponse.json(
        { error: 'Region parameter is required' },
        { status: 400 }
      );
    }
    
    const storesInRegion = storeData.filter(s => 
      s.region.toLowerCase().includes(region.toLowerCase())
    );
    
    return HttpResponse.json(storesInRegion, {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }),
];