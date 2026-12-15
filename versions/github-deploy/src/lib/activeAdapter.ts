import { githubAdapter } from './githubAdapter';
import type { PersistenceAdapter } from '@/types/site';

export const activeAdapter: PersistenceAdapter = githubAdapter;
