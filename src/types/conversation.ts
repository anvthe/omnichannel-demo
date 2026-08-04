export type ChannelType =
    | "whatsapp"
    | "facebook"
    | "website";

export interface Conversation {

    id: number;

    name: string;

    avatar?: string;

    email: string;

    phone: string;

    location: string;

    type: string;

    orders: number;

    online: boolean;

    channel: ChannelType;

    unread: number;

    time: string;

    message: string;

}