import React, { useEffect, useState } from "react";
import { Home, MessageCircle, Users, Settings } from "lucide-react";

const Sidebar = () => {


    const [user, setUser] = useState({ name: "", email: "", pic: "" });

    useEffect(() => {
        // document.cookie bata user cookie fetch
        const cookieString = document.cookie;
        const userCookie = cookieString
            .split("; ")
            .find(row => row.startsWith("user="))
            ?.split("=")[1];

        if (userCookie) {
            const userData = JSON.parse(decodeURIComponent(userCookie));
            setUser(userData);
        }
    }, []);

    return (
        <div className="w-64 h-screen bg-gray-900 text-white flex flex-col justify-between p-5">

            {/* Top Section */}
            <div>
                <h1 className="text-2xl font-bold mb-10">SKYLINE</h1>

                <ul className="space-y-6">
                    <li className="flex items-center gap-3 cursor-pointer hover:text-gray-300">
                        <Home size={20} />
                        <span>Home</span>
                    </li>

                    <li className="flex items-center gap-3 cursor-pointer hover:text-gray-300">
                        <MessageCircle size={20} />
                        <span>Messages</span>
                    </li>

                    <li className="flex items-center gap-3 cursor-pointer hover:text-gray-300">
                        <Users size={20} />
                        <span>Friends</span>
                    </li>

                    <li className="flex items-center gap-3 cursor-pointer hover:text-gray-300">
                        <Settings size={20} />
                        <span>Settings</span>
                    </li>
                </ul>
            </div>

            {/* Bottom Section (Dynamic User) */}
            <div className="flex items-center gap-3 bg-gray-800 p-3 rounded-xl">
                {/* Profile Picture */}
                <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-600 flex items-center justify-center">
                    {user?.pic ? (
                        <img
                            src={user.pic}
                            alt={user.name}
                            className="w-full h-full object-cover"
                        />
                    ) : (
                        // Fallback: first letter if no picture
                        <span className="font-bold text-white">
                            {user?.name?.charAt(0).toUpperCase()}
                        </span>
                    )}
                </div>

                {/* User Info */}
                <div>
                    <p className="font-semibold">{user?.name || "User"}</p>
                    <p className="text-sm text-gray-400">Online</p>
                </div>
            </div>
        </div>
    );
};

export default Sidebar;