// Authentication Protected Routes, do we need to do it for every page? No!
// Which pattern do we use? HOC -> Higher Order Component

'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import useAuth from '@/lib/hooks/useAuth';

export default function withAuth(Component: React.ComponentType<any>) {
    return function AuthComponent(props: any) {
        const auth = useAuth();
        const router = useRouter();

        useEffect(() => {
            if (!auth) {
                router.replace('/authentication/login');
            }
        }, [auth, router]);

        if (!auth) {
            return null;
        }

        return <Component {...props} />;
    };
}