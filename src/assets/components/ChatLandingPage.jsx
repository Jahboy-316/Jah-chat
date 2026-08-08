import { useState } from "react"
import ChatsCarousel from "./ChatsCarousel"
import ChatArea from "./ChatArea"

function ChatLanding (){
    const [selectedUser, setSelectedUser] = useState(null)
    return (
        <div className="bg-chat-bg min-h-screen p-8 text-text-main">
            <header className="flex items-center justify-between">
                <div className="">
                    <h1 className="font-heading text-xl font-medium tracking-wider">JAHCHAT</h1>
                </div>

                <nav>
                    <button className="bg-vibrant-indigo w-fit py-2 px-4 rounded-sm font-montserrat">Log out</button>
                </nav>
            </header>

            <div className="flex flex-row py-8 px-6">
                <ChatsCarousel onSelectUser={setSelectedUser} />
                <ChatArea user= {selectedUser} />

            </div>

        </div>
    )
}

export default ChatLanding