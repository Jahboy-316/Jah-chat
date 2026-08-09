import { useState } from 'react';
import ChatLanding from './assets/components/ChatLandingPage';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import SignIn from "./assets/components/SignIn";
import SignUp from './assets/components/SignUp';


function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<SignIn />} />
                <Route path="/login" element={<SignIn />} />
                <Route path='/signup' element={<SignUp />} />
                <Route path="/home" element={<ChatLanding />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;