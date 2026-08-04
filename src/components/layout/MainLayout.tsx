import Sidebar from "./Sidebar";
import Header from "./Header";

interface Props {
    children: React.ReactNode;
}

export default function MainLayout({ children }: Props) {
    return (
        <div className="flex h-screen bg-zinc-950">

            <Sidebar />

            <div className="flex min-h-0 flex-1 flex-col">

                <Header />

                <main className="min-h-0 flex-1 overflow-auto p-6">
                    {children}
                </main>

            </div>

        </div>
    );
}