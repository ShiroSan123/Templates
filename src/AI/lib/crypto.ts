const ENC_KEY = import.meta.env.VITE_ENCRYPTION_KEY || 'super-secret-key';

export async function encrypt(text: string): Promise<string> {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(ENC_KEY.padEnd(32, '0').slice(0, 32)),
    'AES-GCM',
    false,
    ['encrypt']
  );
  const enc = await crypto.subtle.encrypt(
    { name: 'AES-GCM', iv },
    key,
    new TextEncoder().encode(text)
  );
  return btoa(String.fromCharCode(...new Uint8Array(enc))) + '.' + btoa(String.fromCharCode(...iv));
}

export async function decrypt(str: string): Promise<string> {
  const [cipher, iv] = str.split('.').map((s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0)));
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(ENC_KEY.padEnd(32, '0').slice(0, 32)),
    'AES-GCM',
    false,
    ['decrypt']
  );
  const dec = await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, key, cipher);
  return new TextDecoder().decode(dec);
}