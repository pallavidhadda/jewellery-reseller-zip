'use client';

import { createContext, useContext, ReactNode } from 'react';

interface StorefrontContextType {
    store: any;
    primaryColor: string;
    accentColor: string;
    theme: string;
}

const StorefrontContext = createContext<StorefrontContextType | undefined>(undefined);

export function StorefrontProvider({ children, value }: { children: ReactNode, value: StorefrontContextType }) {
    return <StorefrontContext.Provider value={value}>{children}</StorefrontContext.Provider>;
}

export function useStorefront() {
    const context = useContext(StorefrontContext);
    if (context === undefined) {
        throw new Error('useStorefront must be used within a StorefrontProvider');
    }
    return context;
}
