"use client";

import { useRouter } from "next/navigation";

export default function LoginForm() {
    const router = useRouter();

    return (
        <div className="w-full max-w-[400px]">

            {/* Logo */}

            <div className="mb-6">

                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-black text-lg font-bold text-white shadow-xl">

                    AI

                </div>

            </div>

            {/* Heading */}

            <h1 className="text-4xl font-bold tracking-tight text-zinc-900">

                Welcome back

            </h1>

            <p className="mt-3 text-base text-zinc-500">

                Sign in to access your omnichannel workspace.

            </p>

            {/* Form */}

            <div className="mt-8 space-y-5">

                <div>

                    <label className="mb-2 block text-sm font-medium text-zinc-700">

                        Email

                    </label>

                    <input
                        disabled
                        placeholder="company@email.com"
                        className="
                            h-12
                            w-full
                            rounded-xl
                            border
                            border-zinc-300
                            bg-white
                            px-4
                            text-sm
                            outline-none
                        "
                    />

                </div>

                <div>

                    <label className="mb-2 block text-sm font-medium text-zinc-700">

                        Password

                    </label>

                    <input
                        disabled
                        type="password"
                        placeholder="••••••••"
                        className="
                            h-12
                            w-full
                            rounded-xl
                            border
                            border-zinc-300
                            bg-white
                            px-4
                            text-sm
                            outline-none
                        "
                    />

                </div>

                {/* Login */}

                <button
                    disabled
                    className="
                        h-12
                        w-full
                        cursor-not-allowed
                        rounded-xl
                        bg-zinc-200
                        text-sm
                        font-medium
                        text-zinc-500
                    "
                >

                    Login (Backend Required)

                </button>

                {/* Divider */}

                <div className="relative">

                    <div className="absolute inset-0 flex items-center">

                        <div className="w-full border-t border-zinc-300"></div>

                    </div>

                    <div className="relative flex justify-center">

                        <span className="bg-[#fafafa] px-3 text-xs text-zinc-500">

                            OR

                        </span>

                    </div>

                </div>

                {/* Guest */}

                <button
                    onClick={() => router.push("/dashboard")}
                    className="
                        h-12
                        w-full
                        rounded-xl
                        bg-black
                        text-sm
                        font-semibold
                        text-white
                        transition
                        hover:bg-zinc-800
                    "
                >

                    Continue as Guest

                </button>

            </div>

            <p className="mt-6 text-center text-xs leading-6 text-zinc-500">

                Authentication will be enabled after Spring Boot backend integration.

            </p>

        </div>
    );
}