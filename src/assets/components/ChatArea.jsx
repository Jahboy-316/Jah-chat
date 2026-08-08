
import { SendHorizonal } from 'lucide-react';

function ChatArea ({user}){

    if(!user){
        return(
            <div className='font-montserrat text-2xl tracking-wide m-10 p-40 bg-chat-header'>
                Select Someone to chat with..
            </div>
        )
    }
    return (
        <div className="flex flex-2 flex-col font-montserrat bg-white mx-5 px-5 py-5">
            <header className="w-full flex items-center justify-between  p-3 rounded-lg bg-chat-header">
                <div className='flex items-center justify-between gap-3'>
                    <img className='w-12 h-12 rounded-full border border-text-muted mr-3' src={user.avatar} />
                    <h3 className="font-heading text-sm tracking-wide">{user.name}</h3>
                </div>
                <div className='flex items-center justify-between gap-2'>
                    <h3 className='text-sm font-light'>{user.online ? "Online" : "Not Online"}</h3>
                    <div className={`w-3 h-3 rounded-full ${user.online ? "bg-green-500" : "bg-gray-500"}`}></div>
                </div>
            </header>

            <div className='flex flex-col mt-5 gap-3'>
                <div className='flex items-center'>
                    <img className='w-10 h-10 rounded-full border border-text-muted mr-3' src={user.avatar}  />
                    <p className='py-1 px-3 border border-bubble-sent-hover bg-bubble-received rounded-br-full rounded-bl-full rounded-tr-full'>When are we having that dinner?</p>
                </div>

                <div className='flex justify-end'>
                    <p className='py-1 px-3 border border-green-700 bg-bubble-received rounded-br-full rounded-bl-full rounded-tl-full'>I don't know na you like food na</p>
                </div>
            </div>

            <div className='flex items-center gap-8 mt-10'>
                <input type='text' placeholder='message..' className='rounded-full w-full border py-2 px-4' />
                <button className='flex items-center gap-2 border p-2 rounded-3xl cursor-pointer hover:border-green-500 transition duration-300'>
                    Send
                    <SendHorizonal className='w-5 h-auto' />

                </button>

            </div>

            
        </div>
    )
}
export default ChatArea