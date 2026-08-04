"use client";

import { useState } from "react";

import {
    Send,
    Sparkles,
    Smile,
    Paperclip,
    Mic,
} from "lucide-react";

import { useInbox } from "@/src/contexts/InboxContext";

export default function MessageInput() {

    const {
        selectedConversation,
        setMessages,
        setTyping,
        setConversationList,
    } = useInbox();

    const [text, setText] = useState("");


    function generateAIReply(message: string): string {

        const text = message.toLowerCase();

        if (text.includes("refund")) {

            return "Sure. Please share your Order ID so I can help with the refund process.";

        }

        if (text.includes("delivery")) {

            return "Your order is currently in transit and should arrive within 2-3 business days.";

        }

        if (text.includes("order")) {

            return "Could you please provide your Order ID?";

        }

        if (text.includes("price")) {

            return "Please let me know which product you're asking about.";

        }

        if (text.includes("hello") || text.includes("hi")) {

            return "Hello 👋 How can I assist you today?";

        }

        return "Thanks for your message. Our AI assistant is here to help you.";
    }


    const sendMessage = () => {

        if (!text.trim()) return;

        const userMessage = text;

        const currentTime = new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
        });

        // User Message

        setMessages((prev) => [

            ...prev,

            {
                id: Date.now(),
                conversationId: selectedConversation.id,
                sender: "me",
                message: userMessage,
                time: currentTime,
            },

        ]);

        // Conversation Preview Update

        setConversationList((prev) =>

            prev.map((item) =>

                item.id === selectedConversation.id
                    ? {
                        ...item,
                        message: userMessage,
                        time: "Now",
                    }
                    : item

            )

        );

        setText("");

        setTyping(true);

        setTimeout(() => {

            const aiReply = generateAIReply(userMessage);

            const replyTime = new Date().toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
            });

            setMessages((prev) => [

                ...prev,

                {
                    id: Date.now() + 1,
                    conversationId: selectedConversation.id,
                    sender: "customer",
                    message: aiReply,
                    time: replyTime,
                },

            ]);

            // Conversation Preview Update Again

            setConversationList((prev) =>

                prev.map((item) =>

                    item.id === selectedConversation.id
                        ? {
                            ...item,
                            message: aiReply,
                            time: "Now",
                        }
                        : item

                )

            );

            setTyping(false);

        }, 2000);

    };

    return (

        <div className="border-t border-zinc-800 bg-zinc-950 p-4">

            {/* Quick Replies */}

            <div className="mb-4 flex flex-wrap gap-2">

                {[
                    "Order Status",
                    "Refund",
                    "Delivery",
                    "Discount",
                ].map((item) => (

                    <button
                        key={item}
                        onClick={() => setText(item)}
                        className="rounded-full border border-zinc-700 bg-zinc-900 px-4 py-2 text-sm text-zinc-300 transition hover:border-violet-500 hover:bg-violet-600 hover:text-white"
                    >
                        {item}
                    </button>

                ))}

            </div>

            {/* Input */}

            <div className="flex items-center gap-3 rounded-2xl border border-zinc-800 bg-zinc-900 px-3 py-2">

                <Smile
                    size={20}
                    className="cursor-pointer text-zinc-500 hover:text-white"
                />

                <Paperclip
                    size={20}
                    className="cursor-pointer text-zinc-500 hover:text-white"
                />

                <Mic
                    size={20}
                    className="cursor-pointer text-zinc-500 hover:text-white"
                />

                <input
                    value={text}
                    onChange={(e) =>
                        setText(e.target.value)
                    }
                    onKeyDown={(e) => {

                        if (e.key === "Enter") {

                            sendMessage();

                        }

                    }}
                    className="flex-1 bg-transparent px-2 text-white outline-none placeholder:text-zinc-500"
                    placeholder="Type your message..."
                />

                <button className="rounded-xl p-3 transition hover:bg-zinc-800">

                    <Sparkles className="text-violet-400" />

                </button>

                <button
                    onClick={sendMessage}
                    className="rounded-xl bg-violet-600 p-3 transition hover:bg-violet-700"
                >

                    <Send className="text-white" />

                </button>

            </div>

        </div>

    );
}