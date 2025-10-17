export interface Merchant {
  id: number;
  login: string;
  fullName: string;
}

export interface Supervisor {
  id: number;
  login: string;
  fullName: string;
}

export interface Store {
  storeId: number;
  storeCode: string;
  storeActive: boolean;
  projectStoreId: number;
  projectStoreCode: string;
  projectStoreName: string;
  projectStoreActive: boolean;
  chainName: string;
  chainBanner: string;
  fullAddress: string;
  region: string;
  merchs: Merchant[];
  supervisors: Supervisor[];
  roleMobileCount: number;
  visitTime: number;
  routeVisitPeriodRule: string | null;
  isImportantStore: boolean;
  projectStoreExternalCodeLike: string;
  projectSaleChannelLike: string;
  trBranchLike: string;
  projectBranchLike: string;
  city: string;
  street: string;
  projectName: string;
  projectId: number;
}

export type StoreList = Store[];
