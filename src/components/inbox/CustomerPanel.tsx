"use client";

import {
    Phone,
    Mail,
    MapPin,
    MessageCircle,
    ShoppingBag,
    Bot,
    Clock,
} from "lucide-react";

import { useInbox } from "@/src/contexts/InboxContext";

export default function CustomerPanel() {
    const { selectedConversation } = useInbox();

    return (
        <aside className="flex h-full flex-col border-l border-zinc-800 bg-zinc-950">

            {/* ================= Profile ================= */}

            <div className="border-b border-zinc-800 p-6">
                <div className="flex flex-col items-center">

                    <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 text-3xl font-bold text-white">
                        {selectedConversation.name.charAt(0)}
                    </div>

                    <h2 className="mt-4 text-xl font-bold text-white">
                        {selectedConversation.name}
                    </h2>

                    <p className="mt-1 text-sm text-zinc-400">
                        Premium Customer
                    </p>

                </div>
            </div>

            {/* ================= Scroll Area ================= */}

            <div className="flex-1 space-y-6 overflow-y-auto p-6">

                {/* Quick Actions */}

                <section>

                    <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-zinc-500">
                        Quick Actions
                    </h3>

                    <div className="grid grid-cols-2 gap-3">

                        <button className="flex items-center justify-center gap-2 rounded-xl bg-white p-3 text-black transition hover:bg-violet-600 hover:text-white">
                            <Phone size={18} />
                            Call
                        </button>

                        <button className="flex items-center justify-center gap-2 rounded-xl bg-white p-3 text-black transition hover:bg-violet-600 hover:text-white">
                            <Mail size={18} />
                            Email
                        </button>

                        <button className="flex items-center justify-center gap-2 rounded-xl bg-white p-3 text-black transition hover:bg-violet-600 hover:text-white">
                            <MessageCircle size={18} />
                            Chat
                        </button>

                        <button className="flex items-center justify-center gap-2 rounded-xl bg-white p-3 text-black transition hover:bg-violet-600 hover:text-white">
                            <ShoppingBag size={18} />
                            Orders
                        </button>

                    </div>

                </section>

                {/* Contact */}

                <section>

                    <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-zinc-500">
                        Contact Information
                    </h3>

                    <div className="space-y-4">

                        <div className="flex gap-3">

                            <Mail className="text-violet-400" size={18} />

                            <div>

                                <p className="text-xs text-zinc-500">
                                    Email
                                </p>

                                <p className="text-sm text-white">
                                    {selectedConversation.email ??
                                        "john@example.com"}
                                </p>

                            </div>

                        </div>

                        <div className="flex gap-3">

                            <Phone className="text-violet-400" size={18} />

                            <div>

                                <p className="text-xs text-zinc-500">
                                    Phone
                                </p>

                                <p className="text-sm text-white">
                                    {selectedConversation.phone ??
                                        "+8801700000000"}
                                </p>

                            </div>

                        </div>

                        <div className="flex gap-3">

                            <MapPin className="text-violet-400" size={18} />

                            <div>

                                <p className="text-xs text-zinc-500">
                                    Location
                                </p>

                                <p className="text-sm text-white">
                                    {selectedConversation.location ??
                                        "Dhaka, Bangladesh"}
                                </p>

                            </div>

                        </div>

                    </div>

                </section>

                {/* Tags */}

                <section>

                    <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-zinc-500">
                        Customer Tags
                    </h3>

                    <div className="flex flex-wrap gap-2">

            <span className="rounded-full bg-violet-600 px-3 py-1 text-sm text-white">
              VIP
            </span>

                        <span className="rounded-full bg-green-600 px-3 py-1 text-sm text-white">
              Returning
            </span>

                        <span className="rounded-full bg-blue-600 px-3 py-1 text-sm text-white">
              {selectedConversation.channel}
            </span>

                    </div>

                </section>

                {/* Orders */}

                <section>

                    <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-zinc-500">
                        Recent Orders
                    </h3>

                    <div className="space-y-3">

                        <div className="rounded-xl bg-zinc-900 p-4">

                            <div className="flex justify-between">

                <span className="text-white">
                  #45879
                </span>

                                <span className="text-green-400">
                  Delivered
                </span>

                            </div>

                        </div>

                        <div className="rounded-xl bg-zinc-900 p-4">

                            <div className="flex justify-between">

                <span className="text-white">
                  #45801
                </span>

                                <span className="text-yellow-400">
                  Processing
                </span>

                            </div>

                        </div>

                    </div>

                </section>

                {/* AI Insight */}

                <section className="rounded-2xl border border-violet-600/30 bg-violet-600/10 p-5">

                    <div className="flex items-center gap-2">

                        <Bot className="text-violet-400" />

                        <h3 className="font-semibold text-white">
                            AI Insight
                        </h3>

                    </div>

                    <p className="mt-3 text-sm leading-6 text-zinc-300">
                        {selectedConversation.name} is a loyal customer.
                        Average response time is under 2 minutes.
                        AI recommends priority support.
                    </p>

                    <div className="mt-4 flex items-center gap-2 text-sm text-zinc-400">

                        <Clock size={16} />

                        Updated just now

                    </div>

                </section>

            </div>

        </aside>
    );
}