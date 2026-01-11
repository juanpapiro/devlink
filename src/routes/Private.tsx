import { onAuthStateChanged } from "firebase/auth";
import { useEffect, useState, type ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { auth } from "../services/firebaseConnection";


interface PrivateProps {
    children: ReactNode
}

export function Private({children}: PrivateProps) {
    
    const [loading, setLoading] = useState(true);
    const [signed, setSigned] = useState(false);

    useEffect(() => {
        const unsub = onAuthStateChanged(auth, (user) => {
            if (user) {
                const userData = {
                    uid: user?.uid,
                    email: user?.email
                }
                console.log(user)
                localStorage.setItem('@reactlinks', JSON.stringify(userData));
                setLoading(false);
                setSigned(true);
            } else {
                setLoading(false);
                setSigned(false);
            }
        })

        return () => {
            unsub();
        }

    }, []);

    

    if (loading) {
        return (<div></div>)
    }

    if (!signed) {
        return <Navigate to='/login' />
    }

    return children
}