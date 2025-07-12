import React, { createContext, useState, useEffect, useContext } from 'react';
import { supabase } from '../utils/supabaseClient';
import type { AuthContextType, AppUser } from '../types';
import type { User } from '@supabase/supabase-js';

//--------------------------------------------------------------
//  Auth context
//--------------------------------------------------------------

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

/**
 * AuthProvider
 * ---------------------------------------------------------------------------
 * 1. Получает `role` из таблицы public.profiles, где `profiles.id` = `auth.users.id`.
 * 2. Заполняет объект `AppUser` (id-email-name-role) и сохраняет в состоянии.
 * 3. Поддерживает стандартные хелперы аутентификации: login, register, logout
 *    и т.д.
 * 4. При регистрации автоматически создаёт запись в `profiles` с базовой
 *    ролью **user**.
 */

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AppUser | null>(null);

  //------------------------------------------------------------
  //  Вспомогательные функции
  //------------------------------------------------------------

  /**
   * Обогащает объект пользователя данными из таблицы profiles. Если профиль
   * отсутствует, заполняет ролью «user» и пытается взять имя из user_metadata.
   */
  const enrichUser = async (supabaseUser: User | null) => {
    if (!supabaseUser) {
      setUser(null);
      return;
    }

    const { data: profile, error } = await supabase
      .from('profiles')
      .select('name, role')
      .eq('id', supabaseUser.id)
      .single();

    if (error) console.warn('[AuthProvider] profile fetch error', error.message);

    setUser({
      id: supabaseUser.id,
      email: supabaseUser.email ?? null,
      name: profile?.name ?? (supabaseUser.user_metadata as any)?.name ?? '',
      role: profile?.role ?? 'user',
    });
  };

  //------------------------------------------------------------
  //  Инициализация и подписка на изменение сессии
  //------------------------------------------------------------

  useEffect(() => {
    const init = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      await enrichUser(session?.user ?? null);
    };

    init();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      enrichUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  //------------------------------------------------------------
  //  Auth helpers
  //------------------------------------------------------------

  const login = async (email: string, password: string) => {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;
  };

  const register = async (email: string, password: string, name: string) => {
    const {
      data: { user: newUser },
      error,
    } = await supabase.auth.signUp({
      email,
      password,
    });

    if (error) throw error;

    if (newUser) {
      const { error: profileError } = await supabase.from('profiles').insert({
        id: newUser.id,
        name,
        role: 'user',
      });
      if (profileError) console.error('[AuthProvider] profile insert error', profileError.message);
    }
  };

  const logout = async () => {
    await supabase.auth.signOut();
    setUser(null);
  };

  const updateEmail = async (newEmail: string) => {
    const { error } = await supabase.auth.updateUser({ email: newEmail });
    if (error) throw error;
  };

  const updateName = async (newName: string) => {
    const { error } = await supabase
      .from('profiles')
      .update({ name: newName })
      .eq('id', user?.id ?? '')
      .single();
    if (error) throw error;
    setUser(prev => (prev ? { ...prev, name: newName } : prev));
  };

  const resetPassword = async (email: string) => {
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: 'https://lory-x5l3.vercel.app/update-password',
    });
    if (error) throw error;
  };

  const updatePassword = async (newPassword: string) => {
    const { error } = await supabase.auth.updateUser({ password: newPassword });
    if (error) throw error;
  };

  const loginWithMagicLink = async (email: string) => {
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: 'https://lory-x5l3.vercel.app',
      },
    });
    if (error) throw error;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        register,
        logout,
        updateEmail,
        updateName,
        resetPassword,
        updatePassword,
        loginWithMagicLink,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};