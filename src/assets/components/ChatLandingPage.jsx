import { useState } from "react"
import ChatsCarousel from "./ChatsCarousel"
import ChatArea from "./ChatArea"
import { MessageCircle } from "lucide-react"

function ChatLanding (){
    const [selectedUser, setSelectedUser] = useState(null)
    return (
        <div className="bg-chat-bg min-h-screen p-8 text-text-main">
            <header className="flex items-center justify-between">
                <div className="flex items-center">
                    <div className="w-10 h-10 flex items-center justify-center rounded-xl bg-vibrant-indigo text-white mb-4 mr-3">
                        <MessageCircle className="w-6 h-6" />
                    </div>
                    <h1 className="font-montserrat text-xl font-medium tracking-wider">JAHCHAT</h1>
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