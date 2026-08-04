const channels = [
    {
        name: "Facebook",
        count: 245,
    },
    {
        name: "Instagram",
        count: 156,
    },
    {
        name: "WhatsApp",
        count: 490,
    },
    {
        name: "Website",
        count: 98,
    },
];

export default function ChannelCard() {
    return (
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
            <h2 className="text-white text-lg font-semibold mb-4">
                Channel Overview
            </h2>

            <div className="space-y-4">
                {channels.map((channel) => (
                    <div
                        key={channel.name}
                        className="flex justify-between"
                    >
            <span className="text-zinc-300">
              {channel.name}
            </span>

                        <span className="text-violet-400 font-semibold">
              {channel.count}
            </span>
                    </div>
                ))}
            </div>
        </div>
    );
}