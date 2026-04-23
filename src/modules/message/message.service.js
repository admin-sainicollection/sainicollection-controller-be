import Message from "./message.model.js"; // Adjust path as needed

// Create a new message
export const createMessage = async (messageData) => {
    try {
        const newMessage = new Message(messageData);
        const savedMessage = await newMessage.save();
        return {
            success: true,
            data: savedMessage,
            message: "Message Send successfully"
        };
    } catch (error) {
        return {
            success: false,
            error: error.message,
            message: "Failed to create message"
        };
    }
};

// Fetch all messages
export const getAllMessages = async () => {
    try {
        const messages = await Message.find().sort({ _id: -1 }); // Latest first
        return {
            success: true,
            data: messages,
            count: messages.length,
            message: "Messages fetched successfully"
        };
    } catch (error) {
        return {
            success: false,
            error: error.message,
            message: "Failed to fetch messages"
        };
    }
};

// Fetch a single message by ID
export const getMessageById = async (messageId) => {
    try {
        const message = await Message.findById(messageId);
        if (!message) {
            return {
                success: false,
                message: "Message not found"
            };
        }
        return {
            success: true,
            data: message,
            message: "Message fetched successfully"
        };
    } catch (error) {
        return {
            success: false,
            error: error.message,
            message: "Failed to fetch message"
        };
    }
};

// Fetch messages by email
export const getMessagesByEmail = async (email) => {
    try {
        const messages = await Message.find({ email }).sort({ _id: -1 });
        return {
            success: true,
            data: messages,
            count: messages.length,
            message: "Messages fetched successfully"
        };
    } catch (error) {
        return {
            success: false,
            error: error.message,
            message: "Failed to fetch messages"
        };
    }
};

// Fetch messages by service type
export const getMessagesByService = async (service) => {
    try {
        const messages = await Message.find({ service }).sort({ _id: -1 });
        return {
            success: true,
            data: messages,
            count: messages.length,
            message: "Messages fetched successfully"
        };
    } catch (error) {
        return {
            success: false,
            error: error.message,
            message: "Failed to fetch messages"
        };
    }
};