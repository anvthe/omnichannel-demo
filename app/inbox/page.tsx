import MainLayout from "@/src/components/layout/MainLayout";
import PageContainer from "@/src/components/layout/PageContainer";

import ConversationList from "@/src/components/inbox/ConversationList";
import ChatWindow from "@/src/components/inbox/ChatWindow";
import CustomerPanel from "@/src/components/inbox/CustomerPanel";
import { InboxProvider } from "@/src/contexts/InboxContext";

export default function InboxPage() {
    return (
        <MainLayout>
            <InboxProvider>
                <div className="h-full">
            <PageContainer>
                <div className="grid h-full min-h-0 grid-cols-1 xl:grid-cols-12">

                    {/* Conversation List */}

                    <div className="col-span-12 xl:col-span-3 min-h-0">
                        <ConversationList />
                    </div>

                    {/* Chat Window */}

                    <div className="col-span-12 xl:col-span-6 min-h-0">
                        <ChatWindow />
                    </div>

                    {/* Customer Panel */}

                    <div className="col-span-12 xl:col-span-3 min-h-0">
                        <CustomerPanel />
                    </div>
                </div>

            </PageContainer>
                </div>
            </InboxProvider>
        </MainLayout>
    );
}