import { request } from './api';

export async function uploadResume(formData) {
  return request('/resume/upload', { method: 'POST', body: formData, headers: {} });
}

export async function extractResumeSkills(resumeId) {
  return request(`/resume/${resumeId}/skills`);
}
