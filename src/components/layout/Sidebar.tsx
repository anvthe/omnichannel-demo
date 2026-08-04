"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import Logo from "@/src/components/common/Logo";

import {
    LayoutDashboard,
    MessageSquare,
    Users,
    ShoppingCart,
    BarChart3,
    Settings,
} from "lucide-react";

const menus = [
    {
        name: "Dashboard",
        href: "/dashboard",
        icon: LayoutDashboard,
    },
    {
        name: "Inbox",
        href: "/inbox",
        icon: MessageSquare,
    },
    {
        name: "Customers",
        href: "/customers",
        icon: Users,
    },
    {
        name: "Orders",
        href: "/orders",
        icon: ShoppingCart,
    },
    {
        name: "Analytics",
        href: "/analytics",
        icon: BarChart3,
    },
    {
        name: "Settings",
        href: "/settings",
        icon: Settings,
    },
];

export default function Sidebar() {

    const pathname = usePathname();

    return (

        <aside className="flex h-screen w-64 flex-col border-r border-zinc-800 bg-zinc-950 text-white">

            {/* Logo */}

            <div className="flex h-20 items-center border-b border-zinc-800 px-6">

                <Logo />

            </div>

            {/* Menu */}

            <nav className="flex-1 space-y-2 overflow-y-auto px-4 py-5">

                {menus.map((item) => {

                    const Icon = item.icon;

                    const active =
                        pathname === item.href ||
                        pathname.startsWith(item.href + "/");

                    return (

                        <Link
                            key={item.name}
                            href={item.href}
                            className={`group flex items-center gap-3 rounded-xl px-4 py-3 transition-all duration-200

                                ${
                                active
                                    ? "bg-violet-600 text-white shadow-lg"
                                    : "text-zinc-400 hover:bg-zinc-800 hover:text-white"
                            }
                            `}
                        >

                            <Icon size={20} />

                            <span className="font-medium">

                                {item.name}

                            </span>

                        </Link>

                    );

                })}

            </nav>

            {/* Bottom Card */}

            <div className="border-t border-zinc-800 p-5">

                <div className="rounded-2xl border border-violet-500/20 bg-gradient-to-br from-violet-600/20 to-indigo-600/10 p-4">

                    <h3 className="font-semibold text-white">

                        AI Assistant

                    </h3>

                    <p className="mt-2 text-sm text-zinc-400">

                        GPT-powered Smart Customer Support

                    </p>

                    <button className="mt-4 w-full rounded-xl bg-violet-600 py-2 text-sm font-semibold transition hover:bg-violet-700">

                        Open AI Copilot

                    </button>

                </div>

            </div>

        </aside>

    );

}