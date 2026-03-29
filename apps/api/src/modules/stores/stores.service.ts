export interface StoreConfig {
  key: string;
  enabled: boolean;
  priority: number;
}

export async function listStores(): Promise<StoreConfig[]> {
  return [
    { key: "amazon", enabled: true, priority: 1 },
    { key: "noon", enabled: true, priority: 2 },
    { key: "aliexpress", enabled: true, priority: 3 }
  ];
}
