import { useState } from "react";
import { Eye, EyeOff, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";

import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../firebase";
import { doc, setDoc } from "firebase/firestore";
import { db } from "../../firebase";

function SignUp() {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const [name, setName] = useState("");
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [signupSuccess, setSignupSuccess] = useState(false);

    const [errors, setErrors] = useState({});

    function validateForm() {
        const newErrors = {};

        if (!name.trim()) {
            newErrors.name = "Name is required";
        }

        if (!username.trim()) {
            newErrors.username = "Username is required";
        }

        if (!email.trim()) {
            newErrors.email = "Email is required";
        }

        if (password.length < 6) {
            newErrors.password = "Password must be at least 6 characters";
        }

        if (password !== confirmPassword) {
            newErrors.confirmPassword = "Passwords do not match";
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    }

    async function handleSignup(e) {
    e.preventDefault();

    const isValid = validateForm();

    if (!isValid) {
        return;
    }

    try {
        console.log("1. Creating Firebase account...");

        const userCredential = await createUserWithEmailAndPassword(
            auth,
            email,
            password
        );

        console.log("2. Authentication successful!");
        console.log(userCredential.user);

        const user = userCredential.user;

        console.log("3. Creating Firestore document...");

        await setDoc(doc(db, "users", user.uid), {
            name: name,
            username: username,
            email: email,
            avatar: "",
            online: true
        });

        console.log("4. Firestore document created!");

        setSignupSuccess(true);

    } catch (error) {
        console.log("SIGNUP ERROR:");
        console.log(error);
        console.log("CODE:", error.code);
        console.log("MESSAGE:", error.message);
    }
}

    if (signupSuccess) {
        return (
            <div className="min-h-screen bg-chat-bg flex items-center justify-center px-6 py-10 font-montserrat">
                <div className="w-full max-w-md">
                    <div className="bg-chat-surface border border-chat-border rounded-2xl p-8 shadow-sm text-center">

                        <div className="w-14 h-14 mx-auto mb-5 rounded-full bg-vibrant-indigo text-white flex items-center justify-center">
                            ✓
                        </div>

                        <h1 className="font-heading text-2xl font-semibold text-text-main">
                            Account created successfully!
                        </h1>

                        <p className="text-sm text-text-muted mt-2">
                            Your JahChat account has been created.
                        </p>

                        <Link
                            to="/login"
                            className="inline-block mt-6 py-3 px-6 rounded-lg bg-vibrant-indigo text-white font-medium transition hover:bg-vibrant-purple"
                        >
                            Continue to sign in
                        </Link>

                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-chat-bg flex items-center justify-center px-6 py-10 font-montserrat">

            <div className="w-full max-w-md">

                {/* Logo / Brand */}
                <div className="flex flex-col items-center mb-8">
                    <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-vibrant-indigo text-white mb-4">
                        <MessageCircle className="w-6 h-6" />
                    </div>
                    <h1 className="font-heading text-3xl font-bold tracking-tight text-text-main">
                        JahChat
                    </h1>
                    <p className="text-sm text-text-muted mt-2">
                        Create an account and start chatting.
                    </p>
                </div>


                {/* Form Card */}
                <div className="bg-chat-surface border border-chat-border rounded-2xl p-8 shadow-sm">
                    <div className="mb-7">
                        <h2 className="font-heading text-xl font-semibold text-text-main">
                            Create account
                        </h2>
                        <p className="text-sm text-text-muted mt-1">
                            Enter your details below to get started.
                        </p>
                    </div>


                    <form className="flex flex-col gap-5" onSubmit={handleSignup}>
                        {/* Full Name */}
                        <div className="flex flex-col gap-2">
                            <label htmlFor="signup-name" className="text-sm font-medium text-text-main">
                                Full name
                            </label>
                            <input id="signup-name" type="text"
                                placeholder="Jason Hassan"
                                className="w-full px-4 py-3 rounded-lg border border-chat-border bg-chat-bg text-text-main placeholder:text-text-muted outline-none transition focus:border-vibrant-indigo focus:ring-2 focus:ring-vibrant-indigo/10"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                            />

                            {errors.name && (
                                <p className="text-xs text-accent-badge">
                                    {errors.name}
                                </p>
                            )}
                        </div>

                        {/* Username */}
                        <div className="flex flex-col gap-2">
                            <label htmlFor="signup-username" className="text-sm font-medium text-text-main">
                                Username
                            </label>
                            <input id="signup-username" type="text"
                                placeholder="@jason"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                className="w-full px-4 py-3 rounded-lg border border-chat-border bg-chat-bg text-text-main placeholder:text-text-muted outline-none transition focus:border-vibrant-indigo focus:ring-2 focus:ring-vibrant-indigo/10"
                            />

                            {errors.username && (
                                <p className="text-xs text-accent-badge">
                                    {errors.username}
                                </p>
                            )}
                        </div>


                        {/* Email */}
                        <div className="flex flex-col gap-2">
                            <label htmlFor="signup-email" className="text-sm font-medium text-text-main">
                                Email address
                            </label>
                            <input id="signup-email" type="email"
                                placeholder="you@example.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full px-4 py-3 rounded-lg border border-chat-border bg-chat-bg text-text-main placeholder:text-text-muted outline-none transition focus:border-vibrant-indigo focus:ring-2 focus:ring-vibrant-indigo/10"
                            />

                            {errors.email && (
                                <p className="text-xs text-accent-badge">
                                    {errors.email}
                                </p>
                            )}
                        </div>

                        {/* Password */}
                        <div className="flex flex-col gap-2">
                            <label htmlFor="signup-password" className="text-sm font-medium text-text-main">
                                Password
                            </label>

                            <div className="relative">
                                <input id="signup-password" type={showPassword ? "text" : "password"}
                                    placeholder="Create a password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full px-4 py-3 pr-12 rounded-lg border border-chat-border bg-chat-bg text-text-main placeholder:text-text-muted outline-none transition focus:border-vibrant-indigo focus:ring-2 focus:ring-vibrant-indigo/10"
                                />

                                {errors.password && (
                                    <p className="text-xs text-accent-badge">
                                        {errors.password}
                                    </p>
                                )}

                                <button type="button" onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-main transition">
                                    {showPassword ? (
                                        <EyeOff className="w-5 h-5" />
                                    ) : (
                                        <Eye className="w-5 h-5" />
                                    )}
                                </button>
                            </div>
                        </div>

                        {/* Confirm Password */}
                        <div className="flex flex-col gap-2">
                            <label htmlFor="signup-confirm-password" className="text-sm font-medium text-text-main">
                                Confirm password
                            </label>

                            <div className="relative">
                                <input id="signup-confirm-password"
                                    type={showConfirmPassword ? "text" : "password"}
                                    placeholder="Confirm your password"
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    className="w-full px-4 py-3 pr-12 rounded-lg border border-chat-border bg-chat-bg text-text-main placeholder:text-text-muted outline-none transition focus:border-vibrant-indigo focus:ring-2 focus:ring-vibrant-indigo/10"
                                />

                                {errors.confirmPassword && (
                                    <p className="text-xs text-accent-badge">
                                        {errors.confirmPassword}
                                    </p>
                                )}

                                <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-main transition"
                                >
                                    {showConfirmPassword ? (
                                        <EyeOff className="w-5 h-5" />
                                    ) : (
                                        <Eye className="w-5 h-5" />
                                    )}
                                </button>
                            </div>
                        </div>

                        {/* Sign Up Button */}
                        <button type="submit"
                            className="w-full py-3 rounded-lg bg-vibrant-indigo text-white font-medium transition hover:bg-vibrant-purple active:scale-[0.99]">
                            Create account
                        </button>
                    </form>


                    {/* Sign In */}
                    <div className="flex items-center justify-center gap-1 mt-7 text-sm">
                        <p className="text-text-muted">
                            Already have an account?
                        </p>

                        <Link to="/login" className="font-medium text-vibrant-indigo hover:text-vibrant-purple transition">
                            Sign in
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default SignUp;