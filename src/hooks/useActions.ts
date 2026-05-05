import { useState, useCallback } from 'react';
import type { CandidateActions, CandidateAction, CandidateStatus } from '../types';

const STORAGE_KEY = 'talentflow_actions';

function loadActions(): CandidateActions {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch { return {}; }
}

function saveActions(actions: CandidateActions) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(actions));
}

export function useActions() {
  const [actions, setActions] = useState<CandidateActions>(loadActions);

  const getAction = useCallback((id: string): CandidateAction => {
    return actions[id] ?? { shortlisted: false, rejected: false };
  }, [actions]);

  const toggleShortlist = useCallback((id: string) => {
    setActions(prev => {
      const current = prev[id] ?? { shortlisted: false, rejected: false };
      const updated = { ...prev, [id]: { ...current, shortlisted: !current.shortlisted, rejected: false } };
      saveActions(updated);
      return updated;
    });
  }, []);

  const toggleReject = useCallback((id: string) => {
    setActions(prev => {
      const current = prev[id] ?? { shortlisted: false, rejected: false };
      const updated = { ...prev, [id]: { ...current, rejected: !current.rejected, shortlisted: false } };
      saveActions(updated);
      return updated;
    });
  }, []);

  const updateStatus = useCallback((id: string, status: CandidateStatus) => {
    setActions(prev => {
      const current = prev[id] ?? { shortlisted: false, rejected: false };
      const updated = { ...prev, [id]: { ...current, status } };
      saveActions(updated);
      return updated;
    });
  }, []);

  return { getAction, toggleShortlist, toggleReject, updateStatus, actions };
}
