import { vpsAdapter } from './vpsAdapter';
import type { PersistenceAdapter } from '@/types/site';

export const activeAdapter: PersistenceAdapter = vpsAdapter;
