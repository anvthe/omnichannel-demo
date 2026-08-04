import MainLayout from "@/src/components/layout/MainLayout";
import StatCard from "@/src/components/dashboard/StatCard";
import RecentConversation from "@/src/components/dashboard/RecentConversation";
import ChannelCard from "@/src/components/dashboard/ChannelCard";

export default function DashboardPage() {
    return (
        <MainLayout>
            <div className="space-y-6">

                <div>
                    <h1 className="text-3xl font-bold text-white">
                        Dashboard
                    </h1>

                    <p className="text-zinc-400 mt-1">
                        Welcome back! Here's today's overview.
                    </p>
                </div>

                <div className="grid grid-cols-4 gap-5">

                    <StatCard
                        title="Total Chats"
                        value="2,350"
                        color="text-green-400"
                    />

                    <StatCard
                        title="Active Users"
                        value="485"
                        color="text-blue-400"
                    />

                    <StatCard
                        title="AI Response Rate"
                        value="94%"
                        color="text-violet-400"
                    />

                    <StatCard
                        title="Open Tickets"
                        value="26"
                        color="text-red-400"
                    />

                </div>

                <div className="grid grid-cols-2 gap-6">

                    <RecentConversation />

                    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
                        <h2 className="text-white text-lg font-semibold">
                            AI Performance
                        </h2>

                        <div className="flex items-center justify-center h-72 text-zinc-500">
                            Chart Coming Soon
                        </div>
                    </div>

                </div>

                <ChannelCard />

            </div>
        </MainLayout>
    );
}