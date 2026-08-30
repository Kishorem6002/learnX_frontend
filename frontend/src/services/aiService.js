import { request } from './api';

export async function generateLearningPathway(payload) {
  return request('/ai/generate-pathway', { method: 'POST', body: JSON.stringify(payload) });
}

export async function getGoalSuggestions(skills) {
  return request('/ai/goal-suggestions', { method: 'POST', body: JSON.stringify({ skills }) });
}
