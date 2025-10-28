import { supabase } from "./supabaseClient";

// localStorage key as per requirements
const SESSION_KEY = "ticketapp_session";

export const supaAuth = {
  signup: async (email: string, password: string) => {
    const { data, error } = await supabase.auth.signUp({ email, password });
    if (error) throw new Error(error.message);
    
    // Store session in localStorage alongside Supabase
    if (data.session) {
      localStorage.setItem(SESSION_KEY, JSON.stringify(data.session));
    }
    
    return { data, error };
  },

  login: async (email: string, password: string) => {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw new Error(error.message);
    
    // Store session in localStorage alongside Supabase
    if (data.session) {
      localStorage.setItem(SESSION_KEY, JSON.stringify(data.session));
    }
    
    return { data, error };
  },

  logout: async () => {
    // Clear localStorage session
    localStorage.removeItem(SESSION_KEY);
    
    const { error } = await supabase.auth.signOut();
    if (error) throw new Error(error.message);
  },

  getUser: async () => {
    const {
      data: { user },
      error,
    } = await supabase.auth.getUser();
    if (error) {
      console.error("Error fetching user:", error.message);
      return null;
    }
    return user;  
  },

  isAuthenticated: async () => {
    const {
      data: { session },
    } = await supabase.auth.getSession();
    
    // Check both Supabase session and localStorage
    const hasSupabaseSession = !!session;
    const hasLocalStorageSession = !!localStorage.getItem(SESSION_KEY);
    
    // Return true only if BOTH exist
    return hasSupabaseSession && hasLocalStorageSession;
  },
};
