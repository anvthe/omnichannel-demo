import { ChatMessage } from "@/src/types/message";

export const initialMessages: ChatMessage[] = [

    {
        id: 1,
        conversationId: 1,
        sender: "customer",
        message: "Hello",
        time: "10:20",
    },

    {
        id: 2,
        conversationId: 1,
        sender: "me",
        message: "Hi 👋",
        time: "10:21",
    },

    {
        id: 3,
        conversationId: 2,
        sender: "customer",
        message: "Need refund",
        time: "11:00",
    },

    {
        id: 4,
        conversationId: 2,
        sender: "me",
        message: "Sure. Please share your Order ID.",
        time: "11:01",
    },

];