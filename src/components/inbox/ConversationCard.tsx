"use client";

import { MessageCircle, Phone } from "lucide-react";
import { Conversation } from "@/src/types/conversation";

interface Props {
    conversation: Conversation;
    active: boolean;
    onClick: () => void;
}

export default function ConversationCard({
                                             conversation,
                                             active,
                                             onClick,
                                         }: Props) {

    const {
        name,
        message,
        time,
        unread,
        online,
        channel,
    } = conversation;

    return (

        <div
            onClick={onClick}
            className={`group cursor-pointer rounded-2xl border p-4 transition-all duration-200

            ${
                active
                    ? "border-violet-500 bg-violet-500/10"
                    : "border-transparent hover:border-zinc-700 hover:bg-zinc-800/60"
            }`}
        >

            <div className="flex gap-4">

                <div className="relative">

                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-blue-500 font-bold text-white">

                        {name.charAt(0)}

                    </div>

                    {online && (

                        <div className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-zinc-900 bg-green-500"></div>

                    )}

                </div>

                <div className="flex-1 overflow-hidden">

                    <div className="flex justify-between">

                        <h3 className="truncate font-semibold text-white">
                            {name}
                        </h3>

                        <span className="text-xs text-zinc-500">
                            {time}
                        </span>

                    </div>

                    <p className="mt-1 truncate text-sm text-zinc-400">
                        {message}
                    </p>

                    <div className="mt-3 flex items-center justify-between">

                        <div className="flex gap-2">

                            {channel === "whatsapp" && (

                                <div className="rounded-full bg-green-600/20 p-2">

                                    <Phone
                                        size={14}
                                        className="text-green-400"
                                    />

                                </div>

                            )}

                            {channel === "facebook" && (

                                <div className="rounded-full bg-blue-600/20 p-2">

                                    <MessageCircle
                                        size={14}
                                        className="text-blue-400"
                                    />

                                </div>

                            )}

                            {channel === "website" && (

                                <div className="rounded-full bg-orange-600/20 p-2">

                                    🌐

                                </div>

                            )}

                        </div>

                        {unread > 0 && (

                            <div className="flex h-6 min-w-[24px] items-center justify-center rounded-full bg-violet-600 px-2 text-xs font-bold text-white">

                                {unread}

                            </div>

                        )}

                    </div>

                </div>

            </div>

        </div>

    );
}