'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/lib/store';
import type { User, Reseller } from '@/lib/types/dashboard';

export interface UseAuthReturn {
    user: User | null;
    reseller: Reseller | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    logout: () => void;
}

/**
 * Custom hook for authentication
 * - Validates token on mount
 * - Auto-redirects to login if unauthenticated
 * - Provides user/reseller data and logout handler
 */
export function useAuth(requireAuth: boolean = true): UseAuthReturn {
    const router = useRouter();
    const { user, reseller, logout: storeLogout, isLoading } = useAuthStore();

    useEffect(() => {
        if (!requireAuth) return;

        const token = localStorage.getItem('token');
        const isValidToken = token && token !== 'null' && token !== 'undefined';

        if (!isValidToken) {
            router.push('/login');
        }
    }, [requireAuth, router]);

    const logout = () => {
        storeLogout();
        router.push('/login');
    };

    const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
    const isAuthenticated = !!(token && token !== 'null' && token !== 'undefined' && user);

    return {
        user,
        reseller,
        isAuthenticated,
        isLoading,
        logout,
    };
}
