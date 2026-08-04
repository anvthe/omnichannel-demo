const chats = [
    {
        name: "John Doe",
        message: "Need information about my order.",
        time: "2 min ago",
    },
    {
        name: "Sarah",
        message: "Can I change delivery address?",
        time: "10 min ago",
    },
    {
        name: "Alex",
        message: "Thanks for your support.",
        time: "25 min ago",
    },
];

export default function RecentConversation() {
    return (
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
            <h2 className="text-white text-lg font-semibold mb-4">
                Recent Conversations
            </h2>

            <div className="space-y-4">
                {chats.map((chat) => (
                    <div
                        key={chat.name}
                        className="border-b border-zinc-800 pb-3"
                    >
                        <div className="flex justify-between">
                            <h3 className="text-white font-medium">
                                {chat.name}
                            </h3>

                            <span className="text-xs text-zinc-500">
                {chat.time}
              </span>
                        </div>

                        <p className="text-zinc-400 text-sm mt-1">
                            {chat.message}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
}