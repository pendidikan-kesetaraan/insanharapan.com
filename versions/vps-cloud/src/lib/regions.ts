import {
  FALLBACK_DISTRICTS,
  FALLBACK_PROVINCES,
  FALLBACK_REGENCIES,
  FALLBACK_VILLAGES,
  type RegionOption,
} from '@/data/regionsFallback';

const API_BASE = 'https://www.emsifa.com/api-wilayah-indonesia/api';
const cache = new Map<string, RegionOption[]>();

async function fetchJsonWithTimeout(url: string, timeoutMs = 4500): Promise<RegionOption[] | null> {
  if (cache.has(url)) return cache.get(url)!;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) return null;
    const raw = (await res.json()) as Array<{ id: string | number; name: string }>;
    if (!Array.isArray(raw) || raw.length === 0) return null;
    const normalized = raw
      .map((item) => ({ id: String(item.id), name: String(item.name).toUpperCase() }))
      .sort((a, b) => a.name.localeCompare(b.name));
    cache.set(url, normalized);
    return normalized;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export async function getProvinces(): Promise<RegionOption[]> {
  const live = await fetchJsonWithTimeout(`${API_BASE}/provinces.json`);
  return live && live.length > 0 ? live : FALLBACK_PROVINCES;
}

export async function getRegencies(provinceId: string): Promise<RegionOption[]> {
  if (!provinceId) return [];
  const live = await fetchJsonWithTimeout(`${API_BASE}/regencies/${provinceId}.json`);
  if (live && live.length > 0) return live;
  if (FALLBACK_REGENCIES[provinceId]) return FALLBACK_REGENCIES[provinceId];
  const prov = FALLBACK_PROVINCES.find((p) => p.id === provinceId);
  const label = prov ? prov.name : 'WILAYAH';
  return [
    { id: `${provinceId}01`, name: `KABUPATEN ${label} PUSAT` },
    { id: `${provinceId}71`, name: `KOTA ${label}` },
  ];
}

export async function getDistricts(regencyId: string): Promise<RegionOption[]> {
  if (!regencyId) return [];
  const live = await fetchJsonWithTimeout(`${API_BASE}/districts/${regencyId}.json`);
  if (live && live.length > 0) return live;
  if (FALLBACK_DISTRICTS[regencyId]) return FALLBACK_DISTRICTS[regencyId];
  return [
    { id: `${regencyId}010`, name: 'KECAMATAN PUSAT' },
    { id: `${regencyId}020`, name: 'KECAMATAN UTARA' },
    { id: `${regencyId}030`, name: 'KECAMATAN SELATAN' },
    { id: `${regencyId}040`, name: 'KECAMATAN TIMUR' },
    { id: `${regencyId}050`, name: 'KECAMATAN BARAT' },
  ];
}

export async function getVillages(districtId: string): Promise<RegionOption[]> {
  if (!districtId) return [];
  const live = await fetchJsonWithTimeout(`${API_BASE}/villages/${districtId}.json`);
  if (live && live.length > 0) return live;
  if (FALLBACK_VILLAGES[districtId]) return FALLBACK_VILLAGES[districtId];
  return [
    { id: `${districtId}001`, name: 'KELURAHAN/DESA JAYA' },
    { id: `${districtId}002`, name: 'KELURAHAN/DESA BARU' },
    { id: `${districtId}003`, name: 'KELURAHAN/DESA MAKMUR' },
    { id: `${districtId}004`, name: 'KELURAHAN/DESA SEJAHTERA' },
  ];
}
