import { Conversation } from "@/src/types/conversation";

export const conversations: Conversation[] = [

    {
        id: 1,
        name: "John Doe",
        email: "john@example.com",
        phone: "+880170000000",
        location: "Dhaka",
        type: "Premium Customer",
        orders: 18,

        online: true,
        channel: "whatsapp",

        unread: 3,
        time: "2m",

        message: "Hello! I need help with my order.",
    },

    {
        id: 2,
        name: "Sarah",

        email: "sarah@gmail.com",
        phone: "+880171111111",

        location: "Chattogram",

        type: "Returning Customer",

        orders: 6,

        online: false,

        channel: "facebook",

        unread: 0,

        time: "8m",

        message: "Can I change my delivery address?",
    },

    {
        id: 3,

        name: "Alex",

        email: "alex@gmail.com",

        phone: "+880172222222",

        location: "Khulna",

        type: "VIP",

        orders: 27,

        online: true,

        channel: "website",

        unread: 1,

        time: "12m",

        message: "Payment completed successfully.",
    },

    {
        id: 4,

        name: "Emma",

        email: "emma@gmail.com",

        phone: "+880173333333",

        location: "Sylhet",

        type: "New Customer",

        orders: 2,

        online: false,

        channel: "whatsapp",

        unread: 5,

        time: "30m",

        message: "When will my order arrive?",
    },

];