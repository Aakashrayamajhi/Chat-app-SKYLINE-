import React from "react";
import { Search } from "lucide-react";

const Message = () => {



    return (
        <div className="w-100 h-screen bg-gray-100 p-5">

            {/* Title */}
            <h1 className="text-2xl font-bold text-gray-800 mb-4">
                Messages
            </h1>

            {/* Search Bar */}
            <div className="flex items-center bg-gray-200 rounded-xl px-3 py-2 mb-5">
                <Search size={18} className="text-gray-500 mr-2" />
                <input
                    type="text"
                    placeholder="Search conversations..."
                    className="bg-transparent outline-none text-sm w-full"
                />
            </div>

            {/* Tabs */}
            <div className="flex gap-6 text-sm font-medium mb-5">
                <p className="text-purple-600 border-b-2 border-purple-600 pb-1 cursor-pointer">
                    Direct
                </p>
                <p className="text-gray-400 cursor-pointer">Groups</p>
                <p className="text-gray-400 cursor-pointer">Channels</p>
            </div>

            {/* Chat List */}
            <div className="space-y-4">

                {/* Active Chat */}
                <div className="bg-white rounded-2xl p-3 shadow-sm border-l-4 border-purple-600">
                    <div className="flex justify-between items-center">
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-gray-300 rounded-full relative">
                                <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></span>
                            </div>
                            <div>
                                <h2 className="font-semibold text-gray-800 text-sm">
                                    Sarah Jenkins
                                </h2>
                                <p className="text-purple-600 text-xs">
                                    The project files are ready for r...
                                </p>
                            </div>
                        </div>
                        <div className="text-right">
                            <p className="text-xs text-purple-600 font-semibold">
                                10:42 AM
                            </p>
                            <span className="bg-purple-600 text-white text-xs px-2 py-0.5 rounded-full">
                                2
                            </span>
                        </div>
                    </div>
                </div>

                {/* Chat Item 2 */}
                <div className="flex justify-between items-center">
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-gray-800 rounded-full relative">
                            <span className="absolute bottom-0 right-0 w-3 h-3 bg-gray-400 border-2 border-white rounded-full"></span>
                        </div>
                        <div>
                            <h2 className="font-semibold text-gray-800 text-sm">
                                David Wright
                            </h2>
                            <p className="text-gray-500 text-xs">
                                See you at the conference room in 5 ...
                            </p>
                        </div>
                    </div>
                    <p className="text-xs text-gray-400">9:15 AM</p>
                </div>

                {/* Chat Item 3 */}
                <div className="flex justify-between items-center">
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center text-gray-600 font-semibold">
                            DT
                        </div>
                        <div>
                            <h2 className="font-semibold text-gray-800 text-sm">
                                Design Team
                            </h2>
                            <p className="text-gray-500 text-xs">
                                Leo: Shared a new moodboard...
                            </p>
                        </div>
                    </div>
                    <p className="text-xs text-gray-400">Yesterday</p>
                </div>

                {/* Chat Item 4 */}
                <div className="flex justify-between items-center">
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-gray-200 rounded-full relative">
                            <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></span>
                        </div>
                        <div>
                            <h2 className="font-semibold text-gray-800 text-sm">
                                Elena Rossi
                            </h2>
                            <p className="text-gray-500 text-xs">
                                Loved the presentation today!
                            </p>
                        </div>
                    </div>
                    <p className="text-xs text-gray-400">Monday</p>
                </div>

            </div>
        </div>
    );
};

export default Message;