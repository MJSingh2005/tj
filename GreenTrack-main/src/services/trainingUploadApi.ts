const DEFAULT_API = 'http://localhost:5000';

function getApiBase(): string {
  const url = import.meta.env.VITE_API_URL;
  return typeof url === 'string' && url.length > 0 ? url.replace(/\/$/, '') : DEFAULT_API;
}

export interface TrainingUploadResponse {
  success: boolean;
  videoUrl: string;
  title?: string;
  description?: string;
}

/**
 * POST /api/training/upload — multipart field "video", optional title & description.
 * Sends Bearer token if `greentrack_token` exists (backend JWT auth).
 */
export async function uploadTrainingVideoToServer(
  file: File,
  title: string,
  description: string
): Promise<TrainingUploadResponse> {
  const form = new FormData();
  form.append('video', file);
  form.append('title', title);
  form.append('description', description);

  const token = localStorage.getItem('greentrack_token');
  const headers: Record<string, string> = {};
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(`${getApiBase()}/api/training/upload`, {
    method: 'POST',
    body: form,
    headers,
  });

  const data = (await res.json().catch(() => ({}))) as { message?: string; videoUrl?: string; success?: boolean };

  if (!res.ok) {
    throw new Error(data.message || `Upload failed (${res.status})`);
  }

  if (!data.videoUrl) {
    throw new Error('Invalid server response: missing videoUrl');
  }

  return {
    success: Boolean(data.success),
    videoUrl: data.videoUrl,
    title: data.title,
    description: data.description,
  };
}
