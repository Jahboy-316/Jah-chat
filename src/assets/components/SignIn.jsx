import { useState } from "react";
import { Eye, EyeOff, MessageCircle } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../firebase";

function SignIn() {
    const [showPassword, setShowPassword] = useState(false);

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const navigate = useNavigate();

    async function handleSignin(e) {
        e.preventDefault();

        setError("");

        if (!email || !password) {
            setError("Please enter your email and password.");
            return;
        }

        try {
            await signInWithEmailAndPassword(
                auth,
                email,
                password
            );

            console.log("Login successful!");
            navigate("/home");

        } catch (error) {
            console.log(error);
            setError("Invalid email or password.");
        }
    }

    return (
        <div className="min-h-screen bg-chat-bg flex items-center justify-center px-6 py-10 font-montserrat">

            <div className="w-full max-w-md">
                <div className="flex flex-col items-center mb-8">
                    <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-vibrant-indigo text-white mb-4">
                        <MessageCircle className="w-6 h-6" />
                    </div>
                    <h1 className="font-heading text-3xl font-bold tracking-tight text-text-main">
                        JahChat
                    </h1>
                    <p className="text-sm text-text-muted mt-2">
                        Welcome back. Sign in to continue.
                    </p>
                </div>


                {/* Form Card */}
                <div className="bg-chat-surface border border-chat-border rounded-2xl p-8 shadow-sm">
                    <div className="mb-7">
                        <h2 className="font-heading text-xl font-semibold text-text-main">
                            Sign in
                        </h2>
                        <p className="text-sm text-text-muted mt-1">
                            Enter your details below.
                        </p>
                    </div>

                    <form className="flex flex-col gap-5" onSubmit={handleSignin}>
                        {/* Email */}
                        <div className="flex flex-col gap-2">
                            <label htmlFor="signin-email" className="text-sm font-medium text-text-main">
                                Email address
                            </label>

                            <input id="signin-email" type="email" placeholder="you@example.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full px-4 py-3 rounded-lg border border-chat-border bg-chat-bg text-text-main placeholder:text-text-muted outline-none transition focus:border-vibrant-indigo focus:ring-2 focus:ring-vibrant-indigo/10"
                            />
                            <p className="text-xs text-accent-badge hidden">
                                Please enter a valid email address.
                            </p>
                        </div>

                        {/* Password */}
                        <div className="flex flex-col gap-2">
                            <div className="flex items-center justify-between">
                                <label htmlFor="signin-password" className="text-sm font-medium text-text-main">
                                    Password
                                </label>

                                <button type="button"
                                    className="text-xs font-medium text-vibrant-indigo hover:text-vibrant-purple transition">
                                    Forgot password?
                                </button>
                            </div>

                            <div className="relative">
                                <input id="signin-password" type={showPassword ? "text" : "password"} placeholder="Enter your password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full px-4 py-3 pr-12 rounded-lg border border-chat-border bg-chat-bg text-text-main placeholder:text-text-muted outline-none transition focus:border-vibrant-indigo focus:ring-2 focus:ring-vibrant-indigo/10"
                                />

                                <button type="button" onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-main transition">
                                    {showPassword ? (
                                        <EyeOff className="w-5 h-5" />
                                    ) : (
                                        <Eye className="w-5 h-5" />
                                    )}
                                </button>
                            </div>
                            <p className="text-xs text-accent-badge hidden">
                                Incorrect password.
                            </p>
                        </div>

                        {/* Error message */}
                        {error && (
                            <p className="text-sm text-accent-badge">
                                {error}
                            </p>
                        )}

                        {/* Sign In Button */}
                        <button type="submit"
                            className="w-full py-3 rounded-lg bg-vibrant-indigo text-white font-medium transition hover:bg-vibrant-purple active:scale-[0.99]">
                            Sign in
                        </button>
                    </form>

                    {/* Sign Up */}
                    <div className="flex items-center justify-center gap-1 mt-7 text-sm">
                        <p className="text-text-muted"> Don't have an account?</p>

                        <Link to="/signup"
                            className="font-medium text-vibrant-indigo hover:text-vibrant-purple transition">
                            Sign up
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default SignIn;