import { FaFacebook, FaLinkedin } from "react-icons/fa";
import { Social } from "../../components/social";
import { db } from "../../services/firebaseConnection";
import { collection, doc, getDoc, getDocs, orderBy, query } from "firebase/firestore";
import type { SocialLinksType } from "../types/SocialLinksType";
import { useEffect, useState } from "react";
import type { LinkDevType } from "../types/LinkDevType";

export function Home() {
    const [links, setLinks] = useState<LinkDevType[]>([]);
    const [socialLinks, setSocialLinks] = useState<SocialLinksType>();

    useEffect(() => {
        const linksRef = collection(db, "links");
        const queryRef = query(linksRef, orderBy("created", "asc"));

        getDocs(queryRef)
            .then(snapshot => {
                const listLinks = [] as LinkDevType[];
                snapshot.forEach(doc => {
                    listLinks.push({
                        id: doc.id,
                        name: doc.data().name,
                        url: doc.data().url,
                        bg: doc.data().bg,
                        color: doc.data().color
                    })
                });
                setLinks(listLinks);
            })
            .catch(err => console.error(err));

    }, []);

    useEffect(() => {
        function getSocialLinks() {
            const docRef = doc(db, "social", "link");
            getDoc(docRef).then(snapshot => {
                if(snapshot.data()) {
                    setSocialLinks({
                        facebook: snapshot.data()?.facebook,
                        linkedin: snapshot.data()?.linkedin
                    })
                }
            });
        }
        getSocialLinks();
    }, []);

    return(
        <div className="flex flex-col w-full py-4 items-center justify-center">
            <h1 className="md:text-4xl text-3xl font-bold text-white mt-20">Juan Rodriguez</h1>
            <span className="text-gray-50 mb-5 mt-3">Veja meus links 👇</span>

            <main className="flex flex-col w-11/12 max-w-xl text-center">
                    
                {
                    links.map(link => (
                        <section 
                            style={{ backgroundColor: link.bg }}
                            key={link.id}
                            className="bg-white mb-4 w-full py-2 rounded-lg select-none transition-transform hover:scale-105 cursor-pointer"
                        >
                        <a href={link.url} target="_blank">
                            <p className="text-base md:text-lh" style={{ color: link.color }}>
                                {link.name}
                            </p>
                        </a>
                    </section>
                    ))
                }

                {
                    (<>
                        {
                            socialLinks && console.log(Object.keys(socialLinks))
                        }
                    </>)
                }

                {
                    socialLinks && Object.keys(socialLinks).length > 0 &&
                    (<footer className="flex justify-center gap-3 my-4">    
                        {
                            socialLinks.linkedin && 
                            (
                                <Social url={socialLinks.linkedin}>
                                    <FaLinkedin size={35} color={'#FFF'} />
                                </Social>
                            )
                        }
                        {
                            socialLinks.facebook && 
                            (
                                <Social url={socialLinks.facebook}>
                                    <FaFacebook size={35} color={'#FFF'} />
                                </Social>
                            )
                        }
                    </footer>)

                }

            </main>
        </div>
    )
}