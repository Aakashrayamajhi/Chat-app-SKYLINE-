import React, { useEffect, useState, useRef } from "react";
import { Video, Phone, Search, MoreVertical, Plus, Image, Paperclip, Smile } from "lucide-react";
import { useParams } from "react-router-dom";
import { io } from "socket.io-client";

const socket = io("http://localhost:3000");

const Chat = ({ className }) => {
    const { id } = useParams(); // Receiver userId
    const [user, setUser] = useState({});
    const [msg, setMsg] = useState("");
    const [messages, setMessages] = useState([]);
    const messagesEndRef = useRef(null);

    // Suppose current userId from localStorage or auth context
    const currentUserId = localStorage.getItem("userId") || "me";

    // Fetch user info
    useEffect(() => {
        const fetchUser = async () => {
            const res = await fetch(`http://localhost:3000/profile/${id}`, {
                credentials: "include",
            });
            const data = await res.json();
            setUser(data);
        };
        if (id) fetchUser();
    }, [id]);

    // load conversation history
    useEffect(() => {
        const fetchHistory = async () => {
            try {
                const res = await fetch(
                    `http://localhost:3000/message/history/${id}?currentUserId=${currentUserId}`,
                    { credentials: "include" }
                );
                const data = await res.json();
                // transform into our local format
                setMessages(
                    data.map((m) => ({ msg: m.content, senderId: m.sender }))
                );
            } catch (err) {
                console.error("failed to load history", err);
            }
        };
        if (id) fetchHistory();
    }, [id, currentUserId]);

    // Register current user once when we know currentUserId
    useEffect(() => {
        if (currentUserId) {
            socket.emit("register", { userId: currentUserId });
        }
    }, [currentUserId]);

    // Listen for incoming messages from socket
    useEffect(() => {
        const handler = (data) => {
            // Only add messages from other users, not from yourself
            if (data.senderId !== currentUserId) {
                setMessages((prev) => [...prev, data]);
            }
        };
        socket.on("receivingmessage", handler);
        return () => socket.off("receivingmessage", handler);
    }, [currentUserId]);

    // Auto scroll to bottom
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    const handleSend = () => {
        if (!msg.trim()) return;

        // add locally so sender sees it immediately
        setMessages((prev) => [...prev, { msg, senderId: currentUserId }]);

        // Emit message to server (server will also persist it)
        socket.emit("sendingmessage", {
            msg,
            to: id,
            senderId: currentUserId,
        });

        setMsg("");
    };

    return (
        <div className={`flex flex-col flex-1 bg-gray-100 h-screen ${className}`}>
            {/* ===== Top Header ===== */}
            <div className="flex items-center justify-between px-6 py-4 bg-white shadow-sm">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10">
                        <img src={user.pic} className="rounded-full object-cover w-full h-full" alt="" />
                    </div>
                    <div>
                        <h2 className="font-semibold text-gray-800">{user.name}</h2>
                        <p className="text-green-500 text-xs">Online</p>
                    </div>
                </div>
                <div className="flex items-center gap-5 text-gray-500">
                    <Video size={20} className="cursor-pointer" />
                    <Phone size={20} className="cursor-pointer" />
                    <Search size={20} className="cursor-pointer" />
                    <MoreVertical size={20} className="cursor-pointer" />
                </div>
            </div>

            {/* ===== Chat Body ===== */}
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
                <div className="flex justify-center mb-2">
                    <span className="bg-gray-200 text-gray-500 text-xs px-4 py-1 rounded-full">
                        TODAY
                    </span>
                </div>

                {messages.map((data, index) => (
                    <div
                        key={index}
                        className={`flex ${data.senderId === currentUserId ? "justify-end" : "justify-start"}`}
                    >
                        <div
                            className={`px-4 py-2 rounded-2xl max-w-xs shadow break-words
                                ${data.senderId === currentUserId
                                    ? "bg-blue-500 text-white"
                                    : "bg-gray-300 text-gray-800"
                                }`}
                        >
                            {data.msg}
                        </div>
                    </div>
                ))}

                <div ref={messagesEndRef} />
            </div>

            {/* ===== Bottom Input Bar ===== */}
            <div className="bg-white px-6 py-4 shadow-inner">
                <div className="flex items-center gap-4 bg-gray-100 px-4 py-3 rounded-2xl">
                    <Plus size={18} className="text-gray-500 cursor-pointer" />
                    <Image size={18} className="text-gray-500 cursor-pointer" />
                    <Paperclip size={18} className="text-gray-500 cursor-pointer" />

                    <input
                        type="text"
                        placeholder="Write a message..."
                        className="flex-1 bg-transparent outline-none text-sm"
                        value={msg}
                        onChange={(e) => setMsg(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && handleSend()}
                    />

                    <Smile size={18} className="text-gray-500 cursor-pointer" />

                    <button
                        onClick={handleSend}
                        className="bg-purple-700 text-white p-2 rounded-xl shadow-md"
                    >
                        ➤
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Chat;