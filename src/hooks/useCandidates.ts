import { useState, useEffect } from 'react';
import type { Candidate } from '../types';
import { fetchCandidates, fetchCandidateById } from '../services/candidateService';

interface UseCandidatesResult {
  candidates: Candidate[];
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

export function useCandidates(): UseCandidatesResult {
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    fetchCandidates()
      .then(data => { if (!cancelled) { setCandidates(data); setLoading(false); } })
      .catch(() => { if (!cancelled) { setError('Failed to load candidates. Please try again.'); setLoading(false); } });
    return () => { cancelled = true; };
  }, [tick]);

  return { candidates, loading, error, refetch: () => setTick(t => t + 1) };
}

interface UseCandidateResult {
  candidate: Candidate | null;
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

export function useCandidate(id: string): UseCandidateResult {
  const [candidate, setCandidate] = useState<Candidate | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    fetchCandidateById(id)
      .then(data => {
        if (!cancelled) {
          if (!data) setError('Candidate not found.');
          else setCandidate(data);
          setLoading(false);
        }
      })
      .catch(() => { if (!cancelled) { setError('Failed to load candidate.'); setLoading(false); } });
    return () => { cancelled = true; };
  }, [id, tick]);

  return { candidate, loading, error, refetch: () => setTick(t => t + 1) };
}
