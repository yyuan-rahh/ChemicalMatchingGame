import { IonicCompound, CovalentCompound, Difficulty } from '../types/game';

const API_BASE = '/api';

export async function fetchIonicCompounds(difficulty?: Difficulty): Promise<IonicCompound[]> {
  const url = difficulty 
    ? `${API_BASE}/compounds/ionic?difficulty=${difficulty}`
    : `${API_BASE}/compounds/ionic`;
  const response = await fetch(url);
  if (!response.ok) throw new Error('Failed to fetch ionic compounds');
  return response.json();
}

export async function fetchCovalentCompounds(difficulty?: Difficulty): Promise<CovalentCompound[]> {
  const url = difficulty
    ? `${API_BASE}/compounds/covalent?difficulty=${difficulty}`
    : `${API_BASE}/compounds/covalent`;
  const response = await fetch(url);
  if (!response.ok) throw new Error('Failed to fetch covalent compounds');
  return response.json();
}

