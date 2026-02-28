import React from 'react'
import Sidebar from './component/sidebar'
import Message from './component/message'

function Chatroom() {
    return (
        <div className="flex">
            <Sidebar user={{ name: "Aakash" }} />
            <Message />
        </div>
    )
}

export default Chatroom
