import * as messageService from "./message.service.js";

// Create a new message
export const createMessage = async (req, res) => {
    try {
        const { fullName, email, service, message } = req.body;

        // Validate required fields
        // if (!fullName || !email || !message) {
        //     return res.status(400).json({
        //         success: false,
        //         message: "Full name, email, and message are required fields"
        //     });
        // }

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return res.status(400).json({
                success: false,
                message: "Please provide a valid email address"
            });
        }

        const result = await messageService.createMessage({
            fullName,
            email,
            service: service || null,
            message
        });

        if (result.success) {
            return res.status(201).json(result);
        } else {
            return res.status(400).json(result);
        }
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message
        });
    }
};

// Get all messages
export const getAllMessages = async (req, res) => {
    try {
        const result = await messageService.getAllMessages();
        
        if (result.success) {
            return res.status(200).json(result);
        } else {
            return res.status(404).json(result);
        }
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message
        });
    }
};

// Get message by ID
export const getMessageById = async (req, res) => {
    try {
        const { id } = req.params;
        
        if (!id) {
            return res.status(400).json({
                success: false,
                message: "Message ID is required"
            });
        }

        const result = await messageService.getMessageById(id);
        
        if (result.success) {
            return res.status(200).json(result);
        } else {
            return res.status(404).json(result);
        }
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message
        });
    }
};

// Get messages by email
export const getMessagesByEmail = async (req, res) => {
    try {
        const { email } = req.params;
        
        if (!email) {
            return res.status(400).json({
                success: false,
                message: "Email is required"
            });
        }

        const result = await messageService.getMessagesByEmail(email);
        
        if (result.success) {
            return res.status(200).json(result);
        } else {
            return res.status(404).json(result);
        }
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message
        });
    }
};

// Get messages by service
export const getMessagesByService = async (req, res) => {
    try {
        const { service } = req.params;
        
        if (!service) {
            return res.status(400).json({
                success: false,
                message: "Service type is required"
            });
        }

        const result = await messageService.getMessagesByService(service);
        
        if (result.success) {
            return res.status(200).json(result);
        } else {
            return res.status(404).json(result);
        }
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message
        });
    }
};