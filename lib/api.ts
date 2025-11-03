import { Project, Skill, Certification } from '@/types';

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL;
const TIMEOUT_MS = 10000; // 10 seconds timeout

// Helper function to add timeout to fetch requests
async function fetchWithTimeout(url: string, timeout = TIMEOUT_MS): Promise<Response> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeout);
  
  try {
    const response = await fetch(url, { 
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
      },
    });
    clearTimeout(timeoutId);
    return response;
  } catch (error) {
    clearTimeout(timeoutId);
    if (error instanceof Error && error.name === 'AbortError') {
      throw new Error('Request timeout - API is taking too long to respond');
    }
    throw error;
  }
}

export const api = {
  async getProjects(): Promise<Project[]> {
    try {
      const response = await fetchWithTimeout(`${API_BASE}/projects`);
      if (!response.ok) {
        throw new Error(`Failed to fetch projects: ${response.status} ${response.statusText}`);
      }
      const result = await response.json();
      
      // Handle both response formats: { data: [...] } or [...]
      if (result.data && Array.isArray(result.data)) {
        return result.data;
      }
      return Array.isArray(result) ? result : [];
    } catch (error) {
      console.error('Error fetching projects:', error);
      return [];
    }
  },

  async getSkills(): Promise<Skill[]> {
    try {
      const response = await fetchWithTimeout(`${API_BASE}/skills`);
      if (!response.ok) {
        throw new Error(`Failed to fetch skills: ${response.status} ${response.statusText}`);
      }
      const result = await response.json();
      
      // Handle both response formats: { data: [...] } or [...]
      if (result.data && Array.isArray(result.data)) {
        return result.data;
      }
      return Array.isArray(result) ? result : [];
    } catch (error) {
      console.error('Error fetching skills:', error);
      return [];
    }
  },

  async getCertifications(): Promise<Certification[]> {
    try {
      const response = await fetchWithTimeout(`${API_BASE}/certifications`);
      if (!response.ok) {
        throw new Error(`Failed to fetch certifications: ${response.status} ${response.statusText}`);
      }
      const result = await response.json();
      
      // Handle both response formats: { data: [...] } or [...]
      if (result.data && Array.isArray(result.data)) {
        return result.data;
      }
      return Array.isArray(result) ? result : [];
    } catch (error) {
      console.error('Error fetching certifications:', error);
      return [];
    }
  },
};
