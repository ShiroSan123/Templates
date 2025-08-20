// utils/storage.ts
import { supabase } from "@/shared/utils/supabaseClient";

const BUCKET = 'Tasks';

export async function uploadTaskFiles(taskId: string, files: File[]) {
  const results: { name: string; path: string; size: number; mime?: string }[] = [];

  for (const file of files) {
    const key = `${taskId}/${Date.now()}_${file.name}`; // избегаем коллизий
    const { data, error } = await supabase.storage.from(BUCKET).upload(key, file, {
      upsert: false, // не перезаписываем
      cacheControl: '3600',
      contentType: file.type || undefined,
    });
    if (error) throw error;

    results.push({
      name: file.name,
      path: data?.path || key,
      size: file.size,
      mime: file.type || undefined,
    });
  }

  return results;
}

export async function listTaskFiles(taskId: string) {
  const { data, error } = await supabase.storage.from(BUCKET).list(taskId, {
    limit: 100, // пагинация по необходимости
    sortBy: { column: 'created_at', order: 'desc' },
  });
  if (error) throw error;
  return data || [];
}

export async function createSignedUrl(path: string, expiresInSeconds = 60 * 10) {
  const { data, error } = await supabase.storage.from(BUCKET).createSignedUrl(path, expiresInSeconds);
  if (error) throw error;
  return data.signedUrl;
}

export async function removeTaskFile(path: string) {
  const { error } = await supabase.storage.from(BUCKET).remove([path]);
  if (error) throw error;
}

export function publicUrl(path: string) {
  // Если бакет public — можно так:
  const { data } = supabase.storage.from(BUCKET).getPublicUrl(path);
  return data.publicUrl;
}
