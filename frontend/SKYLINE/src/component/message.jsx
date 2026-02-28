import React, { useState, useEffect } from "react";
import { Search } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Message = () => {

    const [result, setResult] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch("http://localhost:3000/profile", {
                    credentials: "include"
                });
                const data = await response.json();

                // for each user fetch last message with them
                const enhanced = await Promise.all(
                    data.map(async (user) => {
                        try {
                            const historyRes = await fetch(
                                `http://localhost:3000/message/history/${user._id}?currentUserId=${localStorage.getItem("userId")}`,
                                { credentials: "include" }
                            );
                            const history = await historyRes.json();
                            const last = history[history.length - 1];
                            return {
                                ...user,
                                lastMessage: last ? last.content : "",
                                lastSender: last ? last.sender : null,
                                lastTime: last ? last.createdAt : null,
                            };
                        } catch (e) {
                            return { ...user };
                        }
                    })
                );
                setResult(enhanced);
            } catch (error) {
                console.error("Error fetching profile:", error);
            }
        };

        fetchData();
    }, []);

    return (
        <div className="w-110 h-screen bg-gray-100 p-5">

            <h1 className="text-2xl font-bold text-gray-800 mb-4">
                Messages
            </h1>

            {/* Search */}
            <div className="flex items-center bg-gray-200 rounded-xl px-3 py-2 mb-5">
                <Search size={18} className="text-gray-500 mr-2" />
                <input
                    type="text"
                    placeholder="Search conversations..."
                    className="bg-transparent outline-none text-sm w-full"
                />
            </div>

            {/* Chat List */}
            <div className="space-y-4">

                {result.length > 0 ? (
                    result.map((item) => (
                        <div
                            key={item._id}
                            onClick={() => navigate(`/chatroom/${item._id}`)}
                            className="flex justify-between items-center cursor-pointer"
                        >

                            <div className="flex items-center gap-3">

                                {/* Profile Picture */}
                                <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-300">
                                    {item.pic ? (
                                        <img
                                            src={item.pic}
                                            alt={item.name}
                                            className="w-full h-full object-cover"
                                        />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center text-gray-600 font-bold">
                                            {item.name?.charAt(0).toUpperCase()}
                                        </div>
                                    )}
                                </div>

                                <div>
                                    <h2 className="font-semibold text-gray-800 text-sm">
                                        {item.name}
                                    </h2>
                                    <p className="text-gray-500 text-xs">
                                        {item.lastMessage || "No messages yet"}
                                    </p>
                                </div>

                            </div>

                            <p className="text-xs text-gray-400">
                                {item.lastTime ? new Date(item.lastTime).toLocaleTimeString() : ""}
                            </p>
                        </div>
                    ))
                ) : (
                    <p className="text-gray-400 text-sm">No users found</p>
                )}

            </div>
        </div>
    );
};

export default Message;