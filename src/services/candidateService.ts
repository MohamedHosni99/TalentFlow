import type { Candidate } from '../types';
import candidatesData from '../data/candidates.json';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

let cache: Candidate[] | null = null;

export async function fetchCandidates(): Promise<Candidate[]> {
  if (cache) return cache;
  await delay(800 + Math.random() * 400);
  cache = candidatesData as Candidate[];
  return cache;
}

export async function fetchCandidateById(id: string): Promise<Candidate | null> {
  await delay(400 + Math.random() * 200);
  const candidates = await fetchCandidates();
  return candidates.find(c => c.id === id) ?? null;
}

export function invalidateCache() {
  cache = null;
}
