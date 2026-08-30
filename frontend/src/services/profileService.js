import { request } from './api';

export async function getProfile() {
  return request('/profile');
}

export async function updateProfile(profileData) {
  return request('/profile', { method: 'PUT', body: JSON.stringify(profileData) });
}
