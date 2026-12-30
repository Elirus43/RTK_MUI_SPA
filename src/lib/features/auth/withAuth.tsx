// Authentication Protected Routes, do we need to do it for every page? No!
// Which pattern do we use? HOC -> Higher Order Component

'use client';

import { useEffect } from 'react';
import {usePathname, useRouter} from 'next/navigation';
import useAuth from '@/lib/hooks/useAuth';

export default function withAuth(Component: React.ComponentType<any>) {
    return function AuthComponent(props: any) {
        const path = usePathname()
        const auth = useAuth();
        const router = useRouter();

        useEffect(() => {
            if (!auth) {
                console.log("Path ", path);
                router.push('/authentication/login?redirectUrl=' + path);
            }
        }, [auth, router]);

        if (!auth) {
            return null;
        }

        return <Component {...props} />;
    };
}