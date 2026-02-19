import { create } from "zustand";
import { persist } from "zustand/middleware";

interface User {
    id: string;
    phone?: string;
    email?: string;
    display_name?: string;
    avatar_url?: string;
}

interface AuthState {
    user: User | null;
    session: any | null;
    isLoading: boolean;
    setUser: (user: User | null) => void;
    setSession: (session: any | null) => void;
    logout: () => void;
}

export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            user: null,
            session: null,
            isLoading: false,
            setUser: (user) => set({ user }),
            setSession: (session) => set({ session }),
            logout: () => set({ user: null, session: null }),
        }),
        {
            name: "techpulse-auth",
        }
    )
);
