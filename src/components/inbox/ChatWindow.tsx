"use client";

import {
    useMemo,
    useEffect,
    useRef,
} from "react";

import {
    Bot,
    MoreVertical,
} from "lucide-react";

import { useInbox } from "@/src/contexts/InboxContext";

import MessageBubble from "@/src/components/inbox/MessageBubble";
import MessageInput from "@/src/components/inbox/MessageInput";

export default function ChatWindow() {

    const {
        selectedConversation,
        messages,
        typing,
    } = useInbox();

    // ================= Filter Messages =================

    const conversationMessages = useMemo(() => {

        return messages.filter(

            (message) =>

                message.conversationId ===
                selectedConversation.id

        );

    }, [messages, selectedConversation]);

    // ================= Auto Scroll =================

    const bottomRef = useRef<HTMLDivElement>(null);

    useEffect(() => {

        bottomRef.current?.scrollIntoView({

            behavior: "smooth",

        });

    }, [conversationMessages, typing]);

    return (

        <div className="flex h-full min-h-0 flex-col bg-zinc-950">

            {/* ================= Header ================= */}

            <div className="flex h-20 shrink-0 items-center justify-between border-b border-zinc-800 px-6">

                <div className="flex items-center gap-4">

                    <div className="relative">

                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-blue-500 text-lg font-bold text-white">

                            {selectedConversation.name.charAt(0)}

                        </div>

                        {selectedConversation.online && (

                            <div className="absolute bottom-0 right-0 h-4 w-4 rounded-full border-2 border-zinc-950 bg-green-500"></div>

                        )}

                    </div>

                    <div>

                        <h2 className="text-lg font-semibold text-white">

                            {selectedConversation.name}

                        </h2>

                        <p className="text-sm capitalize text-zinc-400">

                            {selectedConversation.channel} •{" "}
                            {selectedConversation.online
                                ? "Online"
                                : "Offline"}

                        </p>

                    </div>

                </div>

                <div className="flex items-center gap-3">

                    <button className="flex items-center gap-2 rounded-xl bg-violet-600 px-4 py-2 text-white transition hover:bg-violet-700">

                        <Bot size={18} />

                        AI Reply

                    </button>

                    <button className="rounded-xl p-3 transition hover:bg-zinc-800">

                        <MoreVertical className="text-zinc-400" />

                    </button>

                </div>

            </div>

            {/* ================= Messages ================= */}

            <div
                className="
                    flex-1
                    min-h-0
                    overflow-y-auto
                    space-y-5
                    bg-[radial-gradient(circle_at_center,#27272a_1px,transparent_1px)]
                    bg-[size:24px_24px]
                    p-6
                "
            >

                {conversationMessages.length > 0 ? (

                    conversationMessages.map((message) => (

                        <MessageBubble
                            key={message.id}
                            sender={message.sender}
                            message={message.message}
                            time={message.time}
                        />

                    ))

                ) : (

                    <div className="flex h-full items-center justify-center">

                        <div className="text-center">

                            <Bot
                                size={50}
                                className="mx-auto mb-4 text-zinc-700"
                            />

                            <h3 className="text-lg font-semibold text-zinc-300">

                                No Messages

                            </h3>

                            <p className="mt-2 text-sm text-zinc-500">

                                Start chatting with this customer.

                            </p>

                        </div>

                    </div>

                )}

                {typing && (

                    <div className="flex items-center gap-3">

                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-violet-600">

                            <Bot
                                size={18}
                                className="text-white"
                            />

                        </div>

                        <div className="rounded-2xl bg-zinc-800 px-5 py-3">

                            <div className="flex gap-1">

                                <span className="h-2 w-2 animate-bounce rounded-full bg-zinc-400"></span>

                                <span
                                    className="h-2 w-2 animate-bounce rounded-full bg-zinc-400"
                                    style={{
                                        animationDelay: "0.2s",
                                    }}
                                ></span>

                                <span
                                    className="h-2 w-2 animate-bounce rounded-full bg-zinc-400"
                                    style={{
                                        animationDelay: "0.4s",
                                    }}
                                ></span>

                            </div>

                        </div>

                    </div>

                )}

                {/* Auto Scroll Target */}

                <div ref={bottomRef} />

            </div>

            {/* ================= Input ================= */}

            <MessageInput />

        </div>

    );

}