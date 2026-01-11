import { useEffect, useState, type FormEvent } from "react";
import { setDoc, doc, getDoc } from 'firebase/firestore';

import { Header } from "../../components/header";
import { Input } from "../../components/input";
import { db } from '../../services/firebaseConnection';

export function Networks() {

    const [facebook, setFacebook] = useState('');
    const [linkedin, setLinkedin] = useState('');

    useEffect(() => {
        function loadLinks() {
            const docRef = doc(db, "social", "link");
            getDoc(docRef).then(snapshot => {
                console.log(snapshot)
                if(snapshot !== undefined) {
                    setFacebook(snapshot.data()?.facebook);
                    setLinkedin(snapshot.data()?.linkedin);
                }
            })
        }
        loadLinks();
    }, []);

    const handleSaveLinks = (e: FormEvent) => {
        e.preventDefault();
        setDoc(doc(db, "social", "link"), {
            facebook: facebook,
            linkedin: linkedin
        })
        .then(result => console.log('Sucesso: ', result))
        .catch(err => console.log('Falha ao gravar links', err));
    }

    return(
        <div className="flex items-center flex-col min-h-screen pb-7">
            <Header />
            <h1 className="text-white text-2xl font-medium mt-8 mb-4">Minhas redes sociais</h1>
            <form className="flex flex-col max-w-xl w-full" onSubmit={handleSaveLinks}>
                <label className="text-white font-medium mt-2 mb-2">Link do facebook</label>
                <Input 
                    type="url"
                    placeholder="digite a url do facebook..."
                    value={facebook}
                    onChange={(e) => setFacebook(e.target.value)}
                />
                <label className="text-white font-medium mt-2 mb-2">Link do linkedin</label>
                <Input 
                    type="url"
                    placeholder="digite a url do linkedin..."
                    value={linkedin}
                    onChange={(e) => setLinkedin(e.target.value)}
                />
                <button
                    type="submit"
                    className="text-white bg-blue-600 h-9 rounded-md items-center justify-center flex mb-7"
                >
                    salvar links
                </button>
            </form>
        </div>
    )
}