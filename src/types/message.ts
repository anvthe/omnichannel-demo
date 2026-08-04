export interface ChatMessage {

    id: number;

    conversationId: number;

    sender: "me" | "customer";

    message: string;

    time: string;

}