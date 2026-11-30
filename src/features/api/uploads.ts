import { apiRequest } from './client';

export async function uploadImage(file: File): Promise<string> {
  const formData = new FormData();
  formData.append('file', file);

  const result = await apiRequest<{ url: string }>('uploads/images', {
    method: 'POST',
    body: formData,
  });
  if (!result?.url) {
    throw new Error('The image upload did not return a URL.');
  }
  return result.url;
}
