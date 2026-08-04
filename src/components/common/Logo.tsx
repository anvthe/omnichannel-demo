export default function Logo() {
    return (
        <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-violet-600 to-blue-500 flex items-center justify-center text-white font-bold">
                AI
            </div>

            <div>
                <h2 className="text-white font-bold text-lg">
                    OmniFlow
                </h2>

                <p className="text-xs text-zinc-400">
                    AI Omnichannel
                </p>
            </div>
        </div>
    );
}