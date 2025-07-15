// src/utils/crypto.ts
const ENCRYPTION_KEY = import.meta.env.VITE_ENCRYPTION_KEY || 'default-secret-key';

export const encryptData = (data: string): string => {
  try {
    return btoa(unescape(encodeURIComponent(data)));
  } catch {
    return data;
  }
};

export const decryptData = (encrypted: string): string => {
  try {
    return decodeURIComponent(escape(atob(encrypted)));
  } catch {
    return encrypted;
  }
};