import LoginForm from "@/src/components/auth/LoginForm";

export default function LoginPage() {
    return (
        <main className="min-h-screen bg-white">

            <div className="grid min-h-screen lg:grid-cols-2">

                {/* LEFT */}

                <section className="relative hidden overflow-hidden bg-[#09090b] lg:flex">

                    {/* Background */}

                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#3b82f620,transparent_55%)]" />

                    <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent,#000)]" />

                    {/* Content */}

                    <div className="relative z-10 flex flex-col justify-between p-14">

                        <div>

                            <div className="inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-zinc-300 backdrop-blur">

                                Omnichannel AI Platform

                            </div>

                        </div>

                        <div className="max-w-xl">

                            <h1 className="text-6xl font-bold tracking-tight leading-[1.05] text-white">

                                Customer Support,
                                <br />

                                Powered by AI.

                            </h1>

                            <p className="mt-8 max-w-xl text-xl leading-9 text-zinc-400">

                                Manage WhatsApp, Facebook, Website Chat,
                                Instagram and Email conversations from one
                                modern workspace.

                            </p>

                            <div className="mt-12 flex gap-4">

                                <div className="rounded-2xl border border-white/10 bg-white/5 px-6 py-5 backdrop-blur">

                                    <p className="text-3xl font-bold text-white">

                                        99.9%

                                    </p>

                                    <p className="mt-2 text-sm text-zinc-400">

                                        AI Accuracy

                                    </p>

                                </div>

                                <div className="rounded-2xl border border-white/10 bg-white/5 px-6 py-5 backdrop-blur">

                                    <p className="text-3xl font-bold text-white">

                                        24/7

                                    </p>

                                    <p className="mt-2 text-sm text-zinc-400">

                                        Automation

                                    </p>

                                </div>

                                <div className="rounded-2xl border border-white/10 bg-white/5 px-6 py-5 backdrop-blur">

                                    <p className="text-3xl font-bold text-white">

                                        6+

                                    </p>

                                    <p className="mt-2 text-sm text-zinc-400">

                                        Channels

                                    </p>

                                </div>

                            </div>

                        </div>

                    </div>

                </section>

                {/* RIGHT */}

                <section className="login-bg login-grid relative flex items-center justify-center px-8">

                    <LoginForm />

                </section>

            </div>

        </main>
    );
}