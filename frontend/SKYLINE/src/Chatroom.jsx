import React from 'react';
import Sidebar from './component/sidebar';
import Message from './component/message';
import Chat from './component/chat';
import { Routes, Route } from 'react-router-dom';

function Chatroom() {
    return (
        <div className="flex h-screen w-screen">

            <Sidebar className="w-1/4" />
            <Message className="w-1/4" />

            <div className="flex-1">
                <Routes>
                    <Route path=":id" element={<Chat />} />
                </Routes>
            </div>

        </div>
    );
}

export default Chatroom;