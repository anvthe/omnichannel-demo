"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";

import ConversationCard from "./ConversationCard";
import { useInbox } from "@/src/contexts/InboxContext";

export default function ConversationList() {

    const {
        conversationList,
        selectedConversation,
        setSelectedConversation,
    } = useInbox();

    const [search, setSearch] = useState("");

    const filteredConversations = useMemo(() => {

        if (!search.trim()) return conversationList;

        return conversationList.filter((conversation) =>
            conversation.name
                .toLowerCase()
                .includes(search.toLowerCase())
        );

    }, [search, conversationList]);

    return (

        <aside className="flex h-full min-h-0 flex-col border-r border-zinc-800 bg-zinc-950">

            {/* Header */}

            <div className="shrink-0 border-b border-zinc-800 p-5">

                <h2 className="text-xl font-bold text-white">
                    Inbox
                </h2>

                <p className="mt-1 text-sm text-zinc-500">
                    {filteredConversations.length} Conversations
                </p>

                <div className="relative mt-5">

                    <Search
                        size={18}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500"
                    />

                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search customer..."
                        className="w-full rounded-xl border border-zinc-800 bg-zinc-900 py-3 pl-11 pr-4 text-sm text-white placeholder:text-zinc-500 outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20"
                    />

                </div>

            </div>

            {/* Conversation List */}

            <div className="flex-1 space-y-3 overflow-y-auto p-4">

                {filteredConversations.length > 0 ? (

                    filteredConversations.map((conversation) => (

                        <ConversationCard
                            key={conversation.id}
                            conversation={conversation}
                            active={
                                selectedConversation.id === conversation.id
                            }
                            onClick={() =>
                                setSelectedConversation(conversation)
                            }
                        />

                    ))

                ) : (

                    <div className="flex h-40 items-center justify-center rounded-xl border border-dashed border-zinc-800">

                        <p className="text-sm text-zinc-500">
                            No conversation found
                        </p>

                    </div>

                )}

            </div>

        </aside>

    );
}