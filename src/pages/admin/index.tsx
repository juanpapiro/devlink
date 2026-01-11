import { useEffect, useState, type FormEvent } from "react";
import { Header } from "../../components/header";
import { Input } from "../../components/input";
import { FiTrash } from "react-icons/fi";
import { db } from '../../services/firebaseConnection';
import { addDoc, collection, onSnapshot, query, orderBy, doc, deleteDoc } from 'firebase/firestore';
import type { LinkDevType } from "../types/LinkDevType";


export function Admin() {

    const [nameInput, setNameInput] = useState('');
    const [urlInput, setUrlInput] = useState('');
    const [textColorInput, setTextColorInput] = useState('#F1F1F1');
    const [backgroundColorInput, setBackgroundColorInput] = useState('#121212');
    const [linksDev, setLinksDev] = useState<LinkDevType[]>([]);

    useEffect(() => {
        const linkRef = collection(db, 'links');
        const queryRef = query(linkRef, orderBy("created", "asc"));

        const unsub = onSnapshot(queryRef, (snapshot) => {
            const links = [] as LinkDevType[];
            snapshot.forEach((snap) => {
                links.push({
                    id: snap.id,
                    name: snap.data().name,
                    url: snap.data().url,
                    bg: snap.data().bg,
                    color: snap.data().color
                });
            });
            setLinksDev(links);
        });

        return (() => {
            unsub();
        });

    }, []);

    function handleRegister(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        
        if(nameInput === '' || urlInput === '') {
            alert('Preencha todos os campos')
            return;
        }

        const item = {
            name: nameInput, 
            url: urlInput, 
            color: textColorInput,
            bg: backgroundColorInput,
            created: new Date()
        }

        addDoc(collection(db, "links"), item)
        .then((resp) => {
            console.log(resp);
            setNameInput('')
            setUrlInput('')
        })
        .catch((err) => console.error(err))

    }

    async function handleDelete(link: LinkDevType) {
        const docRef = doc(db, 'links', link.id);
        await deleteDoc(docRef);
    }
    

    return(
        <div className="flex items-center flex-col min-h-screen ob-7 px-2">
            
            <Header />

            <form onSubmit={(e) => handleRegister(e)} className="flex flex-col mt-8 mb-3 w-full max-w-xl">
                <label className="text-white font-medium mt-2 mb-2">Nome do link</label>
                <Input 
                    placeholder="Digite o nome do link..."
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                />
                <label className="text-white font-medium mt-2 mb-2">URL do link</label>
                <Input 
                    placeholder="Digite a url do link..."
                    value={urlInput}
                    onChange={(e) => setUrlInput(e.target.value)}
                />

                <section className="flex my-4 gap-7">
                    <div className="flex items-center gap-2">
                        <label className="text-white font-medium">Texto do link</label>
                        <input 
                            type="color"
                            value={textColorInput}
                            onChange={(e) => setTextColorInput(e.target.value)}
                            className="h-12 w-12 cursor-pointer border-2 border-white rounded p-0.5"
                        />
                    </div>
                    <div className="flex items-center gap-2">
                        <label className="text-white font-medium">Cor do link</label>
                        <input 
                            type="color"
                            value={backgroundColorInput}
                            onChange={(e) => setBackgroundColorInput(e.target.value)}
                            className="h-12 w-12 cursor-pointer border-2 border-white rounded p-0.5"
                        />
                    </div>
                </section>

                {
                    (nameInput !== '') && (
                        <div className="flex items-center justify-start flex-col mb-7 p-1 border-gray-100/25 border rounded-md">
                            <label className="text-white font-medium mt-2 mb-2">Veja como está ficando:</label>
                            <article 
                                className="h-12 w-11/12 max-w-lg flex flex-col items-center justify-between bg-zinc-900 rounded px-1 py-3 mb-8 mt-8"
                                style={{ backgroundColor: backgroundColorInput }}
                            >
                                <p className="font-medium" style={{ color: textColorInput }}>{nameInput}</p>
                            </article>
                        </div>
                    )
                }

                <button type="submit" className="mb-7 bg-blue-600 h-12 rounded-md text-white font-medium gap-4 flex justify-center items-center cursor-pointer">
                    cadastrar
                </button>

            </form>

            <h2 className="font-bold text-white mb-4 text-2xl">
                Meus Links
            </h2>

            {
                linksDev.length === 0 
                    ? (<div className="text-white"><p>Nenum link cadastrado</p></div>) 
                    : linksDev.map(link => (
                        <article
                            key={link.id}
                            className="flex items-center justify-between w-11/12 max-w-xl rounded py-3 px-3 mb-2 h-12 select-none" 
                            style={{ backgroundColor: link.bg, color: link.color }}
                        >
                            <p>{link.name}</p>
                            <button 
                                className="border border-dashed p-1 rounded cursor-pointer"
                                onClick={() => handleDelete(link)}
                            >
                                <FiTrash size={18} color="#FFF" />
                            </button>
                        </article>
                    ))
            }

        </div>
    )
}