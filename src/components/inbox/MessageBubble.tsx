"use client";

import { CheckCheck } from "lucide-react";

interface MessageBubbleProps {
    message: string;
    sender: "me" | "customer";
    time: string;
}

export default function MessageBubble({
                                          message,
                                          sender,
                                          time,
                                      }: MessageBubbleProps) {
    const isMe = sender === "me";

    return (
        <div
            className={`flex w-full ${
                isMe ? "justify-end" : "justify-start"
            }`}
        >
            <div className="max-w-[75%]">

                {/* Bubble */}

                <div
                    className={`relative rounded-2xl px-5 py-3 shadow-md transition-all duration-300

                    ${
                        isMe
                            ? "rounded-br-md bg-gradient-to-r from-violet-600 to-indigo-600 text-white"
                            : "rounded-bl-md border border-zinc-800 bg-zinc-900 text-zinc-100"
                    }`}
                >
                    <p className="text-sm leading-7">
                        {message}
                    </p>
                </div>

                {/* Footer */}

                <div
                    className={`mt-2 flex items-center gap-2 text-xs text-zinc-500

                    ${
                        isMe
                            ? "justify-end"
                            : "justify-start"
                    }`}
                >
                    <span>{time}</span>

                    {isMe && (
                        <CheckCheck
                            size={14}
                            className="text-blue-400"
                        />
                    )}
                </div>

            </div>
        </div>
    );
}