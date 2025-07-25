import React, {
  createContext,
  useState,
  useEffect,
  useContext,
  ReactNode,
} from 'react'
import { supabase } from '../utils/supabaseClient'
import type { AuthContextType, AppUser } from '../types'
import type { User } from '@supabase/supabase-js'

export const AuthContext = createContext<AuthContextType | undefined>(undefined)

interface Props {
  children: ReactNode
}

export const AuthProvider: React.FC<Props> = ({ children }) => {
  const [user, setUser] = useState<AppUser | null>(null)
  const [loading, setLoading] = useState(true)

  const enrichUser = async (supabaseUser: User | null) => {
    if (!supabaseUser) {
      setUser(null)
      return
    }

    const { data, error } = await supabase
			.from('profiles')
			.select('name, role, effective_role') 
			.eq('id', supabaseUser.id)
			.single();

    if (error) console.warn('[AuthProvider] profile fetch error:', error.message)

		setUser({
			id: supabaseUser.id,
			email: supabaseUser.email ?? null,
			name: data?.name ?? '',
			role: data?.effective_role ?? 'user',
  		effectiveRole: data?.role ?? 'user',
		});
  }

  useEffect(() => {
    const init = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession()
        await enrichUser(session?.user ?? null)
      } catch (err) {
        console.error('[AuthProvider] init error:', (err as Error).message)
      } finally {
        setLoading(false)
      }
    }

    init()

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_, session) => {
      setLoading(true)
      enrichUser(session?.user ?? null)
        .catch(err => console.error('[AuthProvider] enrich error:', (err as Error).message))
        .finally(() => setLoading(false))
    })

    return () => subscription.unsubscribe()
  }, [])

  const login = async (email: string, password: string) => {
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) throw error
  }

  const register = async (email: string, password: string, name: string) => {
    const { data: { user: newUser }, error: signUpError } =
      await supabase.auth.signUp({ email, password })

    if (signUpError) throw signUpError

    if (newUser) {
      const { error: profileError } = await supabase
        .from('profiles')
        .insert({ id: newUser.id, name, role: 'user' })
      if (profileError) console.error('[AuthProvider] profile insert error:', profileError.message)
    }
  }

	const refresh = async () => {
		const { data: { user: u } } = await supabase.auth.getUser();
		await enrichUser(u);
	};

  const logout = async () => {
    const { error } = await supabase.auth.signOut()
    if (error) throw error
    setUser(null)
  }

  const updateEmail = async (newEmail: string) => {
    const { error } = await supabase.auth.updateUser({ email: newEmail })
    if (error) throw error
  }

  const updateName = async (newName: string) => {
    if (!user) throw new Error('No user to update')
    const { error } = await supabase
      .from('profiles')
      .update({ name: newName })
      .eq('id', user.id)
      .single()
    if (error) throw error
    setUser(prev => prev && { ...prev, name: newName })
  }

  const resetPassword = async (email: string) => {
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/update-password`,
    })
    if (error) throw error
  }

  const updatePassword = async (newPassword: string) => {
    const { error } = await supabase.auth.updateUser({ password: newPassword })
    if (error) throw error
  }

  const loginWithMagicLink = async (email: string) => {
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: window.location.origin },
    })
    if (error) throw error
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        logout,
        updateEmail,
        updateName,
        resetPassword,
        updatePassword,
        loginWithMagicLink,
				refresh,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used within AuthProvider')
  return context
}
