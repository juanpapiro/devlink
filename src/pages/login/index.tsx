import { Link, useNavigate } from "react-router-dom";
import { Input } from "../../components/input";
import { useState, type FormEvent } from "react";
import { auth } from '../../services/firebaseConnection'
import { signInWithEmailAndPassword } from "firebase/auth";

export function Login() {
    const [email, setEmail] = useState('');
    const [pass, setPass] = useState('');
    const navigate = useNavigate();

    function handleSubmit(e: FormEvent) {
        e.preventDefault()
        console.log({email: email, password: pass})

        if(email === '' || pass === '') 
            return;

        signInWithEmailAndPassword(auth, email, pass)
        .then(resp => {
            console.log(resp)
            navigate('/admin', {replace: true})
        })
        .catch(err => {
            console.log(err)
        })
    }

    return(
        <div className="flex w-full h-screen items-center justify-center flex-col">
            <Link to="/">
                <h1 className="mt-11 text-white mb-7 font-bold text-5xl">
                    Dev
                    <span className="bg-linear-60 from-yellow-500 to-orange-600 bg-clip-text text-transparent">Link</span>
                </h1>
            </Link>
            <form onSubmit={handleSubmit} className="w-full max-w-xl flex flex-col px-2">
                <Input 
                    placeholder="Digite seu e-mail"
                    value={email}
                    type="email"
                    onChange={(e) => setEmail(e.target.value)}
                />

                <Input 
                    placeholder="Digite sua senha"
                    value={pass}
                    type="text"
                    onChange={(e) => setPass(e.target.value)}
                    isSecurity={true}
                />

                <button type="submit" className="h-12 bg-blue-600 rounded border-0 text-lg font-medium text-white min-h-10 cursor-pointer">
                    acessar
                </button>
            </form>
        </div>
    )
}