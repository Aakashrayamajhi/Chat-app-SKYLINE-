import React, { useState } from "react";

const AuthPage = () => {

    const [isSignup, setIsSignup] = useState(false);

    const [data, setData] = useState({
        name: "",
        email: "",
        password: ""
    });

    const [res, setRes] = useState({
        message: "",
        type: ""
    });

    // ================= HANDLE CHANGE =================
    const handleChange = (e) => {
        setData({ ...data, [e.target.name]: e.target.value });
    };

    // ================= SIGNUP =================
    const handleSignup = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch("http://localhost:3000/signup", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",

                },
                body: JSON.stringify(data)
            });

            const result = await response.json();

            if (response.ok) {
                setRes({ message: result.message, type: "success" });
                setIsSignup(false); // signup paxi login ma lagxa
            } else {
                setRes({ message: result.message, type: "error" });
            }

        } catch (error) {
            setRes({ message: "Server Error!", type: "error" });
        }
    };

    // ================= LOGIN =================
    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch("http://localhost:3000/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",

                },
                credentials: "include",
                body: JSON.stringify({
                    email: data.email,
                    password: data.password
                })
            });

            const result = await response.json();

            if (response.ok) {
                setRes({ message: result.message, type: "success" });

                // save user id for later socket registration
                if (result.userId) {
                    localStorage.setItem("userId", result.userId);
                }

                // redirect to chatroom
                setTimeout(() => {
                    window.location.href = "/chatroom";
                }, 1000);

            } else {
                setRes({ message: result.message, type: "error" });
            }

        } catch (error) {
            setRes({ message: "Server Error!", type: "error" });
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 p-6">

            <div className="w-full max-w-md bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-8 text-white">

                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold">Skyline</h1>
                </div>

                {/* ================= LOGIN ================= */}
                {!isSignup && (
                    <>
                        <h2 className="text-2xl font-semibold mb-6 text-center">
                            Login
                        </h2>

                        <form onSubmit={handleLogin} className="space-y-5">

                            <input
                                type="email"
                                placeholder="Email"
                                name="email"
                                value={data.email}
                                onChange={handleChange}
                                className="w-full px-4 py-3 bg-white/20 rounded-xl"
                            />

                            <input
                                type="password"
                                placeholder="Password"
                                name="password"
                                value={data.password}
                                onChange={handleChange}
                                className="w-full px-4 py-3 bg-white/20 rounded-xl"
                            />

                            <button
                                type="submit"
                                className="w-full py-3 rounded-xl bg-white text-purple-700 font-semibold"
                            >
                                Login
                            </button>
                        </form>

                        <p className="text-center text-sm mt-6">
                            Don't have an account?
                            <span
                                onClick={() => setIsSignup(true)}
                                className="ml-2 underline cursor-pointer"
                            >
                                Create Account
                            </span>
                        </p>
                    </>
                )}

                {/* ================= SIGNUP ================= */}
                {isSignup && (
                    <>
                        <h2 className="text-2xl font-semibold mb-6 text-center">
                            Create Account
                        </h2>

                        <form onSubmit={handleSignup} className="space-y-5">

                            <input
                                type="text"
                                placeholder="Full Name"
                                name="name"
                                value={data.name}
                                onChange={handleChange}
                                className="w-full px-4 py-3 bg-white/20 rounded-xl"
                            />

                            <input
                                type="email"
                                placeholder="Email"
                                name="email"
                                value={data.email}
                                onChange={handleChange}
                                className="w-full px-4 py-3 bg-white/20 rounded-xl"
                            />

                            <input
                                type="password"
                                placeholder="Password"
                                name="password"
                                value={data.password}
                                onChange={handleChange}
                                className="w-full px-4 py-3 bg-white/20 rounded-xl"
                            />

                            {/* Profile Picture Upload */}
                            <div>
                                <label className="block mb-2 text-sm">Profile Picture</label>
                                <input
                                    type="file"
                                    name="pic"
                                    accept="image/*"
                                    value={data.pic}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2 bg-white/20 rounded-xl"
                                />
                            </div>

                            <button
                                type="submit"
                                className="w-full py-3 rounded-xl bg-white text-purple-700 font-semibold"
                            >
                                Sign Up
                            </button>
                        </form>

                        <p className="text-center text-sm mt-6">
                            Already have an account?
                            <span
                                onClick={() => setIsSignup(false)}
                                className="ml-2 underline cursor-pointer"
                            >
                                Login
                            </span>
                        </p>
                    </>
                )}
            </div>

            {/* RESPONSE MESSAGE */}
            {res.message && (
                <div className={`absolute top-5 right-5 px-4 py-2 rounded shadow text-white 
                    ${res.type === "success" ? "bg-green-500" : "bg-red-500"}`}>
                    {res.message}
                </div>
            )}
        </div>
    );
};

export default AuthPage;