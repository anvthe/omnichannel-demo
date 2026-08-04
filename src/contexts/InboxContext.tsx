"use client";

import {

    createContext,

    useContext,

    useState,

    ReactNode,

} from "react";

import { Conversation } from "@/src/types/conversation";
import { ChatMessage } from "@/src/types/message";

import { conversations as initialConversationList } from "@/src/data/conversations";
import { initialMessages } from "@/src/data/messages";

interface InboxContextType {

    conversationList: Conversation[];

    setConversationList: React.Dispatch<
        React.SetStateAction<Conversation[]>
    >;

    selectedConversation: Conversation;

    setSelectedConversation: (
        conversation: Conversation
    ) => void;

    messages: ChatMessage[];

    setMessages: React.Dispatch<
        React.SetStateAction<ChatMessage[]>
    >;

    typing: boolean;

    setTyping: React.Dispatch<
        React.SetStateAction<boolean>
    >;

}

const InboxContext = createContext<
    InboxContextType | undefined
>(undefined);

export function InboxProvider({

                                  children,

                              }: {

    children: ReactNode;

}) {

    const [

        conversationList,

        setConversationList,

    ] = useState(initialConversationList);

    const [

        selectedConversation,

        setSelectedConversation,

    ] = useState(initialConversationList[0]);

    const [

        messages,

        setMessages,

    ] = useState(initialMessages);

    const [

        typing,

        setTyping,

    ] = useState(false);

    return (

        <InboxContext.Provider

            value={{

                conversationList,

                setConversationList,

                selectedConversation,

                setSelectedConversation,

                messages,

                setMessages,

                typing,

                setTyping,

            }}

        >

            {children}

        </InboxContext.Provider>

    );

}

export function useInbox() {

    const context = useContext(InboxContext);

    if (!context) {

        throw new Error(

            "useInbox must be used inside InboxProvider."

        );

    }

    return context;

}