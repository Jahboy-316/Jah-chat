import { CheckCheck } from "lucide-react"
import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../firebase";
import { getAuth } from "firebase/auth";

function ChatsCarousel({ onSelectUser }) {

    const [users, setUsers] = useState([]);

    const auth = getAuth();

    useEffect(() => {
        async function getUsers() {
            const usersCollection = await getDocs(
                collection(db, "users")
            );

            const usersData = usersCollection.docs.map((doc) => ({
                id: doc.id,
                ...doc.data()
            })).filter((user) => user.id !== auth.currentUser?.uid);

            setUsers(usersData);
        }

        getUsers();
    }, []);

    return (
        <div className="flex flex-1 flex-col items-center gap-0.5 bg-chat-sidebar py-10 px-6 border rounded-2xl">

            {users.map((user) => (
                <div key={user.id} onClick={() => onSelectUser(user)}
                    className="flex flex-col border border-vibrant-cyan py-3 px-3 rounded-lg cursor-pointer">
                    <div className="flex items-center ">
                        <img className="w-12 h-12 rounded-full border border-text-muted mr-3" src={user.avatar} />
                        <div className="flex flex-col">
                            <div className="flex items-center justify-between gap-3">
                                <h3 className="font-heading text-sm tracking-wide">{user.name}</h3>
                                <CheckCheck className="text-bubble-sent" />
                            </div>
                            <div>
                                <p className="text-sm text-text-muted font-medium font-montserrat text-left">When are we having that dinner?</p>
                            </div>
                        </div>
                    </div>
                </div>
            ))}



        </div>
    )
}

export default ChatsCarousel