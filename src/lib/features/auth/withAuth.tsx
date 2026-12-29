// Authentication Protected Routes, do we need to do it for every page? No!
// Which pattern do we use? HOC -> Higher Order Component

import useAuth from "@/lib/hooks/useAuth";
import {useRouter} from "next/navigation";

export default function withAuth(Component: any)
{
    return function AuthComponent(props: any)
    {
        let auth = useAuth();
        const router = useRouter();
        if(!auth)
        {
            router.replace('/authentication/login');
            return null;
        } else {
            return <Component {...props} />
        }
    }
}